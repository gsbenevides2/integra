import { afterAll, beforeAll, beforeEach, expect, mock, test } from "bun:test";

import { createFakeDb } from "../../../../helpers/tplink-db";

const fake = createFakeDb();
let S: typeof import("@server/modules/cameras/service/devices");
let realCrypto: any, realDvrip: any;
let dvripImpl: (creds: any, fn: (c: any) => Promise<unknown>) => Promise<unknown>;
const seenCreds: any[] = [];

const row = { id: "c1", tplinkDeviceId: "d1", port: 34567, username: "admin", password: "enc:abcdEFGH", passwordHashed: true };
// readInfo: the camera joined with its TP-Link device name, then the device's interface IPs
const queueCamera = (id = "c1") => fake.queue([{ camera: { ...row, id }, name: "frente" }], [{ ip: "192.168.0.10" }]);

beforeAll(async () => {
  realCrypto = { ...(await import("@server/modules/tplink/service/passwordCrypto")) };
  realDvrip = { ...(await import("@server/modules/cameras/service/dvrip")) };
  mock.module("@server/db", () => ({ db: fake.db }));
  mock.module("@server/modules/tplink/service/passwordCrypto", () => ({
    ...realCrypto,
    encryptRouterPassword: async (p: string) => `enc:${p}`,
    decryptRouterPassword: async (p: string) => p.slice(4),
  }));
  mock.module("@server/modules/cameras/service/dvrip", () => ({
    ...realDvrip,
    withDvrip: (creds: any, fn: any) => {
      seenCreds.push(creds);
      return dvripImpl(creds, fn);
    },
  }));
  S = await import("@server/modules/cameras/service/devices");
});
afterAll(() => {
  mock.restore();
  mock.module("@server/modules/tplink/service/passwordCrypto", () => realCrypto);
  mock.module("@server/modules/cameras/service/dvrip", () => realDvrip);
});
beforeEach(() => {
  fake.reset();
  seenCreds.length = 0;
});

const okClient = {
  request: async (msgId: number) =>
    msgId === realDvrip.MSG.SYSINFO ? { SystemInfo: { SerialNo: "s" } } : { OPLogQuery: [{ Type: "LogIn" }] },
  getConfig: async (name: string) => {
    if (name === "NetWork.TUTKIOTC") throw new Error("NetWork.TUTKIOTC: Ret 607");
    return name === "NetWork.Wifi" ? { SSID: "casa", Keys: "wifi-secret", KeyType: 1 } : { name };
  },
};

test("abstract class constructor", () => {
  expect(new (S.CameraDeviceService as any)()).toBeDefined();
});

test("redactSecrets hides string secrets at any depth", () => {
  expect(S.redactSecrets([{ Keys: "k", KeyType: 1, Server: { Password: "p", Name: "n" } }, null, 3])).toEqual([
    { Keys: "***", KeyType: 1, Server: { Password: "***", Name: "n" } },
    null,
    3,
  ]);
});

test("list never returns the password", async () => {
  fake.queue([{ camera: row, name: "frente" }]);
  const [listed] = await S.CameraDeviceService.list();
  expect(listed!.password).toBeUndefined();
  expect(listed!.name).toBe("frente");
});

test("create encrypts; update encrypts only a new password and skips empty updates", async () => {
  fake.queue([{ id: "new" }]);
  expect(await S.CameraDeviceService.create({ ...row, password: "segredo" })).toEqual({ id: "new" });
  expect(fake.calls.find((c) => c.method === "values")!.args[0]).toMatchObject({ password: "enc:segredo" });

  fake.reset();
  await S.CameraDeviceService.update("c1", {});
  expect(fake.calls).toEqual([]);
  await S.CameraDeviceService.update("c1", { username: "root" });
  expect(fake.calls.find((c) => c.method === "set")!.args[0]).toEqual({ username: "root" });
  fake.reset();
  await S.CameraDeviceService.update("c1", { password: "nova" });
  expect(fake.calls.find((c) => c.method === "set")!.args[0]).toEqual({ password: "enc:nova" });
  await S.CameraDeviceService.delete("c1");
  expect(fake.calls.some((c) => c.method === "delete")).toBe(true);
});

test("readInfo: 404 when missing", async () => {
  fake.queue([]);
  expect(await S.CameraDeviceService.readInfo("x")).toBeNull();
});

