import { afterAll, beforeAll, beforeEach, expect, mock, test } from "bun:test";

import { createFakeDb } from "../../../../helpers/tplink-db";

const fake = createFakeDb();
let S: typeof import("@server/modules/cameras/service/devices");
let realCrypto: any, realDvrip: any, realLive: any;
let dvripImpl: (creds: any, fn: (c: any) => Promise<unknown>) => Promise<unknown>;
const seenCreds: any[] = [];

const row = { id: "c1", tplinkDeviceId: "d1", port: 34567, username: "admin", password: "enc:abcdEFGH", passwordHashed: true };
// readInfo: the camera joined with its TP-Link device name, then the device's interface IPs
const queueCamera = (id = "c1") => fake.queue([{ ...row, id, deviceName: "frente" }], [{ ip: "192.168.0.10" }]);
const stopGo2rtc = mock(() => {});

beforeAll(async () => {
  realCrypto = { ...(await import("@server/modules/tplink/service/passwordCrypto")) };
  realDvrip = { ...(await import("@server/modules/cameras/service/dvrip")) };
  realLive = { ...(await import("@server/modules/cameras/service/live")) };
  mock.module("@server/db", () => ({ db: fake.db }));
  mock.module("@server/modules/cameras/service/live", () => ({ stopGo2rtc }));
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
  mock.module("@server/modules/cameras/service/live", () => realLive);
});
beforeEach(() => {
  fake.reset();
  seenCreds.length = 0;
  stopGo2rtc.mockClear();
});

const okClient = {
  request: async (msgId: number) =>
    msgId === realDvrip.MSG.SYSINFO ? { SystemInfo: { SerialNo: "s" } } : { OPLogQuery: [{ Type: "LogIn" }] },
  command: async (_msgId: number, name: string) => (name === "StorageInfo" ? { StorageInfo: [{ PlysicalNo: 1 }] } : {}),
  setConfig: async () => {},
  getConfig: async (name: string) => {
    if (name === "NetWork.TUTKIOTC") throw new realDvrip.DvripError("NetWork.TUTKIOTC: Ret 607", 607);
    return name === "NetWork.Wifi" ? { SSID: "casa", Keys: "wifi-secret", KeyType: 1 } : { name };
  },
};

test("abstract class constructor", () => {
  expect(new (S.CameraDeviceService as any)()).toBeDefined();
});

test("redactSecrets hides string secrets at any depth", () => {
  expect(S.redactSecrets({ Pwd: "a", AccessToken: "b", ClientSecret: "c" })).toEqual({ Pwd: "***", AccessToken: "***", ClientSecret: "***" });
  expect(S.redactSecrets([{ Keys: "k", KeyType: 1, Server: { Password: "p", Name: "n" } }, null, 3])).toEqual([
    { Keys: "***", KeyType: 1, Server: { Password: "***", Name: "n" } },
    null,
    3,
  ]);
});

test("list never returns the password", async () => {
  fake.queue([{ ...row, deviceName: "frente" }]);
  const [listed] = await S.CameraDeviceService.list();
  expect(listed!.password).toBeUndefined();
  expect(listed!.name).toBe("frente");
  // TP-Link device gone: still listed, named by its id, so it can be removed
  fake.queue([{ ...row, deviceName: null }]);
  expect((await S.CameraDeviceService.list())[0]!.name).toBe("d1");
});

