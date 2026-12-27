import {
  getLogger,
  logError,
} from "@server/instrumentation/instrumentLogger";
import {
  createSession,
  destroySession,
  isSameOrigin,
  randomToken,
  readCookie,
  serializeCookie,
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
} from "@server/shared/session";

import { Elysia, status } from "elysia";

import { OidcService } from "./service/oidc";

/** Holds state, nonce and PKCE verifier between the redirect and the callback. */
const FLOW_COOKIE = "integra_oidc";
const FLOW_TTL_SECONDS = 10 * 60;
/** Only used as the logout hint, so it stays in the browser that owns it. */
const ID_TOKEN_COOKIE = "integra_id_token";

const log = getLogger("auth");

function redirectTo(location: string, ...cookies: string[]): Response {
  const headers = new Headers({ location });
  for (const cookie of cookies) headers.append("set-cookie", cookie);
  return new Response(null, { status: 303, headers });
}

export const authRoutes = new Elysia({
  prefix: "/auth",
  detail: { tags: ["Auth"] },
})
  .get(
    "/login",
    async () => {
      const flow = {
        state: randomToken(),
        nonce: randomToken(),
        verifier: randomToken(),
      };
      return redirectTo(
        await OidcService.authorizationUrl(flow),
        serializeCookie(
          FLOW_COOKIE,
          `${flow.state}.${flow.nonce}.${flow.verifier}`,
          FLOW_TTL_SECONDS,
        ),
      );
    },
    {
      detail: {
        summary: "Login",
        description: "Starts the SSO login (OIDC authorization code + PKCE).",
      },
    },
  )
  .get(
    "/callback",
    async ({ request }) => {
      const query = new URL(request.url).searchParams;
      const clearFlow = serializeCookie(FLOW_COOKIE, "", 0);
      const [state, nonce, verifier] = (
        readCookie(request.headers, FLOW_COOKIE) ?? ""
      ).split(".");
      const code = query.get("code");
      try {
        if (!code || !state || !nonce || !verifier)
          throw new Error("Incomplete login flow");
        if (query.get("state") !== state) throw new Error("State mismatch");
        const { identity, idToken } = await OidcService.exchange(code, {
          state,
          nonce,
          verifier,
        });
        return redirectTo(
          "/",
          clearFlow,
          serializeCookie(
            SESSION_COOKIE,
            await createSession(identity),
            SESSION_TTL_SECONDS,
          ),
          serializeCookie(ID_TOKEN_COOKIE, idToken, SESSION_TTL_SECONDS),
        );
      } catch (error) {
        logError(log, "[auth] login failed", error as Error);
        return redirectTo("/?erro=sso", clearFlow);
      }
    },
    {
      detail: {
        summary: "Login Callback",
        description: "Redirect URI of the SSO provider; opens the session.",
      },
    },
  )
  .post(
    "/logout",
    async ({ request }) => {
      if (!isSameOrigin(request))
        return status(403, { error: "Access Denied" });
      await destroySession(request.headers);
      const clear = [
        serializeCookie(SESSION_COOKIE, "", 0),
        serializeCookie(ID_TOKEN_COOKIE, "", 0),
      ];
      try {
        const idToken = readCookie(request.headers, ID_TOKEN_COOKIE);
        return redirectTo(await OidcService.endSessionUrl(idToken), ...clear);
      } catch (error) {
        // The local session is already gone: don't strand the user on a 500.
        logError(log, "[auth] provider logout unavailable", error as Error);
        return redirectTo("/", ...clear);
      }
    },
    {
      detail: {
        summary: "Logout",
        description: "Ends the local session and the SSO session.",
      },
    },
  );
