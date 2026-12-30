import staticPlugin from "@elysia/static";
import { Elysia, redirect } from "elysia";

import { builtAssets } from "./builtAssets";
import { registerCrons } from "./cron";
import { syncSchemaOnStartup } from "./db/sync";
import { instrumentFetch } from "./instrumentation/instrumentFetch";
import { instrumentGaxios } from "./instrumentation/instrumentGaxios";
import { elysiaOtel } from "./instrumentation/instrumentHttpServer";
import {
  getLogger,
  logWarn,
  setupLoggerProvider,
} from "./instrumentation/instrumentLogger";
import { flushTelemetryOnExit } from "./instrumentation/shutdown";
import { uploadSourceMapsOnStartup } from "./instrumentation/sourceMaps";
import { assistantRoutes, voskAssetRoutes } from "./modules/assistant";
import { authRoutes } from "./modules/auth";
import { authentikRoutes } from "./modules/authentik";
import { birthdayRoutes } from "./modules/birthday";
import { camerasRoutes } from "./modules/cameras";
import { startCameraAlarmServer } from "./modules/cameras/service/alarms";
import { clientConfigRoutes } from "./modules/client-config";
import { cloudflareRoutes } from "./modules/cloudlflare";
import { cronsRoutes } from "./modules/crons";
import { documentsRoutes } from "./modules/documents";
import { googleRoutes } from "./modules/google";
import { motivaTrilhosRoutes } from "./modules/motiva-trilhos";
import { nearbyBusRoutes } from "./modules/nearby-bus";
import { meRoutes, permissionsRoutes } from "./modules/permissions";
import { runAuthzStartupChecks } from "./modules/permissions/service";
import { serverRoutes } from "./modules/server";
import { serverMetricsRoutes } from "./modules/server-metrics";
import { sessionsRoutes } from "./modules/sessions";
import { ssoUsersRoutes } from "./modules/sso-users";
import { statusPlatformRoutes } from "./modules/status-platform";
import { tplinkRoutes } from "./modules/tplink";
import { trainStatusRoutes } from "./modules/train-status";
import { tuyaRoutes } from "./modules/tuya";
import { startTuyaPulsar } from "./modules/tuya/service/pulsar";
import { openapi } from "./openapi";
import { registerGuardedRoutes, warnDevOverrideConfig } from "./shared/authz";

instrumentFetch();
setupLoggerProvider();
instrumentGaxios();
flushTelemetryOnExit();

// The schema sync and the source map upload run before the first request, so
// neither a route nor a stack trace is ever behind the deployment. Both swallow
// their own failures and log them (see the modules): the daemon still starts
// when the database or OpenObserve is unreachable.
await syncSchemaOnStartup();
void uploadSourceMapsOnStartup();

// Production images prebuild the frontend (`bun run build:web`). Dev always
// bundles public/index.html on the fly: `dist/web` is ignored even when an
// earlier build left it behind, because its asset routes are only mounted as
// static files in production (in dev the public wildcard shadows them, so the
// prebuilt HTML loads but its chunks 404 — a blank screen).
const WEB_DIST = "dist/web";
// Not a literal: keeps `bun build` from bundling the HTML (and its frontend) into the server.
const DEV_HTML = "../public/index.html";
const prebuilt =
  process.env.NODE_ENV === "production" &&
  (await Bun.file(`${WEB_DIST}/index.html`).exists());

const sw = await Bun.build({ entrypoints: ["public/sw.ts"] });
const swJs = await sw.outputs[0]!.text();

export const app = new Elysia()
  .use(elysiaOtel)
  .use(openapi)
  .get("/favicon.ico", () => redirect("/icons/favicon.ico"))
  .get(
    "/sw.js",
    () =>
      new Response(swJs, { headers: { "content-type": "text/javascript" } }),
  )
  .use(
    await staticPlugin({
      prefix: "/",
      bunFullstack: false,
      detail: {
        tags: ["FrontEnd"],
        hide: true,
      },
    }),
  )
  .use(await builtAssets(prebuilt, WEB_DIST))
  .use(voskAssetRoutes)
  .use(authRoutes)
  .use(clientConfigRoutes)
  .use(tuyaRoutes)
  .use(googleRoutes)
  .use(trainStatusRoutes)
  .use(nearbyBusRoutes)
  .use(motivaTrilhosRoutes)
  .use(statusPlatformRoutes)
  .use(birthdayRoutes)
  .use(serverMetricsRoutes)
  .use(serverRoutes)
  .use(tplinkRoutes)
  .use(camerasRoutes)
  .use(cronsRoutes)
  .use(documentsRoutes)
  .use(assistantRoutes)
  .use(authentikRoutes)
  .use(meRoutes)
  .use(sessionsRoutes)
  .use(ssoUsersRoutes)
  .use(cloudflareRoutes)
  .use(permissionsRoutes);

registerGuardedRoutes(app);

const devOverrideWarning = warnDevOverrideConfig();
if (devOverrideWarning) {
  logWarn(getLogger("authz"), devOverrideWarning);
}
// The checks handle database errors themselves; this only guards against an
// unexpected bug turning into an unhandled rejection at startup.
void runAuthzStartupChecks().catch((error: unknown) => {
  logWarn(getLogger("authz"), "[authz] startup checks failed unexpectedly", {
    "error.message": error instanceof Error ? error.message : String(error),
  });
});

const serverDevelopmentMode = process.env.USE_DEV_HTTP_SERVER === "true";

// The OTEL Plugin overrides native home response.
export const server = Bun.serve({
  port: process.env.PORT ? parseInt(process.env.PORT) : 3000,
  // with host networking, bind to the Docker bridge gateway so only Traefik reaches it
  hostname: process.env.HOST,
  routes: {
    "/": prebuilt
      ? new Response(Bun.file(`${WEB_DIST}/index.html`))
      : (await import(DEV_HTML)).default,
  },
  fetch: app.fetch,
  development: serverDevelopmentMode,
  // Largest legitimate body is a document upload (MAX_DOCUMENT_BYTES, 50 MB);
  // Bun's default (128 MB) lets oversized bodies be buffered before validation.
  maxRequestBodySize: 52 * 1024 * 1024,
});

console.log(`🦊 Elysia is running at ${server.hostname}:${server.port}`);

// Dev shares Tuya's subscription with production and would steal its messages.
if (
  process.env.NODE_ENV === "production" ||
  process.env.ENABLE_TUYA_PULSAR === "true"
) {
  startTuyaPulsar();
}
startCameraAlarmServer();
registerCrons();
