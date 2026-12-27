import {
  cookieSeconds,
  createSession,
  destroySession,
  ID_TOKEN_COOKIE,
  isActive,
  isSameOrigin,
  PERSISTENT_COOKIE_SECONDS,
  renewedCookies,
  serializeCookie,
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
  sessionIdentity,
} from "@server/shared/session";
import { sessionStore } from "@server/shared/sessionStore";

import { afterAll, beforeEach, expect, test } from "bun:test";

import { fakeSessions, withHeaders } from "../../helpers/session";

const sessions = fakeSessions();
const saved = process.env.APP_URL;
beforeEach(() => sessions.rows.clear());
afterAll(() => {
  sessions.restore();
  if (saved === undefined) delete process.env.APP_URL;
  else process.env.APP_URL = saved;
});

const request = (headers: Record<string, string>, method = "POST") =>
  withHeaders(new Request("http://localhost/x", { method }), headers);
const open = async (persistent: boolean, headers: Record<string, string> = {}) => {
  const token = await createSession({
    userId: "u1",
    name: "Alice",
    persistent,
    headers: request(headers).headers,
  });
  return request({ cookie: `${SESSION_COOKIE}=${token}; ${ID_TOKEN_COOKIE}=idt` }).headers;
};
const only = () => [...sessions.rows.values()][0]!;

test("a session round-trips, records the device and ends on logout", async () => {
  const headers = await open(false, { "x-real-ip": "10.0.0.1", "user-agent": "ua" });
  expect(await sessionIdentity(headers)).toEqual({ uid: "uid-1", username: "alice", name: "Alice" });
  expect(only()).toMatchObject({ ip: "10.0.0.1", userAgent: "ua", persistent: false });
  expect(only().expiresAt).toBeInstanceOf(Date);
  expect(headers.get("cookie")).not.toContain(only().tokenHash);

  await destroySession(headers);
  expect(await sessionIdentity(headers)).toBeNull();
  expect(only().endReason).toBe("logout");
});

test("a stay-signed-in session never expires and renews its cookies", async () => {
  const headers = await open(true, { "x-forwarded-for": "1.2.3.4, 10.0.0.1" });
  expect(only()).toMatchObject({ expiresAt: null, ip: "1.2.3.4" });
  const cookies = await renewedCookies(headers);
  expect(cookies).toHaveLength(2);
  expect(cookies[0]).toContain(`Max-Age=${PERSISTENT_COOKIE_SECONDS}`);
  expect(await renewedCookies(await open(false))).toEqual([]);
  expect(cookieSeconds(true)).toBe(PERSISTENT_COOKIE_SECONDS);
  expect(cookieSeconds(false)).toBe(SESSION_TTL_SECONDS);
});

test("renewal skips a cookie the browser no longer has", async () => {
  const headers = await open(true);
  const session = headers.get("cookie")!.split(";")[0]!;
  expect(await renewedCookies(request({ cookie: session }).headers)).toHaveLength(1);
});

test("expired and ended sessions are refused", async () => {
  const headers = await open(false);
  only().expiresAt = new Date(Date.now() - 1);
  expect(await sessionIdentity(headers)).toBeNull();
  expect(isActive({ endedAt: new Date(), expiresAt: null })).toBe(false);
});

test("last access is only written when it is stale", async () => {
  const headers = await open(false);
  await sessionIdentity(headers);
  expect(sessionStore.touch).not.toHaveBeenCalled();
  only().lastSeenAt = new Date(0);
  only().name = null;
  expect(await sessionIdentity(headers)).toEqual({ uid: "uid-1", username: "alice", name: undefined });
  expect(sessionStore.touch).toHaveBeenCalledTimes(1);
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
