import { createHash } from "node:crypto";
import net from "node:net";

import { SpanKind, trace } from "@opentelemetry/api";

import { withSpan } from "../../../instrumentation/withSpan";

const tracer = trace.getTracer("cameras.dvrip");

export const DVRIP_PORT = 34567;
const HEADER_SIZE = 20;
/** Idle limit while a recording streams in: the camera may pause, but a dead one must not hang the session. */
export const DOWNLOAD_IDLE_MS = 30_000;

export const MSG = {
  LOGIN: 1000,
  LOGOUT: 1001,
  SYSINFO: 1020,
  CONFIG_SET: 1040,
  CONFIG_GET: 1042,
  PTZ: 1400,
  PLAYBACK: 1420,
  PLAYBACK_CLAIM: 1424,
  PLAYBACK_DATA: 1426,
  FILE_QUERY: 1440,
  LOG_QUERY: 1442,
  STORAGE: 1460,
  AUTHORITY_LIST: 1470,
  USERS: 1472,
  GROUPS: 1474,
  ADD_GROUP: 1476,
  MODIFY_GROUP: 1478,
  DEL_GROUP: 1480,
  ADD_USER: 1482,
  MODIFY_USER: 1484,
  DEL_USER: 1486,
  MODIFY_PASSWORD: 1488,
  /** Shared with OPTimeSetting on this firmware family; "Name" tells them apart. */
  MACHINE: 1450,
} as const;

const MSG_NAMES = Object.fromEntries(Object.entries(MSG).map(([name, id]) => [id, name])) as Record<number, string>;

// 603/604: saved, takes full effect after an app restart / reboot
export const RET_OK = new Set([100, 515, 603, 604]);
export const RET_WRONG_PASSWORD = 203;
/** OPFileQuery's answer when the time range has no recordings — not an error. */
export const RET_NO_FILE = 119;

/** Thrown when the camera answers with a non-OK `Ret`. */
export class DvripError extends Error {
  constructor(
    message: string,
    readonly ret?: number,
  ) {
    super(message);
  }
}

/**
 * Sofia "MD5" password hash: md5 of the password, folded into 8 characters
 * from 0-9A-Za-z (each char from the sum of two digest bytes, mod 62).
 */
export function sofiaHash(password: string): string {
  const h = createHash("md5").update(password).digest();
  const tbl = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  let out = "";
  for (let i = 0; i < 8; i++) out += tbl[(h[2 * i]! + h[2 * i + 1]!) % 62];
  return out;
}

/** Header `struct '<BB2xII2xHI'` = (0xFF, 0, session, seq, msgId, len), then JSON + "\n\0". */
export function encodeFrame(session: number, seq: number, msgId: number, body: unknown): Buffer {
  const data = Buffer.from(JSON.stringify(body) + "\n\0");
  const header = Buffer.alloc(HEADER_SIZE);
  header.writeUInt8(0xff, 0);
  header.writeUInt32LE(session, 4);
  header.writeUInt32LE(seq, 8);
  header.writeUInt16LE(msgId, 14);
  header.writeUInt32LE(data.length, 16);
  return Buffer.concat([header, data]);
}

interface Reply {
  session: number;
  body: Record<string, unknown>;
}

export interface DvripCredentials {
  host: string;
  port: number;
  username: string;
  password: string;
  /** The stored password already is the 8-char Sofia hash: send it as is. */
  passwordHashed: boolean;
}

export interface DvripClient {
  /** Raw request on the logged-in session (SessionID added to the body). */
  request(msgId: number, body: Record<string, unknown>): Promise<Record<string, unknown>>;
  /** Reads one config item (msgId 1042) and returns its value. */
  getConfig(name: string): Promise<unknown>;
  /** Sends `{ Name: name, [name]: body }` and throws on a non-OK Ret (OPPTZControl, OPFileQuery...). */
  command(msgId: number, name: string, body: unknown): Promise<Record<string, unknown>>;
  /** Writes one config item (msgId 1040). */
  setConfig(name: string, value: unknown): Promise<void>;
  /** Downloads one SD file (OPPlayBack Claim + DownloadStart): the raw media frames, until the empty frame that ends them. */
  download(file: { name: string; begin: string; end: string }, onProgress?: (bytes: number) => void): Promise<Buffer>;
  /**
   * Reboots the camera (OPMachine "Reboot") and waits up to `waitMs` for the
   * control connection to drop on its own: these firmwares ack the command
   * with Ret 100 but defer the actual reboot by ~10s, and cancel it if the
   * connection is torn down before then.
   */
  reboot(waitMs?: number): Promise<void>;
}

