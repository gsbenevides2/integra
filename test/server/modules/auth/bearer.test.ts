import { bearerIdentity, bearerToken, resetBearerKeys } from "@server/modules/auth/service/bearer";
import { OidcService } from "@server/modules/auth/service/oidc";

import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { afterAll, beforeAll, beforeEach, expect, spyOn, test } from "bun:test";

// Server code: it needs Bun's own crypto and Request.
if (GlobalRegistrator.isRegistered) await GlobalRegistrator.unregister();

const ISSUER = "https://sso.example/application/o/integra/";
const saved = { i: process.env.OIDC_ISSUER, c: process.env.OIDC_CLIENT_ID };
let pair: CryptoKeyPair;
let jwk: JsonWebKey;
let jwksSpy: ReturnType<typeof spyOn>;
let discoverSpy: ReturnType<typeof spyOn>;

beforeAll(async () => {
  process.env.OIDC_ISSUER = ISSUER;
  process.env.OIDC_CLIENT_ID = "client";
  pair = (await crypto.subtle.generateKey(
    { name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" },
    true,
    ["sign", "verify"],
  )) as CryptoKeyPair;
  jwk = await crypto.subtle.exportKey("jwk", pair.publicKey);
  discoverSpy = spyOn(OidcService, "discover").mockResolvedValue({ issuer: ISSUER } as never);
  jwksSpy = spyOn(OidcService, "jwks");
});
beforeEach(() => {
  resetBearerKeys();
  jwksSpy.mockReset();
  jwksSpy.mockResolvedValue([{ ...jwk, kid: "k1" }] as never);
});
afterAll(() => {
  jwksSpy.mockRestore();
  discoverSpy.mockRestore();
  for (const [key, value] of [["OIDC_ISSUER", saved.i], ["OIDC_CLIENT_ID", saved.c]] as const) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

const part = (value: unknown) => Buffer.from(JSON.stringify(value)).toString("base64url");
const claims = {
  iss: ISSUER,
  aud: "client",
  azp: "client",
  scope: "openid profile",
  sub: "uid-bot",
  preferred_username: "bot",
  name: "Bot",
};
async function sign(extra: Record<string, unknown> = {}, header: Record<string, unknown> = {}) {
  const body = `${part({ alg: "RS256", kid: "k1", ...header })}.${part({ exp: Date.now() / 1000 + 60, ...claims, ...extra })}`;
  const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", pair.privateKey, Buffer.from(body));
  return `${body}.${Buffer.from(signature).toString("base64url")}`;
}

test("reads the bearer token out of the header", () => {
  expect(bearerToken(new Headers({ authorization: "Bearer abc" }))).toBe("abc");
  expect(bearerToken(new Headers({ authorization: "Basic abc" }))).toBeNull();
  expect(bearerToken(new Headers())).toBeNull();
});

test("a signed access token identifies the machine, keys cached", async () => {
  expect(await bearerIdentity(await sign())).toEqual({ uid: "uid-bot", username: "bot", name: "Bot" });
  expect(await bearerIdentity(await sign({ name: undefined, aud: ["client"] }))).toEqual({
    uid: "uid-bot",
    username: "bot",
    name: undefined,
  });
  expect(jwksSpy).toHaveBeenCalledTimes(1);
});

test.each([
  ["issuer", { iss: "https://other/" }],
  ["audience", { aud: "x" }],
  ["authorized party", { azp: "x" }],
  ["scope (an ID token)", { scope: undefined }],
  ["expiry", { exp: 1 }],
  ["subject", { sub: "" }],
  ["username", { preferred_username: undefined }],
])("refuses a token with a bad %s", async (_, bad) => {
  expect(await bearerIdentity(await sign(bad))).toBeNull();
});

test("refuses forged, unsigned, unknown-key and malformed tokens", async () => {
  const good = await sign();
  expect(await bearerIdentity(`${good.slice(0, -6)}AAAAAA`)).toBeNull();
  expect(await bearerIdentity(await sign({}, { alg: "none" }))).toBeNull();
  expect(await bearerIdentity(await sign({}, { kid: undefined }))).toBeNull();
  expect(await bearerIdentity(await sign({}, { kid: "k2" }))).toBeNull();
  expect(await bearerIdentity("garbage")).toBeNull();
  // the unknown key did not refetch right after a fetch
  expect(jwksSpy).toHaveBeenCalledTimes(1);
});

test("an unavailable provider refuses instead of failing", async () => {
  jwksSpy.mockRejectedValue(new Error("down"));
  expect(await bearerIdentity(await sign())).toBeNull();
});
