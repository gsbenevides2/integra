import { OidcService } from "@server/modules/auth/service/oidc";

import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { afterAll, beforeAll, beforeEach, expect, spyOn, test } from "bun:test";

import { fakeSessions } from "../../../helpers/session";
import { createTuyaDb } from "../../../helpers/tuya-db";

const { fakeDbResults, installFakeDb, resetFakeDb } = createTuyaDb();
const restoreDb = await installFakeDb();
const { authRoutes } = await import("@server/modules/auth");
const { SESSION_COOKIE } = await import("@server/shared/session");

// Server code: it needs Bun's Request/Response, which keep the cookie headers.
if (GlobalRegistrator.isRegistered) await GlobalRegistrator.unregister();

const ISSUER = "https://sso.example/application/o/integra/";
const env = {
  APP_URL: "http://localhost:3000",
  OIDC_ISSUER: ISSUER,
  OIDC_CLIENT_ID: "client",
  OIDC_CLIENT_SECRET: "secret",
};
const saved = Object.fromEntries(Object.keys(env).map((k) => [k, process.env[k]]));
const discovery = {
  issuer: ISSUER,
  authorization_endpoint: "https://sso.example/authorize/",
  token_endpoint: "https://sso.example/token/",
  end_session_endpoint: `${ISSUER}end-session/`,
};

let claims: Record<string, unknown> = {};
let sessions: ReturnType<typeof fakeSessions>;
const fetchSpy = spyOn(globalThis, "fetch").mockImplementation((async (
  url: string,
) => {
  if (url.endsWith("openid-configuration")) return Response.json(discovery);
  const payload = Buffer.from(JSON.stringify(claims)).toString("base64url");
  return Response.json({ id_token: `h.${payload}.s` });
}) as never);

beforeAll(() => {
  Object.assign(process.env, env);
  sessions = fakeSessions();
});
beforeEach(() => {
  OidcService.reset();
  sessions.rows.clear();
  resetFakeDb();
});
afterAll(() => {
  fetchSpy.mockRestore();
  sessions.restore();
  restoreDb();
  for (const [k, v] of Object.entries(saved)) {
    if (v === undefined) delete process.env[k];
    else process.env[k] = v;
  }
});

const call = (path: string, init?: RequestInit) =>
  authRoutes.handle(new Request(`http://localhost:3000${path}`, init));

async function startLogin(query = "") {
  const res = await call(`/auth/login${query}`);
  const location = new URL(res.headers.get("location")!);
  const cookie = res.headers.getSetCookie()[0]!.split(";")[0]!;
  claims = {
    iss: ISSUER,
    aud: "client",
    exp: Date.now() / 1000 + 60,
    nonce: location.searchParams.get("nonce"),
    sub: "uid-1",
    preferred_username: "alice",
    name: "Alice",
  };
  return { res, location, cookie, state: location.searchParams.get("state")! };
}

const callback = (state: string, cookie: string) => {
  // the user row the callback looks up
  fakeDbResults.push([{ id: "u1", username: "alice" }]);
  return call(`/auth/callback?code=abc&state=${state}`, { headers: { cookie } });
};
const active = () => [...sessions.rows.values()].filter((row) => !row.endedAt);

test("login redirects to the provider with PKCE", async () => {
  const { res, location } = await startLogin();
  expect(res.status).toBe(303);
  expect(location.origin + location.pathname).toBe(
    discovery.authorization_endpoint,
  );
  expect(location.searchParams.get("redirect_uri")).toBe(
    "http://localhost:3000/auth/callback",
  );
  expect(location.searchParams.get("code_challenge_method")).toBe("S256");
});