test("create encrypts; update encrypts only a new password and skips empty updates", async () => {
  fake.queue([{ id: "new" }]);
  expect(await S.CameraDeviceService.create({ ...row, password: "segredo" })).toEqual({ id: "new" });
  expect(fake.calls.find((c) => c.method === "values")!.args[0]).toMatchObject({ password: "enc:segredo" });

  fake.reset();
  await S.CameraDeviceService.update("c1", {});
  expect(fake.calls).toEqual([]);
  expect(stopGo2rtc).not.toHaveBeenCalled(); // nothing changed: go2rtc's credentials still hold
  await S.CameraDeviceService.update("c1", { username: "root" });
  expect(fake.calls.find((c) => c.method === "set")!.args[0]).toEqual({ username: "root" });
  expect(stopGo2rtc).toHaveBeenCalledTimes(1); // go2rtc only reads credentials at startup: force a respawn
  fake.reset();
  await S.CameraDeviceService.update("c1", { password: "nova" });
  expect(fake.calls.find((c) => c.method === "set")!.args[0]).toEqual({ password: "enc:nova" });
  expect(stopGo2rtc).toHaveBeenCalledTimes(2);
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
  expect(info.items.StorageInfo).toEqual([{ PlysicalNo: 1 }]);
  expect(Object.keys(info.items)).toHaveLength(S.CONFIG_ITEMS.length + 3);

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

  fake.queue([{ ...row, id, deviceName: "frente" }]); // blocked before the interfaces lookup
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
    if (c.host === "a" || c.host === "d") throw new Error("ECONNREFUSED");
    if (c.host === "b") throw new realDvrip.DvripError("DVRIP timeout (b)");
    return fn(okClient);
  };
  expect(await S.connect(creds, ["a", "b", "c"], async (_client, host) => host)).toBe("c");
  expect(tried).toEqual(["a", "b", "c"]);

  // a failure after login (fn may have written) never moves on to the next host
  tried.length = 0;
  await expect(
    S.connect(creds, ["c", "d"], async () => {
      throw new Error("ECONNRESET");
    }),
  ).rejects.toThrow("ECONNRESET");
  expect(tried).toEqual(["c"]);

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
        if (name === "Alarm.LoginFailed") throw new realDvrip.DvripError("Alarm.LoginFailed: Ret 607", 607);
        return { Enable: false, EventHandler: { MessageEnable: false, LogEnable: true } };
      },
    });
  queueCamera();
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
    "NetWork.PMS": { Enable: true, ServName: "push.umeye.cn", Port: 80, BoxID: "" },
    "NetWork.DisableXmServerConn": { DisableAll: false, DisableDSS: false, DisableNAT: false, DisableRPS: false },
    "NetWork.OnvifPwdCheckout": { Enable: false },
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
        if (!(name in configs)) throw new realDvrip.DvripError(`${name}: Ret 607`, 607);
        return configs[name];
      },
    });

  queueCamera();
  expect(
    await S.CameraDeviceService.applyNetworkSettings("c1", { upnp: false, cloud: false, onvifPassword: true, ntpServer: "a.st1.ntp.br" }),
  ).toEqual({
    applied: [
      "NetWork.Upnp",
      "NetWork.Nat",
      "NetWork.CloudStorage",
      "NetWork.PMS",
      "NetWork.DisableXmServerConn",
      "NetWork.OnvifPwdCheckout",
      "NetWork.NetNTP",
    ],
    skipped: ["NetWork.XMHeartBeat", "NetWork.TUTKIOTC"],
  });
  expect(writes).toEqual([
    ["NetWork.Upnp", { Enable: false, HTTPPort: 80 }],
    ["NetWork.Nat", { NatEnable: false, Addr: "secu100.net" }],
    ["NetWork.CloudStorage", { Enable: false }],
    ["NetWork.PMS", { Enable: false, ServName: "push.umeye.cn", Port: 80, BoxID: "" }],
    ["NetWork.DisableXmServerConn", { DisableAll: true, DisableDSS: true, DisableNAT: true, DisableRPS: true }],
    ["NetWork.OnvifPwdCheckout", { Enable: true }],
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

  // turning them back on writes true, to the same items
  writes.length = 0;
  queueCamera();
  await S.CameraDeviceService.applyNetworkSettings("c1", { upnp: true, cloud: true });
  expect(writes).toEqual([
    ["NetWork.Upnp", { Enable: true, HTTPPort: 80 }],
    ["NetWork.Nat", { NatEnable: true, Addr: "secu100.net" }],
    ["NetWork.CloudStorage", { Enable: true }],
    ["NetWork.PMS", { Enable: true, ServName: "push.umeye.cn", Port: 80, BoxID: "" }],
    ["NetWork.DisableXmServerConn", { DisableAll: false, DisableDSS: false, DisableNAT: false, DisableRPS: false }],
  ]);

  writes.length = 0;
  configs["NetWork.NetNTP"] = { Server: {} };
  queueCamera();
  expect(await S.CameraDeviceService.applyNetworkSettings("c1", { ntpServer: "192.168.0.1" }, 0)).toEqual({ applied: ["NetWork.NetNTP"], skipped: [] });
  expect(writes[0]![1].NtpServerList).toEqual([{ Port: 123, Server: "192.168.0.1" }]);

  queueCamera();
  expect(await S.CameraDeviceService.applyNetworkSettings("c1", {})).toEqual({ applied: [], skipped: [] });
  fake.queue([]);
  expect(await S.CameraDeviceService.applyNetworkSettings("x", { upnp: false })).toBeNull();
});

