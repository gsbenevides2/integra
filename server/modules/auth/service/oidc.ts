import safeEnvGet from "@server/safeEnvGet";

import { SpanKind, trace } from "@opentelemetry/api";

import { withSpan } from "../../../instrumentation/withSpan";
import type { Identity } from "../../../shared/session";

const tracer = trace.getTracer("oidc");
const MAX_IDENTITY_LENGTH = 255;

interface Discovery {
  issuer: string;
  authorization_endpoint: string;
  token_endpoint: string;
  end_session_endpoint: string;
  jwks_uri: string;
}

export interface LoginFlow {
  state: string;
  nonce: string;
  verifier: string;
}

/**
 * These calls skip the fetch instrumentation, which would record the client
 * secret and the tokens in the trace.
 */
async function call(
  name: string,
  url: string,
  init: RequestInit = {},
): Promise<unknown> {
  return withSpan(
    tracer,
    name,
    { kind: SpanKind.CLIENT, attributes: { "url.full": url } },
    async () => {
      const response = await fetch(url, {
        ...init,
        skipInstrumentation: true,
      } as RequestInit);
      if (!response.ok)
        throw new Error(`${name} failed with HTTP ${response.status}`);
      return response.json();
    },
  );
}

function redirectUri(): string {
  return new URL("/auth/callback", safeEnvGet("APP_URL")).href;
}

export abstract class OidcService {
  private static discovery: Promise<Discovery> | undefined;

  static discover(): Promise<Discovery> {
    const issuer = safeEnvGet("OIDC_ISSUER").replace(/\/?$/, "/");
    this.discovery ??= (
      call(
        "oidc.discovery",
        `${issuer}.well-known/openid-configuration`,
      ) as Promise<Discovery>
    ).catch((error: unknown) => {
      this.discovery = undefined;
      throw error;
    });
    return this.discovery;
  }

  /** The provider's public signing keys. */
  static async jwks(): Promise<(JsonWebKey & { kid: string })[]> {
    const { jwks_uri } = await this.discover();
    const body = (await call("oidc.jwks", jwks_uri)) as {
      keys?: (JsonWebKey & { kid: string })[];
    };
    return body.keys ?? [];
  }

  static reset(): void {
    this.discovery = undefined;
  }

  static async authorizationUrl(flow: LoginFlow): Promise<string> {
    const url = new URL((await this.discover()).authorization_endpoint);
    url.search = new URLSearchParams({
      response_type: "code",
      client_id: safeEnvGet("OIDC_CLIENT_ID"),
      redirect_uri: redirectUri(),
      scope: "openid profile",
      state: flow.state,
      nonce: flow.nonce,
      code_challenge: new Bun.CryptoHasher("sha256")
        .update(flow.verifier)
        .digest("base64url"),
      code_challenge_method: "S256",
    }).toString();
    return url.href;
  }

  /** Swaps the code for an ID token and returns who signed in. */
  static async exchange(
    code: string,
    flow: LoginFlow,
  ): Promise<{ identity: Identity; idToken: string }> {
    const { issuer, token_endpoint } = await this.discover();
    const clientId = safeEnvGet("OIDC_CLIENT_ID");
    const tokens = (await call("oidc.token", token_endpoint, {
      method: "POST",
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri(),
        client_id: clientId,
        client_secret: safeEnvGet("OIDC_CLIENT_SECRET"),
        code_verifier: flow.verifier,
      }),
    })) as { id_token?: string };

    const idToken = tokens.id_token ?? "";
    // The token comes straight from the token endpoint over TLS, so the claims
    // are validated without checking the signature (OIDC Core 3.1.3.7).
    const claims = JSON.parse(
      Buffer.from(
        idToken.split(".")[1] ?? "",
        "base64url",
      ).toString(),
    ) as Record<string, unknown>;
    const audience = [claims.aud].flat();
    if (
      claims.iss !== issuer ||
      !audience.includes(clientId) ||
      claims.nonce !== flow.nonce ||
      !(Number(claims.exp) * 1000 > Date.now())
    )
      throw new Error("Invalid ID token");

    const text = (value: unknown) =>
      typeof value === "string" ? value.trim() : "";
    const uid = text(claims.sub);
    const username = text(claims.preferred_username);
    if (!uid || uid.length > MAX_IDENTITY_LENGTH)
      throw new Error("Invalid ID token subject");
    if (!username || username.length > MAX_IDENTITY_LENGTH)
      throw new Error("Invalid ID token username");
    const name = text(claims.name).slice(0, MAX_IDENTITY_LENGTH);
    return { identity: { uid, username, name: name || undefined }, idToken };
  }

  /**
   * Where the browser goes to end the SSO session. With the ID token as hint
   * the provider sends it back to the app afterwards.
   */
  static async endSessionUrl(idToken: string | null): Promise<string> {
    const url = new URL((await this.discover()).end_session_endpoint);
    if (idToken) {
      url.searchParams.set("id_token_hint", idToken);
      url.searchParams.set(
        "post_logout_redirect_uri",
        new URL("/", safeEnvGet("APP_URL")).href,
      );
    }
    return url.href;
  }
}
