import net from "node:net";

import * as withSpanModule from "@server/instrumentation/withSpan";
import { DOWNLOAD_IDLE_MS, DvripError, encodeFrame, MSG, sofiaHash, withDvrip } from "@server/modules/cameras/service/dvrip";

import { afterAll, beforeAll, expect, spyOn, test } from "bun:test";

type Handler = (msgId: number, body: any, socket: net.Socket, session: number) => void;
let handler: Handler;
const received: { msgId: number; session: number; body: any }[] = [];

const reply = (socket: net.Socket, session: number, msgId: number, body: unknown, split = false) => {
  const frame = encodeFrame(session, 0, msgId + 1, body);
  if (!split) return void socket.write(frame);
  socket.write(frame.subarray(0, 10));
  setTimeout(() => socket.write(frame.subarray(10)), 5);
};

const server = net.createServer((socket) => {
  let buf = Buffer.alloc(0);
  socket.on("data", (chunk: Buffer) => {
    buf = Buffer.concat([buf, chunk]);
    while (buf.length >= 20 && buf.length >= 20 + buf.readUInt32LE(16)) {
      const len = buf.readUInt32LE(16);
      const msgId = buf.readUInt16LE(14);
      const session = buf.readUInt32LE(4);
      expect(buf[0]).toBe(0xff);
      const body = JSON.parse(buf.subarray(20, 20 + len).toString().replace(/[\0\n]+$/, ""));
      buf = buf.subarray(20 + len);
      received.push({ msgId, session, body });
      handler(msgId, body, socket, session);
    }
  });
  socket.on("error", () => {});
});
let port = 0;
const creds = (over: Partial<Parameters<typeof withDvrip>[0]> = {}) => ({
  host: "127.0.0.1",
  port,
  username: "admin",
  password: "segredo",
  passwordHashed: false,
  ...over,
});

beforeAll(async () => {
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", () => r()));
  port = (server.address() as net.AddressInfo).port;
});
afterAll(() => server.close());

const camera: Handler = (msgId, body, socket) => {
  if (msgId === MSG.LOGIN) return reply(socket, 0x2a, msgId, { Ret: 100, SessionID: "0x0000002A" });
  if (msgId === MSG.CONFIG_GET && body.Name === "NetWork.Upnp") {
    socket.write(encodeFrame(0x2a, 0, 1503, { Name: "AlarmInfo", Ret: 100 })); // unsolicited push: skipped
    return reply(socket, 0x2a, msgId, { Ret: 100, "NetWork.Upnp": { Enable: false } }, true);
  }
  if (msgId === MSG.PTZ) return reply(socket, 0x2a, msgId, { Ret: (body.OPPTZControl as { Command: string }).Command === "Bad" ? 607 : 100 });
  if (msgId === MSG.CONFIG_SET) return reply(socket, 0x2a, msgId, { Ret: body.Name === "Bad" ? 607 : 603 });
  if (msgId === MSG.CONFIG_GET) return reply(socket, 0x2a, msgId, { Ret: 607, [body.Name]: null });
  if (msgId === MSG.SYSINFO) {
    const h = encodeFrame(0x2a, 0, 1021, {}).subarray(0, 20);
    h.writeUInt32LE(0, 16); // empty body
    return void socket.write(h);
  }
  if (msgId === 9999) {
    const bad = Buffer.from("not json\n\0");
    const h = encodeFrame(0x2a, 0, 10000, {}).subarray(0, 20);
    h.writeUInt32LE(bad.length, 16);
    return void socket.write(Buffer.concat([h, bad]));
  }
};

test("sofiaHash matches the known empty-password hash", () => {
  expect(sofiaHash("")).toBe("tlJwpbo6");
  expect(sofiaHash("segredo")).toHaveLength(8);
});