test("enableAlarms: an unexpected AlarmServer reply or a connection failure is an error, not a skip", async () => {
  process.env.CAMERA_ALARM_SERVER_HOST = "192.168.0.3";
  dvripImpl = (_c, fn) => fn({ ...okClient, getConfig: async () => ({ not: "a list" }) });
  queueCamera();
  await expect(S.CameraDeviceService.enableAlarms("c1")).rejects.toThrow("NetWork.AlarmServer: resposta inesperada");

  dvripImpl = (_c, fn) =>
    fn({
      ...okClient,
      getConfig: async (name: string) => {
        if (name === "NetWork.AlarmServer") return [{ Server: {} }];
        throw new realDvrip.DvripError("DVRIP connection closed (h)");
      },
    });
  queueCamera();
  await expect(S.CameraDeviceService.enableAlarms("c1")).rejects.toThrow("DVRIP connection closed");
  delete process.env.CAMERA_ALARM_SERVER_HOST;
});

test("applyNetworkSettings: a failure says what was already written", async () => {
  dvripImpl = (_c, fn) =>
    fn({
      ...okClient,
      setConfig: async (name: string) => {
        if (name === "NetWork.Nat") throw new realDvrip.DvripError("NetWork.Nat: Ret 607", 607);
      },
      getConfig: async (name: string) => {
        if (name === "NetWork.NetNTP") throw new Error("DVRIP timeout (h)");
        return { Enable: true };
      },
    });
  queueCamera();
  await expect(S.CameraDeviceService.applyNetworkSettings("c1", { upnp: false, cloud: false })).rejects.toThrow(
    "NetWork.Nat: Ret 607 (já gravado: NetWork.Upnp)",
  );
  queueCamera();
  await expect(S.CameraDeviceService.applyNetworkSettings("c1", { ntpServer: "a.st1.ntp.br" })).rejects.toThrow(
    "DVRIP timeout (h) (já gravado: nada)",
  );
});

test("only one session per camera at a time", async () => {
  let release!: () => void;
  dvripImpl = (_c, fn) => new Promise((r) => (release = () => r(fn(okClient))));
  queueCamera();
  const first = S.CameraDeviceService.readInfo("c1");
  await Bun.sleep(5);
  fake.queue([{ ...row, deviceName: "frente" }]);
  await expect(S.CameraDeviceService.readInfo("c1")).rejects.toThrow("Já há uma sessão em andamento");
  release();
  await first;
  dvripImpl = (_c, fn) => fn(okClient);
  queueCamera();
  await S.CameraDeviceService.readInfo("c1"); // free again
});

test("only a real credential change lifts a wrong-password block", async () => {
  const id = "keep-block";
  dvripImpl = async () => {
    throw new realDvrip.DvripError("Usuário ou senha incorretos", 203);
  };
  queueCamera(id);
  await expect(S.CameraDeviceService.readInfo(id, 1000)).rejects.toThrow();
  await S.CameraDeviceService.update(id, { port: 34568 });
  // the edit form sends username and the hash flag even when untouched
  fake.queue([{ username: "admin", passwordHashed: true }]);
  await S.CameraDeviceService.update(id, { username: "admin", passwordHashed: true });
  fake.queue([{ ...row, id, deviceName: "frente" }]);
  await expect(S.CameraDeviceService.readInfo(id, 2000)).rejects.toThrow("Login bloqueado");
  for (const change of [{ username: "root" }, { passwordHashed: false }]) {
    fake.queue([{ username: "admin", passwordHashed: true }]);
    await S.CameraDeviceService.update(id, change);
    queueCamera(id);
    await expect(S.CameraDeviceService.readInfo(id, 3000)).rejects.toThrow("Usuário ou senha incorretos");
  }
});

test("byFrigate returns the linked camera without its password, or null", async () => {
  fake.queue([{ ...row, frigateCamera: "frente", deviceName: "Câmera Frente" }]);
  expect(await S.CameraDeviceService.byFrigate("frente")).toMatchObject({ id: "c1", name: "Câmera Frente", password: undefined });
  expect(await S.CameraDeviceService.byFrigate("nada")).toBeNull();
});

test("rtspSources builds one RTSP URL per known interface, decrypted; null for an unknown camera", async () => {
  fake.queue([{ ...row, deviceName: "frente" }], [{ ip: "192.168.0.10" }, { ip: "192.168.0.13" }]);
  expect(await S.CameraDeviceService.rtspSources("c1")).toEqual({
    name: "frente",
    urls: [
      "rtsp://admin:abcdEFGH@192.168.0.10:554/user=admin_password=abcdEFGH_channel=0_stream=0&onvif=0.sdp?real_stream",
      "rtsp://admin:abcdEFGH@192.168.0.13:554/user=admin_password=abcdEFGH_channel=0_stream=0&onvif=0.sdp?real_stream",
    ],
  });
  expect(await S.CameraDeviceService.rtspSources("nope")).toBeNull();
});

