import {
  createSession,
  destroySession,
  isSameOrigin,
  serializeCookie,
  SESSION_COOKIE,
  sessionIdentity,
} from "@server/shared/session";

import { afterAll, beforeEach, expect, test } from "bun:test";

import { fakeRedis, withHeaders } from "../../helpers/session";

const redis = fakeRedis();
const saved = process.env.APP_URL;
beforeEach(() => redis.store.clear());
afterAll(() => {
  redis.restore();
  if (saved === undefined) delete process.env.APP_URL;
  else process.env.APP_URL = saved;
});

const request = (headers: Record<string, string>, method = "POST") =>
  withHeaders(new Request("http://localhost/x", { method }), headers);

test("a session round-trips and can be destroyed", async () => {
  const identity = { uid: "u", username: "alice", name: "Alice" };
  const token = await createSession(identity);
  const { headers } = request({ cookie: `${SESSION_COOKIE}=${token}` });
  expect(await sessionIdentity(headers)).toEqual(identity);
  expect([...redis.store.keys()][0]).not.toContain(token);

  await destroySession(headers);
  expect(await sessionIdentity(headers)).toBeNull();
});

test("no cookie means no session", async () => {
  const { headers } = request({});
  expect(await sessionIdentity(headers)).toBeNull();
  await destroySession(headers);
});

test("cookies are HttpOnly and Secure only on https", () => {
  process.env.APP_URL = "https://integra.example";
  expect(serializeCookie("a", "b", 10)).toContain("Secure");
  expect(serializeCookie("a", "b", 10)).toContain("HttpOnly");
  process.env.APP_URL = "http://localhost:3000";
  expect(serializeCookie("a", "b", 10)).not.toContain("Secure");
  delete process.env.APP_URL;
  expect(serializeCookie("a", "b", 10)).not.toContain("Secure");
});

test("writes are only accepted from the app's own origin", () => {
  process.env.APP_URL = "http://localhost:3000";
  expect(isSameOrigin(request({ origin: "http://localhost:3000" }))).toBe(true);
  expect(isSameOrigin(request({ origin: "http://other:3000" }))).toBe(false);
  expect(isSameOrigin(request({ origin: "http://other:3000" }, "GET"))).toBe(true);
  expect(isSameOrigin(request({}))).toBe(true);
});