test("logs in with the Sofia hash, reads configs and logs out", async () => {
  handler = camera;
  received.length = 0;
  const result = await withDvrip(creds(), async (c) => {
    const upnp = await c.getConfig("NetWork.Upnp");
    await expect(c.getConfig("NetWork.TUTKIOTC")).rejects.toThrow("NetWork.TUTKIOTC: Ret 607");
    const empty = await c.request(MSG.SYSINFO, { Name: "SystemInfo" });
    const junk = await c.request(9999, {});
    await c.setConfig("NetWork.Upnp", { Enable: false });
    await expect(c.setConfig("Bad", 1)).rejects.toThrow("Bad: Ret 607");
    expect((await c.command(MSG.PTZ, "OPPTZControl", { Command: "SetPreset" })).Ret).toBe(100);
    await expect(c.command(MSG.PTZ, "OPPTZControl", { Command: "Bad" })).rejects.toThrow("OPPTZControl: Ret 607");
    return { upnp, empty, junk };
  });
  expect(result).toEqual({ upnp: { Enable: false }, empty: {}, junk: { Ret: -1, raw: "not json" } });
  expect(received[0]!.body).toEqual({ EncryptType: "MD5", LoginType: "DVRIP-Web", PassWord: sofiaHash("segredo"), UserName: "admin" });
  expect(received[1]).toMatchObject({ session: 0x2a, body: { Name: "NetWork.Upnp", SessionID: "0x0000002A" } });
  expect(received.find((r) => r.msgId === MSG.CONFIG_SET)!.body).toEqual({
    Name: "NetWork.Upnp",
    "NetWork.Upnp": { Enable: false },
    SessionID: "0x0000002A",
  });
  await Bun.sleep(20);
  expect(received.at(-1)!.msgId).toBe(MSG.LOGOUT);
});

test("a pre-hashed password is sent as is; SessionID falls back to the header session", async () => {
  received.length = 0;
  handler = (msgId, _b, socket) => {
    if (msgId === MSG.LOGIN) reply(socket, 0xab, msgId, { Ret: 515 });
    else reply(socket, 0xab, msgId, { Ret: 100, X: 1 });
  };
  expect(await withDvrip(creds({ password: "abcdEFGH", passwordHashed: true }), (c) => c.getConfig("X"))).toBe(1);
  expect(received[0]!.body.PassWord).toBe("abcdEFGH");
  expect(received[1]!.body.SessionID).toBe("0x000000AB");
});

test("wrong password throws Ret 203; other login failures throw their Ret", async () => {
  handler = (msgId, _b, socket) => reply(socket, 0, msgId, { Ret: 203 });
  const err = await withDvrip(creds(), async () => 1).catch((e) => e);
  expect(err).toBeInstanceOf(DvripError);
  expect(err.ret).toBe(203);
  handler = (msgId, _b, socket) => reply(socket, 0, msgId, { Ret: 205 });
  await expect(withDvrip(creds(), async () => 1)).rejects.toThrow("Login: Ret 205");
});

test("connection closed, timeout and refused connection", async () => {
  handler = (_m, _b, socket) => socket.end();
  await expect(withDvrip(creds(), async () => 1)).rejects.toThrow("DVRIP connection closed");
  handler = () => {};
  await expect(withDvrip(creds(), async () => 1, 50)).rejects.toThrow("DVRIP timeout");
  const closed = net.createServer();
  await new Promise<void>((r) => closed.listen(0, "127.0.0.1", () => r()));
  const deadPort = (closed.address() as net.AddressInfo).port;
  closed.close();
  await expect(withDvrip(creds({ port: deadPort }), async () => 1)).rejects.toThrow();
});

const dataFrame = (payload: Buffer) => {
  const h = encodeFrame(0x2a, 0, MSG.PLAYBACK_DATA, {}).subarray(0, 20);
  h.writeUInt32LE(payload.length, 16);
  return Buffer.concat([h, payload]);
};

test("download claims the file, then collects the data frames until the empty one", async () => {
  received.length = 0;
  handler = (msgId, _b, socket) => {
    if (msgId === MSG.LOGIN) return reply(socket, 0x2a, msgId, { Ret: 100, SessionID: "0x0000002A" });
    if (msgId === MSG.PLAYBACK_CLAIM) return reply(socket, 0x2a, msgId, { Name: "OPPlayBack", Ret: 100 });
    if (msgId === MSG.PLAYBACK) {
      socket.write(Buffer.concat([dataFrame(Buffer.from([0, 0, 1, 0xfd])), dataFrame(Buffer.from([1, 2]))]));
      setTimeout(() => socket.write(dataFrame(Buffer.alloc(0))), 5);
    }
  };
  const file = { name: "/idea0/2026-12-13/001/00.34.49-00.35.01[M][@198d][0].h264", begin: "2026-12-13 00:34:49", end: "2026-12-13 00:35:01" };
  const timeouts = spyOn(net.Socket.prototype, "setTimeout");
  const progress: number[] = [];
  const data = await withDvrip(creds(), (c) => c.download(file, (bytes) => progress.push(bytes)));
  // the idle limit is raised while the file streams in, then put back
  const set = timeouts.mock.calls.map((c) => c[0]);
  timeouts.mockRestore();
  expect(set.slice(0, 3)).toEqual([5000, DOWNLOAD_IDLE_MS, 5000]);
  expect([...data]).toEqual([0, 0, 1, 0xfd, 1, 2]);
  expect(progress).toEqual([4, 6]);
  const claim = received.find((r) => r.msgId === MSG.PLAYBACK_CLAIM)!.body;
  expect(claim.OPPlayBack).toMatchObject({ Action: "Claim", Parameter: { PlayMode: "ByName", FileName: file.name }, StartTime: file.begin, EndTime: file.end });
  expect(received.find((r) => r.msgId === MSG.PLAYBACK)!.body.OPPlayBack.Action).toBe("DownloadStart");
});