test("rtspSources percent-encodes a password with URL-breaking characters", async () => {
  fake.queue([{ ...row, password: "enc:fake#pass1", deviceName: "tras" }], [{ ip: "192.168.0.11" }]);
  expect(await S.CameraDeviceService.rtspSources("c1")).toEqual({
    name: "tras",
    urls: ["rtsp://admin:fake%23pass1@192.168.0.11:554/user=admin_password=fake%23pass1_channel=0_stream=0&onvif=0.sdp?real_stream"],
  });
});

test("importFromFrigate registers, updates and never keeps a password the camera refused", async () => {
  const path = `${require("node:os").tmpdir()}/integra-frigate-${Date.now()}.yaml`;
  await Bun.write(
    path,
    `cameras:
  semonvif: {}
  semip: { onvif: { host: 10.0.0.9, user: admin, password: x } }
  frente: { onvif: { host: 192.168.0.10, user: admin, password: abcdEFGH } }
  tras: { onvif: { host: 192.168.0.11, user: ywrh, password: 12345678 } }
  errada: { onvif: { host: 192.168.0.12, user: errado, password: x } }
  bloqueada: { onvif: { host: 192.168.0.12, user: errado, password: x } }
  offline: { onvif: { host: 192.168.0.14, user: admin, password: x } }
`,
  );
  process.env.FRIGATE_CONFIG_PATH = path;
  dvripImpl = async (c, fn) => {
    if (c.username === "errado") throw new realDvrip.DvripError("Usuário ou senha incorretos", 203);
    if (c.host === "192.168.0.14") throw new Error("ECONNREFUSED");
    return fn(okClient);
  };
  fake.queue(
    [], // semip: no interface
    [{ deviceId: "d1" }], [{ ...row, deviceName: "Câmera Frente" }], [{ ip: "192.168.0.10" }], [], // frente: update
    [{ deviceId: "d2" }], [], [{ ip: "192.168.0.11" }], [], // tras: insert
    [{ deviceId: "d3" }], [{ ...row, id: "c3", tplinkDeviceId: "d3", deviceName: "Garagem" }], [{ ip: "192.168.0.12" }], [], // errada
    [{ deviceId: "d3" }], [{ ...row, id: "c3", tplinkDeviceId: "d3", deviceName: "Garagem" }], // bloqueada
    [{ deviceId: "d4" }], [], [{ ip: "192.168.0.14" }], // offline, not registered
  );
  const results = await S.CameraDeviceService.importFromFrigate(5000);
  expect(results).toEqual([
    { frigate: "semonvif", status: "sem bloco onvif completo no Frigate" },
    { frigate: "semip", status: "nenhum aparelho do TP-Link com o IP 10.0.0.9" },
    { frigate: "frente", name: "Câmera Frente", status: "atualizada" },
    { frigate: "tras", status: "cadastrada" },
    { frigate: "errada", name: "Garagem", status: "a câmera recusou a senha do Frigate; credenciais mantidas" },
    { frigate: "bloqueada", name: "Garagem", status: "login bloqueado após senha incorreta; tente mais tarde" },
    { frigate: "offline", status: "a câmera não respondeu: ECONNREFUSED" },
  ]);
  // the stored "already hashed" flag is reused for the test login; new cameras start unhashed
  expect(seenCreds[0]).toMatchObject({ host: "192.168.0.10", username: "admin", password: "abcdEFGH", passwordHashed: true });
  expect(seenCreds[1]).toMatchObject({ host: "192.168.0.11", username: "ywrh", passwordHashed: false });
  const sets = fake.calls.filter((c) => c.method === "set" || c.method === "values").map((c) => c.args[0]);
  expect(sets).toEqual([
    { port: 34567, username: "admin", password: "enc:abcdEFGH", passwordHashed: true, frigateCamera: "frente" },
    { port: 34567, username: "ywrh", password: "enc:12345678", passwordHashed: false, frigateCamera: "tras", tplinkDeviceId: "d2" },
    { frigateCamera: "errada" }, // link only: the refused password is not stored
  ]);
  require("node:fs").rmSync(path);
  delete process.env.FRIGATE_CONFIG_PATH;
});
