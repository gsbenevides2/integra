import { afterAll, beforeEach, expect, spyOn, test } from "bun:test";

import { installTestAuthz, TEST_USER } from "../../../helpers/auth";
import { fakeSessions } from "../../../helpers/session";
import { createTuyaDb } from "../../../helpers/tuya-db";

const { fakeDbResults, installFakeDb, resetFakeDb } = createTuyaDb();
const restoreDb = await installFakeDb();
const restoreAuthz = await installTestAuthz();
const { authentikAdmin, AuthentikError } = await import("@server/modules/sso-users/authentik");
const { ssoUsersRoutes } = await import("@server/modules/sso-users");
const sessions = fakeSessions();

const saved = { u: process.env.AUTHENTIK_URL, t: process.env.AUTHENTIK_API_TOKEN };
const spies = {
  list: spyOn(authentikAdmin, "listUsers"),
  get: spyOn(authentikAdmin, "getUser"),
  create: spyOn(authentikAdmin, "createUser"),
  password: spyOn(authentikAdmin, "setPassword"),
  membership: spyOn(authentikAdmin, "setMembership"),
};
beforeEach(() => {
  process.env.AUTHENTIK_URL = "https://sso.example";
  process.env.AUTHENTIK_API_TOKEN = "tok";
  resetFakeDb();
  sessions.rows.clear();
  for (const spy of Object.values(spies)) spy.mockReset();
  spies.create.mockResolvedValue(7);
  spies.password.mockResolvedValue();
  spies.membership.mockResolvedValue();
});
afterAll(() => {
  for (const spy of Object.values(spies)) spy.mockRestore();
  sessions.restore();
  restoreAuthz();
  restoreDb();
  for (const [key, value] of [["AUTHENTIK_URL", saved.u], ["AUTHENTIK_API_TOKEN", saved.t]] as const) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

const user = (groups: string[], extra: Record<string, unknown> = {}) => ({
  pk: 7,
  uid: "uid-bob",
  username: "bob",
  name: "Bob",
  email: "",
  is_active: true,
  last_login: null,
  groups_obj: groups.map((name) => ({ name })),
  ...extra,
});
const call = (path: string, method = "GET", body?: unknown) =>
  ssoUsersRoutes.handle(
    new Request(`http://localhost/api/sso-users${path}`, {
      method,
      headers: body ? { "content-type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    }),
  );
const account = { username: "bob", name: "Bob", email: "", allowed: true };

test("says when the Authentik API is not configured", async () => {
  delete process.env.AUTHENTIK_API_TOKEN;
  expect((await call("/list")).status).toBe(503);
  expect(spies.list).not.toHaveBeenCalled();
});

test("lists people with their access", async () => {
  spies.list.mockResolvedValue([
    user(["cf-integra"]),
    user(["authentik Admins"]),
    user([], { groups_obj: null }),
    user(["cf-integra"], { is_active: false }),
  ] as never);
  const list = await (await call("/list")).json();
  expect(list.map((u: { allowed: boolean }) => u.allowed)).toEqual([true, true, false, false]);
  expect(list[1].admin).toBe(true);
});

test("creates an account with a one-time password and grants access", async () => {
  const res = await call("/create", "POST", account);
  const body = await res.json();
  expect(body.id).toBe(7);
  expect(body.password).toHaveLength(16);
  expect(spies.password).toHaveBeenCalledWith(7, body.password);
  expect(spies.membership).toHaveBeenCalledWith("cf-integra", 7, true);

  spies.membership.mockClear();
  await call("/create", "POST", { ...account, allowed: false });
  expect(spies.membership).not.toHaveBeenCalled();
});

test("reports a taken username, a half-made account and other failures", async () => {
  spies.create.mockRejectedValueOnce(new AuthentikError(400, '{"username":["taken"]}'));
  expect((await call("/create", "POST", account)).status).toBe(409);
  spies.password.mockRejectedValueOnce(new Error("down"));
  expect((await call("/create", "POST", account)).status).toBe(502);
  spies.create.mockRejectedValueOnce(new AuthentikError(500, "boom"));
  expect((await call("/create", "POST", account)).status).toBe(500);
  expect((await call("/create", "POST", { ...account, username: "a b" })).status).toBe(422);
});

test("removing access also ends the Integra sessions", async () => {
  spies.get.mockResolvedValue(user(["cf-integra"]) as never);
  await sessions.restore();
  const fresh = fakeSessions();
  const { createSession } = await import("@server/shared/session");
  await createSession({ userId: "u-bob", persistent: true, headers: new Headers() });
  fakeDbResults.push([{ id: "u-bob" }]);
  expect((await call("/7/access", "PUT", { allowed: false })).status).toBe(200);
  expect(spies.membership).toHaveBeenCalledWith("cf-integra", 7, false);
  expect([...fresh.rows.values()][0]!.endReason).toBe("revoked");

  // never signed in to Integra: nothing to end
  fakeDbResults.push([]);
  expect((await call("/7/access", "PUT", { allowed: false })).status).toBe(200);
  expect((await call("/7/access", "PUT", { allowed: true })).status).toBe(200);
  fresh.restore();
});

test("refuses unknown users, admins and removing your own access", async () => {
  spies.get.mockResolvedValueOnce(null);
  expect((await call("/1/access", "PUT", { allowed: true })).status).toBe(404);
  spies.get.mockResolvedValueOnce(user(["authentik Admins"]) as never);
  expect((await call("/7/access", "PUT", { allowed: false })).status).toBe(409);
  spies.get.mockResolvedValueOnce(user(["cf-integra"], { uid: TEST_USER.uid }) as never);
  expect((await call("/7/access", "PUT", { allowed: false })).status).toBe(409);
  expect(spies.membership).not.toHaveBeenCalled();
});