test("a connection lost mid-download rejects it", async () => {
  handler = (msgId, _b, socket) => {
    if (msgId === MSG.LOGIN) return reply(socket, 0x2a, msgId, { Ret: 100, SessionID: "0x0000002A" });
    if (msgId === MSG.PLAYBACK_CLAIM) return reply(socket, 0x2a, msgId, { Ret: 100 });
    socket.write(dataFrame(Buffer.from([1])));
    socket.end();
  };
  await expect(withDvrip(creds(), (c) => c.download({ name: "f", begin: "a", end: "b" }))).rejects.toThrow("DVRIP connection closed");
});

test("reboot: Ret 607 is an error; a bad reboot connection ends on its own without a logout sent after", async () => {
  received.length = 0;
  handler = (msgId, body, socket) => {
    if (msgId === MSG.LOGIN) return reply(socket, 0x2a, msgId, { Ret: 100, SessionID: "0x0000002A" });
    if (msgId === MSG.MACHINE && body.Name === "Bad") return reply(socket, 0x2a, msgId, { Ret: 607 });
    if (msgId === MSG.MACHINE) {
      reply(socket, 0x2a, msgId, { Ret: 100 });
      setTimeout(() => socket.end(), 5); // the camera "reboots": drops the connection on its own
    }
  };
  await expect(withDvrip(creds(), async (c) => c.command(MSG.MACHINE, "Bad", {}))).rejects.toThrow("Bad: Ret 607");
  await withDvrip(creds(), (c) => c.reboot(1000));
  await Bun.sleep(20);
  expect(received.filter((r) => r.msgId === MSG.LOGOUT)).toEqual([]);
});

test("reboot: a connection that never drops is given up on after waitMs, and the usual logout still follows", async () => {
  received.length = 0;
  handler = (msgId, _b, socket) => {
    if (msgId === MSG.LOGIN) return reply(socket, 0x2a, msgId, { Ret: 100, SessionID: "0x0000002A" });
    if (msgId === MSG.MACHINE) reply(socket, 0x2a, msgId, { Ret: 100 }); // acks but never actually closes
  };
  await withDvrip(creds(), (c) => c.reboot(20));
  await Bun.sleep(20);
  expect(received.at(-1)!.msgId).toBe(MSG.LOGOUT);
});

test("each session and request is a span, with the camera's Ret", async () => {
  // a recording stand-in: the global tracer provider is shared (and cached) across test files
  const spans: { name: string; attributes: Record<string, unknown>; error?: string }[] = [];
  const spy = spyOn(withSpanModule, "withSpan").mockImplementation((async (_t: unknown, name: string, options: any, fn: any) => {
    const span = { name, attributes: { ...options.attributes } as Record<string, unknown>, error: undefined as string | undefined };
    try {
      return await fn({ setAttribute: (k: string, v: unknown) => (span.attributes[k] = v) });
    } catch (error) {
      span.error = (error as Error).message;
      throw error;
    } finally {
      spans.push(span);
    }
  }) as any);
  try {
    handler = camera;
    await withDvrip(creds(), async (c) => {
      await c.getConfig("NetWork.Upnp");
      await c.getConfig("NetWork.TUTKIOTC").catch(() => null);
      await c.request(MSG.SYSINFO, {});
    });
  } finally {
    spy.mockRestore();
  }
  const byName = (name: string) => spans.find((s) => s.name === name)!;
  expect(spans.map((s) => s.name)).toEqual(["dvrip LOGIN", "dvrip CONFIG_GET NetWork.Upnp", "dvrip CONFIG_GET NetWork.TUTKIOTC", "dvrip SYSINFO", "dvrip session"]);
  expect(byName("dvrip session").attributes).toEqual({ "server.address": "127.0.0.1", "server.port": port });
  expect(byName("dvrip CONFIG_GET NetWork.Upnp").attributes).toMatchObject({ "dvrip.msg_id": MSG.CONFIG_GET, "dvrip.ret": 100 });
  expect(byName("dvrip CONFIG_GET NetWork.TUTKIOTC").error).toBe("NetWork.TUTKIOTC: Ret 607");
});
