import { db } from "@server/db";
import { cameraDevices, tplinkDevices, tplinkInterfaces } from "@server/db/schema";
import { decryptRouterPassword, encryptRouterPassword } from "@server/modules/tplink/service/passwordCrypto";
import safeEnvGet from "@server/safeEnvGet";

import { SpanKind, trace } from "@opentelemetry/api";
import { eq, getTableColumns, type SQL } from "drizzle-orm";

import { withSpan } from "../../../instrumentation/withSpan";
import type { CameraInput, NetworkSettingsInput } from "../model";
import { ALARM_CONFIGS, ALARM_SERVER_PORT, ipToHex } from "./alarms";
import { type DvripClient, DvripError, MSG, RET_WRONG_PASSWORD, withDvrip } from "./dvrip";

const tracer = trace.getTracer("cameras");

export const CONFIG_ITEMS = [
  "NetWork.NetDHCP",
  "NetWork.NetCommon",
  "NetWork.Wifi",
  "NetWork.Upnp",
  "NetWork.NetNTP",
  "NetWork.XMHeartBeat",
  "NetWork.TUTKIOTC",
  "NetWork.CloudStorage",
  "NetWork.PMS",
  "NetWork.DisableXmServerConn",
  "NetWork.OnvifPwdCheckout",
  "AVEnc.Encode",
  "NetWork.AlarmServer",
  "NetWork.Nat",
  "Camera.Param",
  "AVEnc.VideoColor",
  "Detect.MotionDetect",
  "Record",
  "Uart.PTZPreset",
] as const;

/** After a wrong password, no new login for this long: the camera locks the user after a few failures. */
export const LOGIN_BLOCK_MS = 15 * 60 * 1000;
const LOG_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;
const blockedUntil = new Map<string, number>();
// one DVRIP session per camera at a time, so parallel requests cannot both try a wrong password
const inFlight = new Set<string>();

/** The camera answered with a Ret (item not available, wrong password...), as opposed to a connection failure. */
const cameraReplied = (error: unknown) => error instanceof DvripError && error.ret !== undefined;

/** Hides secrets the camera hands back (Wi-Fi key, NTP/alarm server passwords). */
export function redactSecrets(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(redactSecrets);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, /pass|key|pwd|token|secret/i.test(k) && typeof v === "string" ? "***" : redactSecrets(v)]),
    );
  }
  return value;
}

/**
 * Runs a DVRIP session on the first of `hosts` that answers. A connection
 * failure before login moves on to the next one; any reply from the camera (a
 * wrong password included) or any failure once logged in stops there, so a bad
 * password is tried once and `fn` (which may write) never runs twice.
 */
export async function connect<T>(
  creds: { port: number; username: string; password: string; passwordHashed: boolean },
  hosts: string[],
  fn: (client: DvripClient, host: string) => Promise<T>,
): Promise<T> {
  let failure: unknown = new DvripError("Nenhuma interface cadastrada para esta câmera no TP-Link");
  for (const host of hosts) {
    let loggedIn = false;
    try {
      return await withDvrip({ ...creds, host }, (client) => {
        loggedIn = true;
        return fn(client, host);
      });
    } catch (error) {
      if (loggedIn || cameraReplied(error)) throw error;
      failure = error;
    }
  }
  throw failure;
}

/**
 * Read-modify-write of config items, in order. An item the firmware lacks
 * (a camera reply such as Ret 607) is skipped; any other failure stops and
 * says what had already been written.
 */
export function configPatcher(client: DvripClient) {
  const applied: string[] = [];
  const skipped: string[] = [];
  const patch = async <T>(name: string, change: (config: T) => unknown) => {
    try {
      const config = (await client.getConfig(name).catch((e) => {
        if (cameraReplied(e)) return null;
        throw e;
      })) as T | null;
      if (config === null) return void skipped.push(name);
      await client.setConfig(name, change(config));
      applied.push(name);
    } catch (error) {
      // the camera may already hold part of the change: say which
      throw new DvripError(`${(error as Error).message} (já gravado: ${applied.join(", ") || "nada"})`);
    }
  };
  return { patch, applied, skipped };
}

export abstract class CameraDeviceService {
  // explicit ctor: bun reports an implicit constructor as an uncovered function
  constructor() {}

  /** Registered cameras, named after their TP-Link device; passwords never leave. */
  static async list() {
    const rows = await CameraDeviceService.select();
    return rows.map(({ camera, name }) => ({ ...camera, password: undefined, name }));
  }

