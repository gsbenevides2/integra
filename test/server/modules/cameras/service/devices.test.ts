import { afterAll, beforeAll, beforeEach, expect, mock, test } from "bun:test";

import { createFakeDb } from "../../../../helpers/tplink-db";

const fake = createFakeDb();
let S: typeof import("@server/modules/cameras/service/devices");
let realCrypto: any, realDvrip: any;
let dvripImpl: (creds: any, fn: (c: any) => Promise<unknown>) => Promise<unknown>;
const seenCreds: any[] = [];

const row = { id: "c1", name: "frente", host: "192.168.0.10", port: 34567, username: "admin", password: "enc:abcdEFGH", passwordHashed: true };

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
  setConfig: async () => {},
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
  fake.queue([row]);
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
  await S.CameraDeviceService.update("c1", { host: "h" });
  expect(fake.calls.find((c) => c.method === "set")!.args[0]).toEqual({ host: "h" });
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
  fake.queue([row]);
  const info = (await S.CameraDeviceService.readInfo("c1"))!;
  expect(seenCreds[0]).toMatchObject({ host: "192.168.0.10", password: "abcdEFGH", passwordHashed: true });
  expect(info.items.SystemInfo).toEqual({ SerialNo: "s" });
  expect(info.items["NetWork.Wifi"]).toEqual({ SSID: "casa", Keys: "***", KeyType: 1 });
  expect(info.items["NetWork.TUTKIOTC"]).toEqual({ error: "NetWork.TUTKIOTC: Ret 607" });
  expect(info.items.OPLogQuery).toEqual([{ Type: "LogIn" }]);
  expect(Object.keys(info.items)).toHaveLength(S.CONFIG_ITEMS.length + 2);

  dvripImpl = (_c, fn) => fn({ ...okClient, request: async () => ({}) });
  fake.queue([row]);
  expect((await S.CameraDeviceService.readInfo("c1"))!.items.OPLogQuery).toEqual([]);
});

test("a wrong password blocks new logins until the credentials change or time passes", async () => {
  const id = "blocked";
  dvripImpl = async () => {
    throw new realDvrip.DvripError("Usuário ou senha incorretos", 203);
  };
  fake.queue([{ ...row, id }]);
  await expect(S.CameraDeviceService.readInfo(id, 1000)).rejects.toThrow("Usuário ou senha incorretos");

  fake.queue([{ ...row, id }]);
  await expect(S.CameraDeviceService.readInfo(id, 2000)).rejects.toThrow("Login bloqueado");
  expect(seenCreds).toHaveLength(1);

  dvripImpl = (_c, fn) => fn(okClient);
  fake.queue([{ ...row, id }]);
  await S.CameraDeviceService.readInfo(id, 1000 + S.LOGIN_BLOCK_MS + 1);
  expect(seenCreds).toHaveLength(2);

  // other errors do not block; updating the credentials lifts a block
  dvripImpl = async () => {
    throw new Error("timeout");
  };
  fake.queue([{ ...row, id }]);
  await expect(S.CameraDeviceService.readInfo(id, S.LOGIN_BLOCK_MS + 5000)).rejects.toThrow("timeout");
  dvripImpl = async () => {
    throw new realDvrip.DvripError("x", 203);
  };
  fake.queue([{ ...row, id }]);
  await expect(S.CameraDeviceService.readInfo(id, S.LOGIN_BLOCK_MS + 6000)).rejects.toThrow("x");
  await S.CameraDeviceService.update(id, { password: "certa" });
  dvripImpl = (_c, fn) => fn(okClient);
  fake.queue([{ ...row, id }]);
  await S.CameraDeviceService.readInfo(id, S.LOGIN_BLOCK_MS + 7000);
});

test("readInfo defaults to the current time", async () => {
  dvripImpl = (_c, fn) => fn(okClient);
  fake.queue([row]);
  await S.CameraDeviceService.readInfo("c1");
});