test("readInfo reads every item, keeps per-item errors and redacts", async () => {
  dvripImpl = (_c, fn) => fn(okClient);
  queueCamera();
  const info = (await S.CameraDeviceService.readInfo("c1"))!;
  expect(info.name).toBe("frente");
  expect(info.host).toBe("192.168.0.10");
  expect(seenCreds[0]).toMatchObject({ host: "192.168.0.10", password: "abcdEFGH", passwordHashed: true });
  expect(info.items.SystemInfo).toEqual({ SerialNo: "s" });
  expect(info.items["NetWork.Wifi"]).toEqual({ SSID: "casa", Keys: "***", KeyType: 1 });
  expect(info.items["NetWork.TUTKIOTC"]).toEqual({ error: "NetWork.TUTKIOTC: Ret 607" });
  expect(info.items.OPLogQuery).toEqual([{ Type: "LogIn" }]);
  expect(Object.keys(info.items)).toHaveLength(S.CONFIG_ITEMS.length + 2);

  dvripImpl = (_c, fn) => fn({ ...okClient, request: async () => ({}) });
  queueCamera();
  expect((await S.CameraDeviceService.readInfo("c1"))!.items.OPLogQuery).toEqual([]);
});

test("a wrong password blocks new logins until the credentials change or time passes", async () => {
  const id = "blocked";
  dvripImpl = async () => {
    throw new realDvrip.DvripError("Usuário ou senha incorretos", 203);
  };
  queueCamera(id);
  await expect(S.CameraDeviceService.readInfo(id, 1000)).rejects.toThrow("Usuário ou senha incorretos");

  fake.queue([{ camera: { ...row, id }, name: "frente" }]); // blocked before the interfaces lookup
  await expect(S.CameraDeviceService.readInfo(id, 2000)).rejects.toThrow("Login bloqueado");
  expect(seenCreds).toHaveLength(1);

  dvripImpl = (_c, fn) => fn(okClient);
  queueCamera(id);
  await S.CameraDeviceService.readInfo(id, 1000 + S.LOGIN_BLOCK_MS + 1);
  expect(seenCreds).toHaveLength(2);

  // other errors do not block; updating the credentials lifts a block
  dvripImpl = async () => {
    throw new Error("timeout");
  };
  queueCamera(id);
  await expect(S.CameraDeviceService.readInfo(id, S.LOGIN_BLOCK_MS + 5000)).rejects.toThrow("timeout");
  dvripImpl = async () => {
    throw new realDvrip.DvripError("x", 203);
  };
  queueCamera(id);
  await expect(S.CameraDeviceService.readInfo(id, S.LOGIN_BLOCK_MS + 6000)).rejects.toThrow("x");
  await S.CameraDeviceService.update(id, { password: "certa" });
  dvripImpl = (_c, fn) => fn(okClient);
  queueCamera(id);
  await S.CameraDeviceService.readInfo(id, S.LOGIN_BLOCK_MS + 7000);
});

test("connect tries each host until one answers; a camera reply stops it", async () => {
  const creds = { port: 1, username: "u", password: "p", passwordHashed: false };
  const tried: string[] = [];
  dvripImpl = async (c, fn) => {
    tried.push(c.host);
    if (c.host === "a") throw new Error("ECONNREFUSED");
    if (c.host === "b") throw new realDvrip.DvripError("DVRIP timeout (b)");
    return fn(okClient);
  };
  expect(await S.connect(creds, ["a", "b", "c"], async (_client, host) => host)).toBe("c");
  expect(tried).toEqual(["a", "b", "c"]);

  await expect(S.connect(creds, ["a", "b"], async () => 1)).rejects.toThrow("DVRIP timeout (b)");
  await expect(S.connect(creds, [], async () => 1)).rejects.toThrow("Nenhuma interface cadastrada");

  tried.length = 0;
  dvripImpl = async (c) => {
    tried.push(c.host);
    throw new realDvrip.DvripError("Usuário ou senha incorretos", 203);
  };
  await expect(S.connect(creds, ["a", "b"], async () => 1)).rejects.toThrow("Usuário ou senha incorretos");
  expect(tried).toEqual(["a"]);
});

test("readInfo defaults to the current time", async () => {
  dvripImpl = (_c, fn) => fn(okClient);
  queueCamera();
  await S.CameraDeviceService.readInfo("c1");
});
