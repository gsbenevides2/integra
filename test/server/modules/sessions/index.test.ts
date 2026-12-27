import { afterAll, beforeEach, expect, test } from "bun:test";

import { installTestAuthz, TEST_USER } from "../../../helpers/auth";
import { fakeSessions, withHeaders } from "../../../helpers/session";
import { createTuyaDb } from "../../../helpers/tuya-db";

const { fakeDbResults, installFakeDb, resetFakeDb } = createTuyaDb();
const restoreDb = await installFakeDb();
const restoreAuthz = await installTestAuthz();
const { sessionsRoutes } = await import("@server/modules/sessions");
const { createSession, SESSION_COOKIE } = await import("@server/shared/session");
const sessions = fakeSessions();
afterAll(() => {
  restoreDb();
  restoreAuthz();
  sessions.restore();
});
beforeEach(() => {
  resetFakeDb();
  sessions.rows.clear();
});

const open = (userId: string, persistent = false) =>
  createSession({ userId, persistent, headers: new Headers() });
const call = (path: string, method = "GET", token = "") =>
  sessionsRoutes.handle(
    withHeaders(new Request(`http://localhost/api/sessions${path}`, { method }), {
      cookie: `${SESSION_COOKIE}=${token}`,
    }),
  );
const row = (n: number) => [...sessions.rows.values()][n]!;

test("lists the caller's history with a status per session", async () => {
  const token = await open(TEST_USER.id, true);
  await open(TEST_USER.id);
  await open(TEST_USER.id);
  await open("other");
  Object.assign(row(1), { endedAt: new Date(), endReason: "logout" });
  row(2).expiresAt = new Date(0);

  const list = await (await call("/mine", "GET", token)).json();
  expect(list.map((s: { status: string }) => s.status)).toEqual(["active", "logout", "expired"]);
  expect(list[0]).toMatchObject({ current: true, persistent: true, expiresAt: null });
  expect(list[1].current).toBe(false);
});

test("ends only the caller's own session on /mine", async () => {
  await open(TEST_USER.id);
  await open("other");
  expect((await call(`/mine/${row(0).id}`, "DELETE")).status).toBe(200);
  expect(row(0).endReason).toBe("revoked");
  expect((await call(`/mine/${row(1).id}`, "DELETE")).status).toBe(404);
  expect(row(1).endedAt).toBeNull();
});

test("inspects and ends another user's sessions", async () => {
  await open("other");
  fakeDbResults.push([{ id: "other", username: "bob", uid: "u2" }]);
  expect(await (await call("/users")).json()).toEqual([{ id: "other", username: "bob" }]);

  fakeDbResults.push([{ id: "other" }]);
  expect(await (await call("/users/other")).json()).toHaveLength(1);
  fakeDbResults.push([]);
  expect((await call("/users/nobody")).status).toBe(404);

  expect((await call(`/users/other/${row(0).id}`, "DELETE")).status).toBe(200);
  expect((await call(`/users/other/${row(0).id}`, "DELETE")).status).toBe(404);
});
