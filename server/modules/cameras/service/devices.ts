import { db } from "@server/db";
import { cameraDevices } from "@server/db/schema";
import { decryptRouterPassword, encryptRouterPassword } from "@server/modules/tplink/service/passwordCrypto";

import { SpanKind, trace } from "@opentelemetry/api";
import { eq } from "drizzle-orm";

import { withSpan } from "../../../instrumentation/withSpan";
import type { CameraInput } from "../model";
import { DvripError, MSG, RET_WRONG_PASSWORD, withDvrip } from "./dvrip";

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
  "AVEnc.Encode",
] as const;

/** After a wrong password, no new login for this long: the camera locks the user after a few failures. */
export const LOGIN_BLOCK_MS = 15 * 60 * 1000;
const blockedUntil = new Map<string, number>();

/** Hides secrets the camera hands back (Wi-Fi key, NTP/alarm server passwords). */
export function redactSecrets(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(redactSecrets);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, /pass|key/i.test(k) && typeof v === "string" ? "***" : redactSecrets(v)]),
    );
  }
  return value;
}

export abstract class CameraDeviceService {
  // explicit ctor: bun reports an implicit constructor as an uncovered function
  constructor() {}

  static async list() {
    const rows = await db.select().from(cameraDevices).orderBy(cameraDevices.name);
    return rows.map((row) => ({ ...row, password: undefined }));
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
    await db.update(cameraDevices).set(changes).where(eq(cameraDevices.id, id));
    blockedUntil.delete(id); // new credentials: allow a login again
  }

  static async delete(id: string): Promise<void> {
    await db.delete(cameraDevices).where(eq(cameraDevices.id, id));
    blockedUntil.delete(id);
  }

  /**
   * Logs in over DVRIP and reads SystemInfo, the config items in CONFIG_ITEMS
   * and the internal log (OPLogQuery). An item the firmware does not support
   * comes back as `{ error }` instead of failing the whole read. Null when the
   * camera is not registered. A wrong
   * password blocks new logins to this camera for LOGIN_BLOCK_MS.
   */
  static async readInfo(id: string, now = Date.now()) {
    const [camera] = await db.select().from(cameraDevices).where(eq(cameraDevices.id, id));
    if (!camera) return null;
    const until = blockedUntil.get(id) ?? 0;
    if (until > now) {
      throw new DvripError(
        `Login bloqueado até ${new Date(until).toLocaleTimeString("pt-BR")} após senha incorreta; corrija a senha para liberar`,
        RET_WRONG_PASSWORD,
      );
    }
    const password = await decryptRouterPassword(camera.password);

    return withSpan(
      tracer,
      "cameras.readInfo",
      { kind: SpanKind.CLIENT, attributes: { "server.address": camera.host, "camera.name": camera.name } },
      () =>
        withDvrip({ ...camera, password }, async (client) => {
          const items: Record<string, unknown> = {};
          const read = async (name: string, fn: () => Promise<unknown>) => {
            items[name] = await fn().then(redactSecrets, (e: Error) => ({ error: e.message }));
          };
          await read("SystemInfo", async () => (await client.request(MSG.SYSINFO, { Name: "SystemInfo" })).SystemInfo);
          for (const name of CONFIG_ITEMS) await read(name, () => client.getConfig(name));
          await read("OPLogQuery", async () => {
            const reply = await client.request(MSG.LOG_QUERY, {
              Name: "OPLogQuery",
              OPLogQuery: { BeginTime: "2000-01-01 00:00:00", EndTime: "2037-12-31 23:59:59", LogPosition: 0, Type: "LogAll" },
            });
            return reply.OPLogQuery ?? [];
          });
          return { name: camera.name, host: camera.host, items };
        }).catch((error: unknown) => {
          if (error instanceof DvripError && error.ret === RET_WRONG_PASSWORD) {
            blockedUntil.set(id, now + LOGIN_BLOCK_MS);
          }
          throw error;
        }),
    );
  }
}