  // left join: a camera whose TP-Link device is gone stays listed (named by its id) and removable
  private static async select(where?: SQL) {
    // ponytail: cast because drizzle types leftJoin results as never[] in this repo; drop it when that is fixed
    const rows = (await db
      .select({ ...getTableColumns(cameraDevices), deviceName: tplinkDevices.name })
      .from(cameraDevices)
      .leftJoin(tplinkDevices, eq(tplinkDevices.id, cameraDevices.tplinkDeviceId))
      .where(where)
      .orderBy(tplinkDevices.name)) as unknown as (typeof cameraDevices.$inferSelect & { deviceName: string | null })[];
    return rows.map(({ deviceName, ...camera }) => ({ camera, name: deviceName ?? camera.tplinkDeviceId }));
  }

  static async create(body: CameraInput): Promise<{ id: string }> {
    const [row] = await db
      .insert(cameraDevices)
      .values({ ...body, password: await encryptRouterPassword(body.password) })
      .returning({ id: cameraDevices.id });
    return { id: row!.id };
  }

  static async update(id: string, body: Partial<CameraInput>): Promise<void> {
    const changes: Record<string, unknown> = { ...body };
    if (body.password !== undefined) changes.password = await encryptRouterPassword(body.password);
    if (Object.keys(changes).length === 0) return;
    // only credentials that really changed allow a login again (saving the form untouched does not)
    const [stored] = blockedUntil.has(id)
      ? await db
          .select({ username: cameraDevices.username, passwordHashed: cameraDevices.passwordHashed })
          .from(cameraDevices)
          .where(eq(cameraDevices.id, id))
      : [];
    await db.update(cameraDevices).set(changes).where(eq(cameraDevices.id, id));
    if (
      body.password !== undefined ||
      (body.username !== undefined && body.username !== stored?.username) ||
      (body.passwordHashed !== undefined && body.passwordHashed !== stored?.passwordHashed)
    ) {
      blockedUntil.delete(id);
      // go2rtc only reads its RTSP credentials once, at startup: a credential
      // change otherwise never reaches it short of restarting the server.
      // Dynamic import: live.ts imports this module, so a static one would cycle.
      (await import("./live")).stopGo2rtc();
    }
  }

  static async delete(id: string): Promise<void> {
    await db.delete(cameraDevices).where(eq(cameraDevices.id, id));
    blockedUntil.delete(id);
  }

  /** The camera linked to a Frigate camera, without its password; null when none is. */
  static async byFrigate(frigateCamera: string) {
    const [row] = await CameraDeviceService.select(eq(cameraDevices.frigateCamera, frigateCamera));
    return row ? { ...row.camera, password: undefined, name: row.name } : null;
  }

  /**
   * Registers (or updates) every camera of Frigate's config.yaml
   * (FRIGATE_CONFIG_PATH, mounted read-only) that has an `onvif` block: its
   * host is matched to a TP-Link interface, and user/password are taken from
   * the block. The password is kept only after one test login works (the
   * stored "already hashed" flag is reused), so a wrong one never replaces a
   * good one; the Frigate link is saved either way when the device exists.
   */
  static async importFromFrigate(now = Date.now()) {
    const config = Bun.YAML.parse(await Bun.file(safeEnvGet("FRIGATE_CONFIG_PATH")).text()) as {
      cameras?: Record<string, { onvif?: { host?: string; user?: string; password?: unknown } }>;
    };
    const results: { frigate: string; name?: string; status: string }[] = [];
    for (const [frigate, camera] of Object.entries(config.cameras ?? {})) {
      const onvif = camera.onvif;
      if (!onvif?.host || !onvif.user || onvif.password === undefined) {
        results.push({ frigate, status: "sem bloco onvif completo no Frigate" });
        continue;
      }
      const [iface] = await db
        .select({ deviceId: tplinkInterfaces.deviceId })
        .from(tplinkInterfaces)
        .where(eq(tplinkInterfaces.ip, onvif.host));
      if (!iface) {
        results.push({ frigate, status: `nenhum aparelho do TP-Link com o IP ${onvif.host}` });
        continue;
      }
      const [existing] = await CameraDeviceService.select(eq(cameraDevices.tplinkDeviceId, iface.deviceId));
      const id = existing?.camera.id;
      const name = existing?.name;
      if (id && (blockedUntil.get(id) ?? 0) > now) {
        results.push({ frigate, name, status: "login bloqueado após senha incorreta; tente mais tarde" });
        continue;
      }
      const creds = {
        port: existing?.camera.port ?? 34567,
        username: onvif.user,
        password: String(onvif.password),
        passwordHashed: existing?.camera.passwordHashed ?? false,
      };
      const interfaces = await db
        .select({ ip: tplinkInterfaces.ip })
        .from(tplinkInterfaces)
        .where(eq(tplinkInterfaces.deviceId, iface.deviceId));
      const login = await connect(creds, interfaces.map((i) => i.ip), async () => true).catch((error: Error) => error);
      if (login instanceof Error) {
        if (id) await db.update(cameraDevices).set({ frigateCamera: frigate }).where(eq(cameraDevices.id, id));
        const wrong = login instanceof DvripError && login.ret === RET_WRONG_PASSWORD;
        if (wrong && id) blockedUntil.set(id, now + LOGIN_BLOCK_MS);
        results.push({
          frigate,
          name,
          status: wrong ? "a câmera recusou a senha do Frigate; credenciais mantidas" : `a câmera não respondeu: ${login.message}`,
        });
        continue;
      }
      const values = { ...creds, password: await encryptRouterPassword(creds.password), frigateCamera: frigate };
      if (id) {
        await db.update(cameraDevices).set(values).where(eq(cameraDevices.id, id));
        blockedUntil.delete(id);
      } else {
        await db.insert(cameraDevices).values({ ...values, tplinkDeviceId: iface.deviceId });
      }
      results.push({ frigate, name, status: id ? "atualizada" : "cadastrada" });
    }
    return results;
  }

