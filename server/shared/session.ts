import { sessionStore, type StoredSession } from "./sessionStore";

export const SESSION_COOKIE = "integra_session";
/** Kept only as the logout hint for the SSO provider. */
export const ID_TOKEN_COOKIE = "integra_id_token";
export const SESSION_TTL_SECONDS = 7 * 24 * 60 * 60;
/**
 * "Stay signed in": the session itself never expires. Browsers cap cookies at
 * 400 days, so the cookie is renewed every time the app is opened.
 */
export const PERSISTENT_COOKIE_SECONDS = 400 * 24 * 60 * 60;
/** `lastSeenAt` is only written this often, not on every request. */
const TOUCH_INTERVAL_MS = 5 * 60 * 1000;

/** The identity carried by a session or a machine token. */
export interface Identity {
  uid: string;
  username: string;
  name?: string;
}

/** Only the hash is stored: a database leak does not yield a cookie. */
function hashToken(token: string): string {
  return new Bun.CryptoHasher("sha256").update(token).digest("hex");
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

export function cookieSeconds(persistent: boolean): number {
  return persistent ? PERSISTENT_COOKIE_SECONDS : SESSION_TTL_SECONDS;
}

export async function createSession(input: {
  userId: string;
  name?: string;
  persistent: boolean;
  headers: Headers;
}): Promise<string> {
  const token = randomToken();
  const { headers, persistent } = input;
  await sessionStore.insert({
    userId: input.userId,
    name: input.name,
    persistent,
    tokenHash: hashToken(token),
    // set by Traefik (get-real-ip); informative only, never used to authorize
    ip:
      headers.get("x-real-ip") ??
      headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      null,
    userAgent: headers.get("user-agent")?.slice(0, 500) ?? null,
    expiresAt: persistent
      ? null
      : new Date(Date.now() + SESSION_TTL_SECONDS * 1000),
  });
  return token;
}

export function isActive(
  session: { endedAt: Date | null; expiresAt: Date | null },
  now = Date.now(),
): boolean {
  if (session.endedAt) return false;
  return !session.expiresAt || session.expiresAt.getTime() > now;
}

/** The live session behind the request's cookie. */
export async function currentSession(
  headers: Headers,
): Promise<StoredSession | null> {
  const token = readCookie(headers, SESSION_COOKIE);
  if (!token) return null;
  const session = await sessionStore.find(hashToken(token));
  return session && isActive(session) ? session : null;
}

export async function sessionIdentity(
  headers: Headers,
): Promise<Identity | null> {
  const session = await currentSession(headers);
  if (!session) return null;
  if (Date.now() - session.lastSeenAt.getTime() > TOUCH_INTERVAL_MS)
    await sessionStore.touch(session.id);
  const { uid, username, name } = session;
  return { uid, username, name: name ?? undefined };
}

/** Fresh cookies for a "stay signed in" session, so the browser keeps them. */
export async function renewedCookies(headers: Headers): Promise<string[]> {
  const session = await currentSession(headers);
  if (!session?.persistent) return [];
  return [SESSION_COOKIE, ID_TOKEN_COOKIE].flatMap((name) => {
    const value = readCookie(headers, name);
    return value
      ? [serializeCookie(name, value, PERSISTENT_COOKIE_SECONDS)]
      : [];
  });
}

export async function destroySession(headers: Headers): Promise<void> {
  const session = await currentSession(headers);
  if (session) await sessionStore.end(session.id, session.userId, "logout");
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