/**
 * Opens a DVRIP (TCP 34567) session, logs in, runs `fn` and logs out. Requests
 * are sequential, one reply per request. A wrong password (Ret 203) throws a
 * DvripError with `ret` set: callers must not retry it, the camera locks the
 * user after a few failures.
 */
export function withDvrip<T>(creds: DvripCredentials, fn: (client: DvripClient) => Promise<T>, timeoutMs = 5000): Promise<T> {
  const attributes = { "server.address": creds.host, "server.port": creds.port };
  // one span per session (connect, login, logout) with a child per request
  return withSpan(tracer, "dvrip session", { kind: SpanKind.CLIENT, attributes }, () => session(creds, fn, timeoutMs, attributes));
}

async function session<T>(
  creds: DvripCredentials,
  fn: (client: DvripClient) => Promise<T>,
  timeoutMs: number,
  attributes: Record<string, string | number>,
): Promise<T> {
  const socket = net.createConnection({ host: creds.host, port: creds.port });
  socket.setTimeout(timeoutMs);

  let buffer = Buffer.alloc(0);
  // each reply carries msgId + 1; frames the camera pushes on its own are skipped
  const waiting: { replyId: number; resolve: (r: Reply) => void; reject: (e: Error) => void }[] = [];
  // a download in progress: binary PLAYBACK_DATA frames go here instead of to `waiting`
  let sink: { push: (chunk: Buffer) => void; done: () => void; fail: (e: Error) => void } | undefined;
  const failAll = (error: Error) => {
    for (const w of waiting.splice(0)) w.reject(error);
    sink?.fail(error);
  };
  socket.on("data", (chunk: Buffer) => {
    buffer = Buffer.concat([buffer, chunk]);
    while (buffer.length >= HEADER_SIZE) {
      const length = buffer.readUInt32LE(16);
      if (buffer.length < HEADER_SIZE + length) break;
      const session = buffer.readUInt32LE(4);
      const msgId = buffer.readUInt16LE(14);
      const payload = buffer.subarray(HEADER_SIZE, HEADER_SIZE + length);
      buffer = buffer.subarray(HEADER_SIZE + length);
      if (msgId === MSG.PLAYBACK_DATA && sink) {
        if (length) sink.push(payload);
        else sink.done();
        continue;
      }
      const raw = payload.toString("utf8").replace(/[\0\n]+$/, "");
      let body: Record<string, unknown>;
      try {
        body = raw ? JSON.parse(raw) : {};
      } catch {
        body = { Ret: -1, raw };
      }
      if (waiting[0]?.replyId === msgId) waiting.shift()!.resolve({ session, body });
    }
  });
  socket.on("timeout", () => socket.destroy(new DvripError(`DVRIP timeout (${creds.host})`)));
  socket.on("error", failAll);
  socket.on("close", () => failAll(new DvripError(`DVRIP connection closed (${creds.host})`)));

  let session = 0;
  let seq = 0;
  const send = (msgId: number, body: Record<string, unknown>) =>
    new Promise<Reply>((resolve, reject) => {
      waiting.push({ replyId: msgId + 1, resolve, reject });
      socket.write(encodeFrame(session, seq++, msgId, body));
    });
  const check = (name: string, body: Record<string, unknown>) => {
    if (!RET_OK.has(body.Ret as number)) throw new DvripError(`${name}: Ret ${body.Ret}`, body.Ret as number);
    return body;
  };
  /** A request in its own span ("dvrip CONFIG_GET NetWork.Upnp"), with the camera's Ret; `checked` throws on a bad Ret. */
  const traced = (msgId: number, body: Record<string, unknown>, checked?: string) =>
    withSpan(
      tracer,
      `dvrip ${MSG_NAMES[msgId] ?? msgId}${body.Name ? ` ${body.Name}` : ""}`,
      { kind: SpanKind.CLIENT, attributes: { ...attributes, "dvrip.msg_id": msgId } },
      async (span) => {
        const reply = (await send(msgId, body)).body;
        if (typeof reply.Ret === "number") span.setAttribute("dvrip.ret", reply.Ret);
        return checked ? check(checked, reply) : reply;
      },
    );

  try {
    await new Promise<void>((resolve, reject) => {
      socket.once("connect", resolve);
      socket.once("error", reject);
    });
    const login = await withSpan(tracer, "dvrip LOGIN", { kind: SpanKind.CLIENT, attributes: { ...attributes, "dvrip.msg_id": MSG.LOGIN } }, async (span) => {
      const reply = await send(MSG.LOGIN, {
        EncryptType: "MD5",
        LoginType: "DVRIP-Web",
        PassWord: creds.passwordHashed ? creds.password : sofiaHash(creds.password),
        UserName: creds.username,
      });
      span.setAttribute("dvrip.ret", reply.body.Ret as number);
      if (reply.body.Ret === RET_WRONG_PASSWORD) throw new DvripError("Usuário ou senha incorretos", RET_WRONG_PASSWORD);
      check("Login", reply.body);
      return reply;
    });
    session = login.session;
    const sessionId = (login.body.SessionID as string | undefined) ?? `0x${session.toString(16).toUpperCase().padStart(8, "0")}`;

    const client: DvripClient = {
      request: (msgId, body) => traced(msgId, { ...body, SessionID: sessionId }),
      getConfig: async (name) => (await traced(MSG.CONFIG_GET, { Name: name, SessionID: sessionId }, name))[name],
      command: (msgId, name, body) => traced(msgId, { Name: name, [name]: body, SessionID: sessionId }, name),
      setConfig: async (name, value) => {
        await traced(MSG.CONFIG_SET, { Name: name, [name]: value, SessionID: sessionId }, name);
      },
      download: async ({ name, begin, end }, onProgress) => {
        const playback = (Action: string) => ({
          Action,
          Parameter: { PlayMode: "ByName", FileName: name, StreamType: 0, Value: 0, TransMode: "TCP" },
          StartTime: begin,
          EndTime: end,
        });
        await client.command(MSG.PLAYBACK_CLAIM, "OPPlayBack", playback("Claim"));
        socket.setTimeout(DOWNLOAD_IDLE_MS);
        // DownloadStart gets no JSON reply: the data frames are the answer
        return withSpan(
          tracer,
          "dvrip PLAYBACK DownloadStart",
          { kind: SpanKind.CLIENT, attributes: { ...attributes, "dvrip.msg_id": MSG.PLAYBACK, "dvrip.file": name } },
          async (span) => {
            const chunks: Buffer[] = [];
            let bytes = 0;
            await new Promise<void>((resolve, reject) => {
              sink = {
                push: (chunk) => {
                  chunks.push(chunk);
                  bytes += chunk.length;
                  onProgress?.(bytes);
                },
                done: resolve,
                fail: reject,
              };
              socket.write(encodeFrame(session, seq++, MSG.PLAYBACK, { Name: "OPPlayBack", OPPlayBack: playback("DownloadStart"), SessionID: sessionId }));
            }).finally(() => {
              sink = undefined;
              socket.setTimeout(timeoutMs);
              span.setAttribute("dvrip.bytes", bytes);
            });
            return Buffer.concat(chunks);
          },
        );
      },
      reboot: async (waitMs = 12_000) => {
        await client.command(MSG.MACHINE, "OPMachine", { Action: "Reboot" });
        if (socket.destroyed) return;
        socket.setTimeout(0);
        await new Promise<void>((resolve) => {
          const done = () => {
            socket.off("close", done);
            clearTimeout(timer);
            resolve();
          };
          socket.once("close", done);
          const timer = setTimeout(done, waitMs);
        });
      },
    };
    const result = await fn(client);
    // fire-and-forget: some firmwares never answer the logout; skip it if the
    // camera (or client.reboot) already closed the connection
    if (!socket.destroyed) {
      socket.setTimeout(0);
      socket.end(encodeFrame(session, seq++, MSG.LOGOUT, { Name: "", SessionID: sessionId }));
    }
    return result;
  } catch (error) {
    socket.destroy();
    throw error;
  }
}
