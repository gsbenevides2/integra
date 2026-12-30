import { authz, currentUser } from "@server/shared/authz";

import Elysia from "elysia";

import {
  accountQuery,
  actionBody,
  ACTIONS,
  logsQuery,
  terminalInputBody,
  terminalOpenBody,
  terminalQuery,
  terminalResizeBody,
  unitQuery,
  unitsQuery,
  userUnitBody,
} from "./model";
import { authorizedKeys, failedLogins, readHost, runAction, userUnit } from "./service/host";
import { openTerminal, terminalOf, terminalStream } from "./service/terminal";

const summary = (text: string) => ({ detail: { summary: text } });

export const serverRoutes = new Elysia({ prefix: "/api/server", detail: { tags: ["Server"] } })
  .use(authz)
  .get("/overview", () => readHost("overview"), summary("Server overview"))
  .get("/hardware", () => readHost("hardware"), summary("Hardware and PCI devices"))
  .get("/logs", ({ query }) => readHost("logs", query), { query: logsQuery, ...summary("System journal") })
  .get("/units", ({ query }) => readHost("units", query), { query: unitsQuery, ...summary("systemd units") })
  .get("/unit", ({ query }) => readHost("unit", query), { query: unitQuery, ...summary("systemd unit detail") })
  .get("/storage", () => readHost("storage"), summary("Disks and partitions"))
  .get("/network", () => readHost("network"), summary("Network interfaces"))
  .get("/accounts", () => readHost("accounts"), summary("Linux accounts and groups"))
  .get("/account", ({ query }) => readHost("account", query), { query: accountQuery, ...summary("Account login history") })
  .get("/updates", () => readHost("updates"), summary("Pending software updates"))
  .get("/failed-logins", () => failedLogins(), summary("Failed login attempts"))
  .get("/keys", ({ query }) => authorizedKeys(query.name), { query: accountQuery, ...summary("Authorized SSH keys") })
  .post("/user-unit", ({ body }) => userUnit(body.unit, body.verb), {
    body: userUnitBody,
    ...summary("Control a user unit"),
  })
  .post("/terminal", async (ctx) => ({ id: await openTerminal(currentUser(ctx).id, ctx.body.cols, ctx.body.rows) }), {
    body: terminalOpenBody,
    ...summary("Open a terminal"),
  })
  .get("/terminal/stream", (ctx) => terminalStream(currentUser(ctx).id, ctx.query.id), {
    query: terminalQuery,
    ...summary("Terminal output"),
  })
  .post(
    "/terminal/input",
    (ctx) => {
      terminalOf(currentUser(ctx).id, ctx.body.id).write(ctx.body.data);
      return { ok: true };
    },
    { body: terminalInputBody, ...summary("Type into a terminal") },
  )
  .post(
    "/terminal/resize",
    (ctx) => {
      terminalOf(currentUser(ctx).id, ctx.body.id).resize(ctx.body.cols, ctx.body.rows);
      return { ok: true };
    },
    { body: terminalResizeBody, ...summary("Resize a terminal") },
  )
  .post(
    "/terminal/close",
    (ctx) => {
      terminalOf(currentUser(ctx).id, ctx.query.id).close();
      return { ok: true };
    },
    { query: terminalQuery, ...summary("Close a terminal") },
  );

// one route per action, so each is granted on its own in Permissões
for (const [name, action] of Object.entries(ACTIONS))
  serverRoutes.post(`/actions/${name}`, ({ body }) => runAction(name, body.args, body.confirm), {
    body: actionBody,
    ...summary(action.summary),
  });
