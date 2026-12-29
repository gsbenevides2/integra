import {
  getLogger,
  logError,
} from "@server/instrumentation/instrumentLogger";
import { authLogins } from "@server/instrumentation/metrics";
import { resolveUser } from "@server/shared/authz";
import {
  cookieSeconds,
  createSession,
  destroySession,
  ID_TOKEN_COOKIE,
  isSameOrigin,
  randomToken,
  readCookie,
  serializeCookie,
  SESSION_COOKIE,
} from "@server/shared/session";

import { Elysia, status } from "elysia";

import { OidcService } from "./service/oidc";

/** Holds state, nonce and PKCE verifier between the redirect and the callback. */
const FLOW_COOKIE = "integra_oidc";
const FLOW_TTL_SECONDS = 10 * 60;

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
    async ({ request }) => {
      const remember =
        new URL(request.url).searchParams.get("remember") === "1";
      const flow = {
        state: randomToken(),
        nonce: randomToken(),
        verifier: randomToken(),
      };
      return redirectTo(
        await OidcService.authorizationUrl(flow),
        serializeCookie(
          FLOW_COOKIE,
          `${flow.state}.${flow.nonce}.${flow.verifier}.${remember ? "1" : "0"}`,
          FLOW_TTL_SECONDS,
        ),
      );
    },
    {
      detail: {
        summary: "Login",
        description:
          "Starts the SSO login (OIDC authorization code + PKCE). With " +
          "`?remember=1` the session stays open until logout.",
      },
    },
  )
  .get(
    "/callback",
    async ({ request }) => {
      const query = new URL(request.url).searchParams;
      const clearFlow = serializeCookie(FLOW_COOKIE, "", 0);
      const [state, nonce, verifier, remember] = (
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
        const persistent = remember === "1";
        const user = await resolveUser(identity);
        const token = await createSession({
          userId: user.id,
          name: identity.name,
          persistent,
          headers: request.headers,
        });
        const maxAge = cookieSeconds(persistent);
        authLogins.add(1, { outcome: "success", persistent });
        return redirectTo(
          "/",
          clearFlow,
          serializeCookie(SESSION_COOKIE, token, maxAge),
          serializeCookie(ID_TOKEN_COOKIE, idToken, maxAge),
        );
      } catch (error) {
        authLogins.add(1, { outcome: "error" });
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