test("callback opens a session and logout closes it", async () => {
  const { state, cookie } = await startLogin();
  const res = await callback(state, cookie);
  expect(res.headers.get("location")).toBe("/");
  const session = res.headers
    .getSetCookie()
    .find((c) => c.startsWith(SESSION_COOKIE))!
    .split(";")[0]!;
  expect(active()).toMatchObject([
    { userId: "u1", name: "Alice", persistent: false },
  ]);

  const foreign = await call("/auth/logout", {
    method: "POST",
    headers: { cookie: session, origin: "http://evil.example" },
  });
  expect(foreign.status).toBe(403);
  expect(active()).toHaveLength(1);

  const out = await call("/auth/logout", {
    method: "POST",
    headers: { cookie: session },
  });
  const target = new URL(out.headers.get("location")!);
  expect(target.origin + target.pathname).toBe(discovery.end_session_endpoint);
  expect(target.searchParams.has("id_token_hint")).toBe(false);
  expect(active()).toHaveLength(0);
});

test("remember keeps the session open without expiry", async () => {
  const { state, cookie } = await startLogin("?remember=1");
  const res = await callback(state, cookie);
  expect(active()).toMatchObject([{ persistent: true, expiresAt: null }]);
  expect(res.headers.getSetCookie().join()).toContain("Max-Age=34560000");
});

test("logout sends the ID token as hint and asks to come back", async () => {
  const { state, cookie } = await startLogin();
  const cookies = (await callback(state, cookie)).headers
    .getSetCookie()
    .map((c) => c.split(";")[0]!)
    .join("; ");

  const out = await call("/auth/logout", {
    method: "POST",
    headers: { cookie: cookies },
  });
  const query = new URL(out.headers.get("location")!).searchParams;
  expect(query.get("id_token_hint")).toStartWith("h.");
  expect(query.get("post_logout_redirect_uri")).toBe("http://localhost:3000/");
});

test("logout still signs out locally when the provider is down", async () => {
  fetchSpy.mockResolvedValueOnce(new Response("no", { status: 500 }) as never);
  const out = await call("/auth/logout", { method: "POST" });
  expect(out.headers.get("location")).toBe("/");
  expect(out.headers.getSetCookie()).toHaveLength(2);
});

test.each([
  ["issuer", { iss: "https://other/" }],
  ["audience", { aud: ["someone"] }],
  ["nonce", { nonce: "x" }],
  ["expiry", { exp: 1 }],
  ["subject", { sub: "" }],
  ["username", { preferred_username: undefined }],
])("a bad %s in the ID token opens no session", async (_, bad) => {
  const { state, cookie } = await startLogin();
  Object.assign(claims, bad);
  const res = await callback(state, cookie);
  expect(res.headers.get("location")).toBe("/?erro=sso");
  expect(active()).toHaveLength(0);
});

test("callback rejects a missing flow and a wrong state", async () => {
  const { cookie } = await startLogin();
  for (const res of [
    await callback("other", cookie),
    await call("/auth/callback?code=abc&state=x"),
  ])
    expect(res.headers.get("location")).toBe("/?erro=sso");
  expect(active()).toHaveLength(0);
});

test("the signing keys come from the provider", async () => {
  const { OidcService } = await import("@server/modules/auth/service/oidc");
  fetchSpy.mockResolvedValueOnce(Response.json({ ...discovery, jwks_uri: "https://sso.example/jwks/" }) as never);
  fetchSpy.mockResolvedValueOnce(Response.json({ keys: [{ kid: "k1" }] }) as never);
  expect(await OidcService.jwks()).toEqual([{ kid: "k1" }] as never);
  OidcService.reset();
  fetchSpy.mockResolvedValueOnce(Response.json({ ...discovery, jwks_uri: "https://sso.example/jwks/" }) as never);
  fetchSpy.mockResolvedValueOnce(Response.json({}) as never);
  expect(await OidcService.jwks()).toEqual([]);
});

test("a failed discovery is retried on the next login", async () => {
  fetchSpy.mockResolvedValueOnce(new Response("no", { status: 500 }) as never);
  expect((await call("/auth/login")).status).toBe(500);
  expect((await call("/auth/login")).status).toBe(303);
});