  /**
   * Logs in over DVRIP and reads SystemInfo, the config items in CONFIG_ITEMS,
   * the SD card (StorageInfo) and the internal log (OPLogQuery). An item the firmware does not support
   * comes back as `{ error }` instead of failing the whole read. Null when the
   * camera is not registered. A wrong
   * password blocks new logins to this camera for LOGIN_BLOCK_MS.
   */
  static async readInfo(id: string, now = Date.now()) {
    return CameraDeviceService.session(id, "cameras.readInfo", now, async (client, { name, host }) => {
      const items: Record<string, unknown> = {};
      const read = async (name: string, fn: () => Promise<unknown>) => {
        items[name] = await fn().then(redactSecrets, (e: Error) => ({ error: e.message }));
      };
      await read("SystemInfo", async () => (await client.request(MSG.SYSINFO, { Name: "SystemInfo" })).SystemInfo);
      for (const name of CONFIG_ITEMS) await read(name, () => client.getConfig(name));
      await read("StorageInfo", async () => (await client.command(MSG.SYSINFO, "StorageInfo", undefined)).StorageInfo);
      await read("OPLogQuery", async () => {
        const reply = await client.request(MSG.LOG_QUERY, {
          Name: "OPLogQuery",
          // the camera answers at most 128 entries from BeginTime: the last week, not the oldest ones
          OPLogQuery: { BeginTime: `${new Date(now - LOG_WINDOW_MS).toISOString().slice(0, 10)} 00:00:00`, EndTime: "2037-12-31 23:59:59", LogPosition: 0, Type: "LogAll" },
        });
        return reply.OPLogQuery ?? [];
      });
      return { name, host, items };
    });
  }

  /**
   * WRITES to the camera: points NetWork.AlarmServer #1 at Integra
   * (CAMERA_ALARM_SERVER_HOST:CAMERA_ALARM_SERVER_PORT, "GENERAL" protocol) and
   * turns on Enable + MessageEnable in ALARM_CONFIGS, so those events are
   * pushed to the alarm listener. Configs the firmware lacks are skipped.
   * Only called from an explicit user action.
   */
  static async enableAlarms(id: string, now = Date.now()) {
    const address = ipToHex(safeEnvGet("CAMERA_ALARM_SERVER_HOST"));
    return CameraDeviceService.session(id, "cameras.enableAlarms", now, async (client) => {
      const servers = await client.getConfig("NetWork.AlarmServer");
      if (!Array.isArray(servers) || !servers[0]) throw new DvripError("NetWork.AlarmServer: resposta inesperada da câmera");
      servers[0] = {
        ...servers[0],
        Enable: true,
        Alarm: true,
        Protocol: "GENERAL",
        Server: { ...servers[0].Server, Address: address, Port: ALARM_SERVER_PORT },
      };
      await client.setConfig("NetWork.AlarmServer", servers);

      const enabled: string[] = [];
      const skipped: string[] = [];
      for (const name of ALARM_CONFIGS) {
        const config = (await client.getConfig(name).catch((e) => {
          if (cameraReplied(e)) return null;
          throw e;
        })) as { EventHandler: object } | null;
        if (!config) {
          skipped.push(name);
          continue;
        }
        await client.setConfig(name, { ...config, Enable: true, EventHandler: { ...config.EventHandler, MessageEnable: true } });
        enabled.push(name);
      }
      return { enabled, skipped };
    });
  }

