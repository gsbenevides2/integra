import { authz, currentUser } from "@server/shared/authz";

import { Elysia, status, t } from "elysia";

import { isAuthentikConfigured } from "./authentik";
import { SsoUsersService } from "./service";

const createBody = t.Object({
  username: t.String({ pattern: "^[A-Za-z0-9._-]{3,150}$" }),
  name: t.String({ minLength: 1, maxLength: 150 }),
  email: t.String({ maxLength: 254 }),
  allowed: t.Boolean(),
});

const ERRORS = {
  not_found: [404, "Usuário não encontrado"],
  admin: [409, "O acesso de administradores é definido no Authentik"],
  self: [409, "Você não pode remover o próprio acesso"],
} as const;

export const ssoUsersRoutes = new Elysia({
  prefix: "/api/sso-users",
  detail: { tags: ["SSO Users"] },
})
  .use(authz)
  .onBeforeHandle(({ route }) => {
    // the guard already ran: an unconfigured server says so instead of a 500
    if (route.startsWith("/api/sso-users") && !isAuthentikConfigured())
      return status(503, {
        error: "Integração com o Authentik não configurada",
      });
  })
  .get("/list", () => SsoUsersService.list(), {
    detail: {
      summary: "List SSO Users",
      description:
        "Every person in Authentik and whether they can sign in to Integra.",
    },
  })
  .post(
    "/create",
    async ({ body }) => {
      const result = await SsoUsersService.create(body);
      if (result.kind === "exists")
        return status(409, { error: "Este nome de usuário já existe" });
      if (result.kind === "incomplete")
        return status(502, {
          error:
            "O usuário foi criado, mas a senha ou o acesso falharam. Termine no Authentik.",
        });
      // A raw Response keeps the temporary password out of the trace, which
      // records the bodies Elysia serializes.
      return Response.json({ id: result.id, password: result.password });
    },
    {
      body: createBody,
      detail: {
        summary: "Create SSO User",
        description:
          "Creates the account in Authentik with a temporary password, " +
          "returned once, and optionally grants access to Integra.",
      },
    },
  )
  .put(
    "/:id/access",
    async (ctx) => {
      const result = await SsoUsersService.setAccess(
        ctx.params.id,
        ctx.body.allowed,
        currentUser(ctx).uid,
      );
      if (result === "ok") return { ok: true };
      const [code, error] = ERRORS[result];
      return status(code, { error });
    },
    {
      params: t.Object({ id: t.Numeric() }),
      body: t.Object({ allowed: t.Boolean() }),
      detail: {
        summary: "Set Integra Access",
        description:
          "Adds or removes the user from the Integra access group. Removing " +
          "also ends their Integra sessions.",
      },
    },
  );
