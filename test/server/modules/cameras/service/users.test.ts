import { afterAll, beforeAll, beforeEach, expect, mock, test } from "bun:test";

import { createFakeDb } from "../../../../helpers/tplink-db";

const fake = createFakeDb();
let S: typeof import("@server/modules/cameras/service/users");
let realCrypto: any, realDvrip: any;
let dvripImpl: (creds: any, fn: (c: any) => Promise<unknown>) => Promise<unknown>;

const row = { id: "c1", tplinkDeviceId: "d1", port: 34567, username: "admin", password: "enc:abcdEFGH", passwordHashed: true };
const queueCamera = (id = "c1") => fake.queue([{ ...row, id, deviceName: "frente" }], [{ ip: "192.168.0.10" }]);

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
    withDvrip: (creds: any, fn: any) => dvripImpl(creds, fn),
  }));
  S = await import("@server/modules/cameras/service/users");
});
afterAll(() => {
  mock.restore();
  mock.module("@server/modules/tplink/service/passwordCrypto", () => realCrypto);
  mock.module("@server/modules/cameras/service/dvrip", () => realDvrip);
});
beforeEach(() => {
  // Re-asserted per test: another cameras test file's own mock.module("@server/db", ...)
  // can interleave with this one's, racing for which fake backs the shared "@server/db".
  mock.module("@server/db", () => ({ db: fake.db }));
  fake.reset();
});

const GROUPS = [
  { Name: "admin", Memo: "Administrator Group", AuthorityList: ["All"] },
  { Name: "user", Memo: "User Group", AuthorityList: ["Monitor", "Playback"] },
];
const USERS = [
  { Name: "admin", Group: "admin", Memo: "Administrator", AuthorityList: ["All"], Reserved: true, Sharable: true },
  { Name: "operador", Group: "user", Memo: "", AuthorityList: ["Monitor"], Reserved: false, Sharable: true },
];

const readClient = {
  request: async () => ({ Ret: 100 }),
  command: async (_msgId: number, name: string) => (name === "Groups" ? { Ret: 100, Groups: GROUPS } : { Ret: 100, Users: USERS }),
  getConfig: async () => ({}),
  setConfig: async () => {},
};

test("listGroups and listUsers read-only; passwords are never present to redact but the helper still runs", async () => {
  dvripImpl = (_c, fn) => fn(readClient);
  queueCamera();
  expect(await S.listGroups("c1")).toEqual(GROUPS);
  queueCamera();
  expect(await S.listUsers("c1")).toEqual(USERS);
  fake.queue([]);
  expect(await S.listUsers("x", 0)).toBeNull();
});

test("addUser picks up the group's permissions and sends the Sofia hash", async () => {
  const writes: [number, string, unknown][] = [];
  dvripImpl = (_c, fn) =>
    fn({
      ...readClient,
      command: async (msgId: number, name: string, body: unknown) => {
        if (name === "Groups") return { Ret: 100, Groups: GROUPS };
        writes.push([msgId, name, body]);
        return { Ret: 100 };
      },
    });
  queueCamera();
  expect(await S.addUser("c1", { name: "operador", password: "segredo", memo: "novo" })).toEqual({ ok: true });
  expect(writes).toEqual([
    [
      realDvrip.MSG.ADD_USER,
      "User",
      {
        AuthorityList: ["Monitor", "Playback"],
        Group: "user",
        Memo: "novo",
        Name: "operador",
        Password: realDvrip.sofiaHash("segredo"),
        Reserved: false,
        Sharable: true,
      },
    ],
  ]);

  dvripImpl = (_c, fn) => fn(readClient);
  queueCamera();
  await expect(S.addUser("c1", { name: "x", password: "y", group: "inexistente" })).rejects.toThrow('Grupo "inexistente" não existe');
});

test("modifyUser keeps unset fields, picks up a new group's permissions, and never touches the password", async () => {
  const writes: [number, unknown][] = [];
  dvripImpl = (_c, fn) =>
    fn({
      ...readClient,
      request: async (msgId: number, body: unknown) => {
        writes.push([msgId, body]);
        return { Ret: 100 };
      },
    });
  queueCamera();
  expect(await S.modifyUser("c1", "operador", { memo: "atualizado" })).toEqual({ ok: true });
  expect(writes).toEqual([
    [
      realDvrip.MSG.MODIFY_USER,
      {
        User: { AuthorityList: ["Monitor"], Group: "user", Memo: "atualizado", Name: "operador", Password: "", Reserved: false, Sharable: true },
        UserName: "operador",
      },
    ],
  ]);

  writes.length = 0;
  queueCamera();
  await S.modifyUser("c1", "operador", { group: "admin" });
  expect((writes[0]![1] as any).User.AuthorityList).toEqual(["All"]);

  dvripImpl = (_c, fn) => fn(readClient);
  queueCamera();
  await expect(S.modifyUser("c1", "ninguem", {})).rejects.toThrow('Usuário "ninguem" não existe');
});

test("deleteUser and changePassword send the right Ret-checked requests", async () => {
  const writes: [number, unknown][] = [];
  dvripImpl = (_c, fn) =>
    fn({
      ...readClient,
      request: async (msgId: number, body: unknown) => {
        writes.push([msgId, body]);
        return { Ret: 100 };
      },
    });
  queueCamera();
  expect(await S.deleteUser("c1", "operador")).toEqual({ ok: true });
  expect(writes).toEqual([[realDvrip.MSG.DEL_USER, { Name: "operador" }]]);

  writes.length = 0;
  queueCamera();
  expect(await S.changePassword("c1", "operador", { oldPassword: "antiga", newPassword: "nova" })).toEqual({ ok: true });
  expect(writes).toEqual([
    [
      realDvrip.MSG.MODIFY_PASSWORD,
      {
        EncryptType: "MD5",
        NewPassWord: realDvrip.sofiaHash("nova"),
        PassWord: realDvrip.sofiaHash("antiga"),
        UserName: "operador",
      },
    ],
  ]);
});

test("deleteUser refuses a reserved account, like admin", async () => {
  dvripImpl = (_c, fn) => fn(readClient);
  queueCamera();
  await expect(S.deleteUser("c1", "admin")).rejects.toThrow("é uma conta reservada");
});

test("a bad Ret from the camera is an error, not a silent success", async () => {
  dvripImpl = (_c, fn) =>
    fn({
      ...readClient,
      request: async () => ({ Ret: 214 }),
    });
  queueCamera();
  await expect(S.changePassword("c1", "operador", { oldPassword: "x", newPassword: "y" })).rejects.toThrow("ModifyPassword: Ret 214");
});