  /**
   * WRITES to the camera, only what was asked: UPnP on/off, cloud/P2P on/off
   * (NetWork.Nat is the XMeye cloud on these firmwares; XMHeartBeat/TUTKIOTC/
   * CloudStorage/PMS — the last being the push channel to push.umeye.cn, on
   * by default from the factory — follow where supported; NetWork.DisableXmServerConn,
   * a separate kill switch, is set to the opposite of `cloud` so it agrees with it),
   * ONVIF password requirement on/off (NetWork.OnvifPwdCheckout) and/or every NTP
   * server replaced by
   * `ntpServer` (list length kept). Unsupported items are skipped and reported.
   * Only called from an explicit user action. Never reboots or resets.
   */
  static async applyNetworkSettings(id: string, input: NetworkSettingsInput, now = Date.now()) {
    return CameraDeviceService.session(id, "cameras.applyNetworkSettings", now, async (client) => {
      const { patch, applied, skipped } = configPatcher(client);
      type Config = Record<string, unknown>;
      if (input.upnp !== undefined) {
        const on = input.upnp;
        await patch<Config>("NetWork.Upnp", (c) => ({ ...c, Enable: on }));
      }
      if (input.cloud !== undefined) {
        const on = input.cloud;
        await patch<Config>("NetWork.Nat", (c) => ({ ...c, NatEnable: on }));
        for (const name of ["NetWork.XMHeartBeat", "NetWork.TUTKIOTC", "NetWork.CloudStorage", "NetWork.PMS"]) {
          await patch<Config>(name, (c) => ({ ...c, Enable: on }));
        }
        await patch<Config>("NetWork.DisableXmServerConn", (c) => ({
          ...c,
          DisableAll: !on,
          DisableDSS: !on,
          DisableNAT: !on,
          DisableRPS: !on,
        }));
      }
      if (input.onvifPassword !== undefined) {
        const on = input.onvifPassword;
        await patch<Config>("NetWork.OnvifPwdCheckout", (c) => ({ ...c, Enable: on }));
      }
      if (input.ntpServer) {
        const server = input.ntpServer;
        await patch<Config>("NetWork.NetNTP", (c) => ({
          ...c,
          Enable: true,
          Server: { ...(c.Server as object), Name: server },
          NtpServerList: ((c.NtpServerList as object[] | undefined) ?? [{ Port: 123 }]).map((e) => ({ ...e, Server: server })),
        }));
      }
      return { applied, skipped };
    });
  }

  /**
   * RTSP URLs for the camera's main stream, one per known interface (go2rtc
   * tries them in order). Same path format Frigate's own config uses for this
   * firmware family. Null when not registered.
   */
  static async rtspSources(id: string): Promise<{ name: string; urls: string[] } | null> {
    const [row] = await CameraDeviceService.select(eq(cameraDevices.id, id));
    if (!row) return null;
    const { camera, name } = row;
    const password = await decryptRouterPassword(camera.password);
    // A literal "#", "/" or "&" in the password (DVRIP has no character
    // restriction) would otherwise cut the URL short wherever it lands — RTSP
    // URLs are parsed as generic URIs before they ever reach the camera.
    const user = encodeURIComponent(camera.username);
    const pass = encodeURIComponent(password);
    const interfaces = await db
      .select({ ip: tplinkInterfaces.ip })
      .from(tplinkInterfaces)
      .where(eq(tplinkInterfaces.deviceId, camera.tplinkDeviceId));
    const urls = interfaces.map(
      ({ ip }) => `rtsp://${user}:${pass}@${ip}:554/user=${user}_password=${pass}_channel=0_stream=0&onvif=0.sdp?real_stream`,
    );
    return { name, urls };
  }

  /**
   * Runs `fn` in a DVRIP session with the camera: one session per camera at a
   * time, refused while a wrong-password block holds. Null when not registered.
   */
  static async session<T>(
    id: string,
    spanName: string,
    now: number,
    fn: (client: DvripClient, camera: { name: string; host: string }) => Promise<T>,
  ): Promise<T | null> {
    const [row] = await CameraDeviceService.select(eq(cameraDevices.id, id));
    if (!row) return null;
    const { camera, name } = row;
    if (inFlight.has(id)) throw new DvripError("Já há uma sessão em andamento com esta câmera; tente de novo em instantes");
    const until = blockedUntil.get(id) ?? 0;
    if (until > now) {
      throw new DvripError(
        `Login bloqueado até ${new Date(until).toLocaleTimeString("pt-BR")} após senha incorreta; corrija a senha para liberar`,
        RET_WRONG_PASSWORD,
      );
    }
    inFlight.add(id);
    try {
      const password = await decryptRouterPassword(camera.password);
      const interfaces = await db
        .select({ ip: tplinkInterfaces.ip })
        .from(tplinkInterfaces)
        .where(eq(tplinkInterfaces.deviceId, camera.tplinkDeviceId));
      return await withSpan(tracer, spanName, { kind: SpanKind.CLIENT, attributes: { "camera.name": name } }, () =>
        connect({ ...camera, password }, interfaces.map((i) => i.ip), (client, host) => fn(client, { name, host })),
      );
    } catch (error) {
      if (error instanceof DvripError && error.ret === RET_WRONG_PASSWORD) blockedUntil.set(id, now + LOGIN_BLOCK_MS);
      throw error;
    } finally {
      inFlight.delete(id);
    }
  }
}
