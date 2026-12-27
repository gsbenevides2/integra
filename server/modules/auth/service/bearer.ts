import safeEnvGet from "@server/safeEnvGet";

import type { Identity } from "../../../shared/session";
import { OidcService } from "./oidc";

const RSA = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };
/** An unknown key id refetches the key set at most this often. */
const REFETCH_INTERVAL_MS = 60 * 1000;

let keys = new Map<string, CryptoKey>();
let fetchedAt = 0;

export function resetBearerKeys(): void {
  keys = new Map();
  fetchedAt = 0;
}

async function signingKey(kid: string): Promise<CryptoKey | undefined> {
  if (!keys.has(kid) && Date.now() - fetchedAt > REFETCH_INTERVAL_MS) {
    const jwks = await OidcService.jwks();
    keys = new Map(
      await Promise.all(
        jwks.map(
          async (jwk) =>
            [
              jwk.kid,
              await crypto.subtle.importKey("jwk", jwk, RSA, false, [
                "verify",
              ]),
            ] as const,
        ),
      ),
    );
    fetchedAt = Date.now();
  }
  return keys.get(kid);
}

function decode(part: string): Record<string, unknown> {
  return JSON.parse(Buffer.from(part, "base64url").toString()) as Record<
    string,
    unknown
  >;
}

export function bearerToken(headers: Headers): string | null {
  return /^Bearer\s+(\S+)$/i.exec(headers.get("authorization") ?? "")?.[1] ?? null;
}

/**
 * Who a machine is, from an Authentik access token (client credentials grant).
 * The signature is checked against the provider's keys, and the token must have
 * been issued by and for this app. Returns null for anything else.
 */
export async function bearerIdentity(token: string): Promise<Identity | null> {
  try {
    const [header = "", payload = "", signature = ""] = token.split(".");
    const { alg, kid } = decode(header);
    if (alg !== "RS256" || typeof kid !== "string") return null;
    const key = await signingKey(kid);
    if (
      !key ||
      !(await crypto.subtle.verify(
        RSA,
        key,
        Buffer.from(signature, "base64url"),
        Buffer.from(`${header}.${payload}`),
      ))
    )
      return null;

    const claims = decode(payload);
    const { issuer } = await OidcService.discover();
    const clientId = safeEnvGet("OIDC_CLIENT_ID");
    const { sub, preferred_username, name, scope, azp } = claims;
    if (
      claims.iss !== issuer ||
      ![claims.aud].flat().includes(clientId) ||
      azp !== clientId ||
      // only access tokens carry a scope: an ID token is not a credential
      typeof scope !== "string" ||
      !(Number(claims.exp) * 1000 > Date.now()) ||
      typeof sub !== "string" ||
      !sub ||
      typeof preferred_username !== "string" ||
      !preferred_username
    )
      return null;
    return {
      uid: sub,
      username: preferred_username,
      name: typeof name === "string" && name ? name : undefined,
    };
  } catch {
    return null;
  }
}
