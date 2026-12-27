import { afterAll, beforeEach, expect, test } from "bun:test";

import { createTuyaDb } from "../../helpers/tuya-db";

const { fakeDbResults, fakeDbCalls, installFakeDb, resetFakeDb } = createTuyaDb();
const restoreDb = await installFakeDb();
const { sessionStore } = await import("@server/shared/sessionStore");
afterAll(() => restoreDb());
beforeEach(() => resetFakeDb());

test("find joins the owner into the session row", async () => {
  fakeDbResults.push([{ session: { id: "s1" }, uid: "u", username: "alice" }]);
  expect(await sessionStore.find("h")).toMatchObject({ id: "s1", uid: "u", username: "alice" });
  fakeDbResults.push([]);
  expect(await sessionStore.find("h")).toBeNull();
});

test("insert, touch, end and list reach the database", async () => {
  await sessionStore.insert({ userId: "u1", tokenHash: "h" });
  await sessionStore.touch("s1");
  fakeDbResults.push([{ id: "s1" }]);
  expect(await sessionStore.end("s1", "u1", "revoked")).toBe(true);
  fakeDbResults.push([]);
  expect(await sessionStore.end("s1", "u1", "revoked")).toBe(false);
  fakeDbResults.push([{ id: "s1" }]);
  expect(await sessionStore.list("u1")).toHaveLength(1);
  expect(fakeDbCalls.map((c) => c.method)).toContain("insert");
});
