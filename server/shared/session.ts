import { redisDel, redisGet, redisSet } from "./cache";

export const SESSION_COOKIE = "integra_session";
export const SESSION_TTL_SECONDS = 7 * 24 * 60 * 60;

/** The identity carried by a session. */
export interface Identity {
  uid: string;
  username: string;
  name?: string;
}

/** Only the hash is stored: a Redis (or trace) leak does not yield a cookie. */
function sessionKey(token: string): string {
  return `integra:session:${new Bun.CryptoHasher("sha256").update(token).digest("hex")}`;
}

export function randomToken(): string {
  return Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString(
    "base64url",
  );
}

export function readCookie(headers: Headers, name: string): string | null {
  return new Bun.CookieMap(headers.get("cookie") ?? "").get(name);
}

/** A `Set-Cookie` value; `maxAge` 0 removes the cookie. */
export function serializeCookie(
  name: string,
  value: string,
  maxAge: number,
): string {
  return new Bun.Cookie(name, value, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.APP_URL?.startsWith("https:") ?? false,
    maxAge,
  }).serialize();
}

export async function createSession(identity: Identity): Promise<string> {
  const token = randomToken();
  await redisSet(
    sessionKey(token),
    JSON.stringify(identity),
    SESSION_TTL_SECONDS,
  );
  return token;
}

export async function sessionIdentity(
  headers: Headers,
): Promise<Identity | null> {
  const token = readCookie(headers, SESSION_COOKIE);
  if (!token) return null;
  const stored = await redisGet(sessionKey(token));
  return stored ? (JSON.parse(stored) as Identity) : null;
}

export async function destroySession(headers: Headers): Promise<void> {
  const token = readCookie(headers, SESSION_COOKIE);
  if (token) await redisDel(sessionKey(token));
}

/**
 * CSRF check for state-changing requests. `SameSite=Lax` still lets sibling
 * subdomains send the cookie, so a browser-sent `Origin` must be the app's own.
 */
export function isSameOrigin(request: Request): boolean {
  if (request.method === "GET" || request.method === "HEAD") return true;
  const origin = request.headers.get("origin");
  const appUrl = process.env.APP_URL;
  if (!origin || !appUrl) return true;
  return origin === new URL(appUrl).origin;
}