test("enableAlarms points the alarm server at Integra and turns on the supported alarms", async () => {
  const prev = process.env.CAMERA_ALARM_SERVER_HOST;
  process.env.CAMERA_ALARM_SERVER_HOST = "192.168.0.3";
  const writes: [string, any][] = [];
  dvripImpl = (_c, fn) =>
    fn({
      ...okClient,
      setConfig: async (name: string, value: unknown) => void writes.push([name, value]),
      getConfig: async (name: string) => {
        if (name === "NetWork.AlarmServer")
          return [{ Enable: false, Protocol: "GENERAL", Server: { Name: "AlarmServer", Address: "0x0", Port: 1 } }, { Enable: false }];
        if (name === "Alarm.LoginFailed") throw new Error("Ret 607");
        return { Enable: false, EventHandler: { MessageEnable: false, LogEnable: true } };
      },
    });
  fake.queue([row]);
  expect(await S.CameraDeviceService.enableAlarms("c1")).toEqual({
    enabled: ["Alarm.NetAbort", "Alarm.NetIPConflict"],
    skipped: ["Alarm.LoginFailed"],
  });
  expect(writes[0]).toEqual([
    "NetWork.AlarmServer",
    [
      { Enable: true, Alarm: true, Protocol: "GENERAL", Server: { Name: "AlarmServer", Address: "0x0300A8C0", Port: 15002 } },
      { Enable: false },
    ],
  ]);
  expect(writes[1]).toEqual(["Alarm.NetAbort", { Enable: true, EventHandler: { MessageEnable: true, LogEnable: true } }]);

  fake.queue([]);
  expect(await S.CameraDeviceService.enableAlarms("x", 0)).toBeNull();
  delete process.env.CAMERA_ALARM_SERVER_HOST;
  await expect(S.CameraDeviceService.enableAlarms("c1")).rejects.toThrow("CAMERA_ALARM_SERVER_HOST");
  if (prev !== undefined) process.env.CAMERA_ALARM_SERVER_HOST = prev;
});

test("applyNetworkSettings writes only what was asked and skips unsupported items", async () => {
  const writes: [string, any][] = [];
  const configs: Record<string, unknown> = {
    "NetWork.Upnp": { Enable: true, HTTPPort: 80 },
    "NetWork.Nat": { NatEnable: true, Addr: "secu100.net" },
    "NetWork.CloudStorage": { Enable: true },
    "NetWork.NetNTP": {
      Enable: false,
      Server: { Name: "time.windows.com", Port: 123 },
      NtpServerList: [{ Port: 123, Server: "time.windows.com" }, { Port: 123, Server: "ntp.gwadar.cn" }],
      TimeZone: 14,
    },
  };
  dvripImpl = (_c, fn) =>
    fn({
      ...okClient,
      setConfig: async (name: string, value: unknown) => void writes.push([name, value]),
      getConfig: async (name: string) => {
        if (!(name in configs)) throw new Error(`${name}: Ret 607`);
        return configs[name];
      },
    });

  fake.queue([row]);
  expect(await S.CameraDeviceService.applyNetworkSettings("c1", { disableUpnp: true, disableCloud: true, ntpServer: "a.st1.ntp.br" })).toEqual({
    applied: ["NetWork.Upnp", "NetWork.Nat", "NetWork.CloudStorage", "NetWork.NetNTP"],
    skipped: ["NetWork.XMHeartBeat", "NetWork.TUTKIOTC"],
  });
  expect(writes).toEqual([
    ["NetWork.Upnp", { Enable: false, HTTPPort: 80 }],
    ["NetWork.Nat", { NatEnable: false, Addr: "secu100.net" }],
    ["NetWork.CloudStorage", { Enable: false }],
    [
      "NetWork.NetNTP",
      {
        Enable: true,
        Server: { Name: "a.st1.ntp.br", Port: 123 },
        NtpServerList: [{ Port: 123, Server: "a.st1.ntp.br" }, { Port: 123, Server: "a.st1.ntp.br" }],
        TimeZone: 14,
      },
    ],
  ]);

  writes.length = 0;
  configs["NetWork.NetNTP"] = { Server: {} };
  fake.queue([row]);
  expect(await S.CameraDeviceService.applyNetworkSettings("c1", { ntpServer: "192.168.0.1" }, 0)).toEqual({ applied: ["NetWork.NetNTP"], skipped: [] });
  expect(writes[0]![1].NtpServerList).toEqual([{ Port: 123, Server: "192.168.0.1" }]);

  fake.queue([row]);
  expect(await S.CameraDeviceService.applyNetworkSettings("c1", {})).toEqual({ applied: [], skipped: [] });
  fake.queue([]);
  expect(await S.CameraDeviceService.applyNetworkSettings("x", { disableUpnp: true })).toBeNull();
});
