import { authz, currentUser } from "@server/shared/authz";

import { Elysia, status } from "elysia";

import { SessionsService } from "./service";

const NOT_FOUND_USER = { error: "User not found" };
const NOT_FOUND_SESSION = { error: "Session not found" };

export const sessionsRoutes = new Elysia({
  prefix: "/api/sessions",
  detail: { tags: ["Sessions"] },
})
  .use(authz)
  .get(
    "/mine",
    (ctx) => SessionsService.list(currentUser(ctx).id, ctx.request.headers),
    {
      detail: {
        summary: "My Sessions",
        description: "The caller's logins, active and ended, newest first.",
      },
    },
  )
  .delete(
    "/mine/:id",
    async (ctx) =>
      (await SessionsService.revoke(ctx.params.id, currentUser(ctx).id))
        ? { ok: true }
        : status(404, NOT_FOUND_SESSION),
    {
      detail: {
        summary: "End My Session",
        description: "Signs out one of the caller's sessions.",
      },
    },
  )
  .get("/users", () => SessionsService.users(), {
    detail: {
      summary: "List Session Users",
      description: "The users whose sessions can be inspected.",
    },
  })
  .get(
    "/users/:id",
    async ({ params, request }) =>
      (await SessionsService.userExists(params.id))
        ? SessionsService.list(params.id, request.headers)
        : status(404, NOT_FOUND_USER),
    {
      detail: {
        summary: "User Sessions",
        description: "Another user's logins, active and ended, newest first.",
      },
    },
  )
  .delete(
    "/users/:id/:sessionId",
    async ({ params }) =>
      (await SessionsService.revoke(params.sessionId, params.id))
        ? { ok: true }
        : status(404, NOT_FOUND_SESSION),
    {
      detail: {
        summary: "End User Session",
        description: "Signs out one session of another user.",
      },
    },
  );
