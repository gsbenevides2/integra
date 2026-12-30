# Configuration

All configuration is environment variables, read via `safeEnvGet(key)` (`server/safeEnvGet.ts`) — it throws the first time a missing variable is actually needed, not at import time, and not upfront for every variable the app could ever use. Copy `.env` to `.env.local` and fill it in.

There is no CLI argument parser (no `--only-run`, `--debug`, `--only`) — the only runtime flags are environment variables.

## Runtime flags

| Variable | Purpose | Default |
|----------|---------|---------|
| `NODE_ENV` | `production` enables cron jobs and disables Bun's dev/HMR mode | unset |
| `ENABLE_CRONS` | `true` runs cron jobs even when `NODE_ENV !== "production"` — use to test one job locally | unset |
| `ENABLE_TUYA_PULSAR` | `true` connects to Tuya's real-time push when `NODE_ENV !== "production"`. Leave unset in dev: it shares production's subscription and would take its messages | unset |
| `ENABLE_DB_SYNC` | `true` pushes the schema at startup even when `NODE_ENV !== "production"` — in production it always runs, before the first request | unset |
| `USER_UID` | Development-only identity override: the Authentik UID to act as. Both this and `USER_NAME` must be set; only honored when `NODE_ENV` is `development` or `test` (Bun reports an unset `NODE_ENV` as `development`), and ignored whenever a request carries a session | unset |
| `USER_NAME` | Development-only identity override: the username paired with `USER_UID` | unset |

## Authentication (SSO)

The app signs users in itself, with OpenID Connect (authorization code + PKCE) against Authentik. No proxy authentication is involved, and proxy identity headers are ignored.

| Variable | Purpose |
|----------|---------|
| `APP_URL` | Public base URL of the app (`https://integra.gui.dev.br`, `http://localhost:3000` in dev). Builds the redirect URI, decides the cookie's `Secure` flag and is the only `Origin` accepted on writes |
| `OIDC_ISSUER` | Provider issuer, e.g. `https://sso.gui.dev.br/application/o/integra-sso/` |
| `OIDC_CLIENT_ID`, `OIDC_CLIENT_SECRET` | Credentials of the provider (confidential client) |

- `GET /auth/login` → provider → `GET /auth/callback` opens the session; `POST /auth/logout` ends it here and at the provider, which sends the browser back to `<APP_URL>/`.
- The session is a random `integra_session` cookie (`HttpOnly`, `SameSite=Lax`) whose hash finds a row in `auth.sessions` (see **Sessions** below). Removing a user's access in Authentik only takes effect when the session ends.
- Every `/api/*` route, plus `GET /openapi` and `GET /openapi/json`, is deny-all: without a session it answers `401` (the web app then shows the login screen), and without the matching **route grant** `403`. Access comes exclusively from explicit grants; there is no admin bypass. `POST /v1/traces` requires a session but no grant.
- The ID token's `sub` becomes `auth.users.uid` and `preferred_username` the username. Set the provider's subject mode to *hashed user ID* to keep the uid the previous proxy sent, and with it the existing grants.
- Who may sign in is decided by the policy bindings of the Authentik application.

**Authentik setup.** An OAuth2/OpenID provider: client type *confidential*, grant type *authorization code*, a signing key, scopes `openid` and `profile`, and the strict redirect URI `<APP_URL>/auth/callback` plus `<APP_URL>/` as a *logout* URI; then an application using it.

**Development override.** Only when `NODE_ENV` is explicitly `development` or `test` (any other value, such as `staging`, disables it), when both `USER_UID` and `USER_NAME` are set and a request has no session, those values are used. If only one variable is set, the server logs a warning and the override is ignored. `test/setup.ts` never sets them. The production `Dockerfile` sets `NODE_ENV=production`, so the override cannot activate in the deployed image.

**Sessions.** Each login is a row in `auth.sessions` (only the hash of the cookie is stored), which is also the history shown on the **Sessões** screen. A session lasts 7 days; with **Manter conectado** (`/auth/login?remember=1`) it has no expiry and the cookie is renewed every time the app is opened (browsers drop a cookie after 400 days without a visit). Everyone sees and ends their own sessions (`/api/sessions/mine`, no grant needed); other users' sessions need the `GET /api/sessions/users`, `GET /api/sessions/users/:id` and `DELETE /api/sessions/users/:id/:sessionId` route grants.

**Machine to machine.** A request with `Authorization: Bearer <token>` is authenticated by an Authentik access token from the `client_credentials` grant (RS256, issued by and for this provider, with the `profile` scope) instead of the cookie. Enable the *Client credentials* grant type on the provider. Each machine is a service account and gets its grants in **Permissões** like any user. The step-by-step guide is at the top of `/openapi`.

**SSO users.** The **Usuários** screen (`/api/sso-users/list`, `/create`, `/:id/access`, each with its own route grant) lists the people in Authentik, creates accounts with a temporary password shown once, and adds or removes them from `cf-integra`, one of the two groups bound to the application (the other, `authentik Admins`, is managed in Authentik). Removing access also ends their Integra sessions; machine tokens already issued last until they expire.

It calls the Authentik API with `AUTHENTIK_API_TOKEN` (an *API* intent token) at `AUTHENTIK_URL`. Give its account a role with `view_user` and `add_user` globally, `view_group`, `add_user_to_group` and `remove_user_from_group` on the `cf-integra` group only, and *Initial Permissions* of `view_user`, `change_user` and `reset_user_password`, so it can only set the password of users it created. Without the token the screen says the integration is not configured.

**Bootstrap.** The first permission manager must be seeded manually, because a brand-new user has zero grants. Run the idempotent `server/db/sql/auth-bootstrap.sql` with your own UID and username (and optionally the `login_failed` service account) as described in the file header. It grants the owner every guarded route plus every existing Tuya resource and cron job. Grant each camera through the **Permissões** dashboard afterwards. Machine callers such as the `POST /api/authentik/login-failed` webhook authenticate with a machine token.

## Core

| Variable | Purpose |
|----------|---------|
| `HOST` | Address the HTTP server binds to. Unset: every interface. With `network_mode: host`, set it to the Docker bridge gateway (e.g. `10.0.12.1`) so port 3000 is not open to the LAN (see `docs/cameras.md`) |
| `DATABASE_URL` | PostgreSQL connection string (Drizzle + Bun's SQL client) |
| `REDIS_URL` | Read implicitly by Bun's built-in `Bun.redis` client — not referenced explicitly in code |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | Trace collector base URL (backend spans, and the frontend's proxied spans) |
| `OTEL_EXPORTER_OTLP_HEADERS` | Auth headers for the above, `key=value` pairs |
| `ROUTER_OTEL_EXPORTER_OTLP_ENDPOINT` | Optional base URL of a **second** OpenObserve organization that the `tplink.sync` cron retransmits router snapshots to (metrics + log). Unset disables the router telemetry pipeline entirely |
| `ROUTER_OTEL_EXPORTER_OTLP_HEADERS` | Auth headers for the router organization above, `key=value` pairs |
| `OTEL_SERVICE_NAME` | Service name shared by traces, logs and metrics (`server/instrumentation/resource.ts`); defaults to `integra` |
| `OTEL_TRACES_SAMPLER`, `OTEL_TRACES_SAMPLER_ARG` | Standard SDK sampling vars, read by the SDK. (`OTEL_SAMPLE_RATE` is **not** a real OTel var and is not read.) Unset = 100% sampling |
| `PUBLIC_RUM_TOKEN`, `PUBLIC_RUM_SITE`, `PUBLIC_OTEL_ORGANIZATION` | Frontend OpenObserve RUM/logs config (`public/instrumentFrontend.ts`). Served to the browser by the public `GET /client-config` (`server/modules/client-config`), so they must be set at runtime too, not only at build time. That route is outside `/api/`, so the authz guard skips it. |
| `TZ` | Process timezone |

The HTTP port is hardcoded to `3000` in `server/index.ts` — unlike the old repo, there is no `PORT` env var override.

## Frontend source maps (startup / deploy only)

In production the daemon uploads the maps written by `bun run build:web` to OpenObserve on startup, so RUM Error Tracking resolves minified stack traces (see [Instrumentation](./instrumentation.md)); `bun run sourcemaps:upload` does the same by hand. Both read:

| Variable | Purpose |
|----------|---------|
| `PUBLIC_RUM_SITE`, `PUBLIC_OTEL_ORGANIZATION` | The same values the app runs with: the upload goes to `https://<PUBLIC_RUM_SITE>/api/<PUBLIC_OTEL_ORGANIZATION>/sourcemaps` |
| `OPENOBSERVE_SOURCEMAP_TOKEN` | OpenObserve **API token with the `sourcemaps` RBAC permission** — the RUM client token shipped to browsers cannot write them. Without it the startup upload logs a warning and skips itself |
| `OPENOBSERVE_SOURCEMAP_USER` | Login paired with that token in the `Basic` auth header; defaults to `default` |
| `NODE_ENV` | Decides the `env` the maps are tagged with (`production`/`development`), exactly like `GET /client-config` reports it to the browser, and whether the startup upload happens at all |

## Per-module

| Variable | Used by |
|----------|---------|
| `TUYA_ACCESS_ID`, `TUYA_ACCESS_SECRET` | Tuya cloud API + Pulsar (`server/modules/tuya`) |
| `TUYA_DATA_CENTER` | Tuya data centre: `us`, `eu`, `cn` or `in` — defaults to `us` |
| `TUYA_PULSAR_ENV` | `test` selects Tuya's Pulsar test environment; anything else is prod |
| `GCP_OAUTH_CLIENT_ID`, `GCP_OAUTH_CLIENT_SECRET` | Google OAuth (`server/modules/google/service/accounts.ts`) |
| `OPEN_ROUTER_API_KEY` | OpenRouter LLM calls (`server/modules/google/service/openrouter.ts`), and everything in the voice assistant (`server/modules/assistant`): the agent, ElevenLabs speech-to-text, Microsoft MAI text-to-speech and image generation, all through OpenRouter |
| `ASSISTANT_MODEL` | Optional OpenRouter model for the voice assistant's agent; defaults to `openai/gpt-5-mini` |
| `ASSISTANT_IMAGE_MODEL` | Optional OpenRouter image model for the assistant's `gerar_imagem` tool; defaults to `google/gemini-3-pro-image` |
| `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID` | Optional. When **both** are set, the assistant speaks through ElevenLabs' own API (`server/modules/assistant/service/audio.ts`) with that voice, instead of the OpenRouter voice below. The key needs the text-to-speech permission (plus `voices_read`/`voices_write` to use `bun run assistant:voices`, which lists Brazilian voices of the Voice Library and adds one to the account). Without them, nothing changes |
| `ELEVENLABS_TTS_MODEL` | Optional ElevenLabs model; defaults to `eleven_multilingual_v2` (most natural). `eleven_flash_v2_5` answers faster at some cost in quality |
| `ASSISTANT_TTS_MODEL` | Optional OpenRouter text-to-speech model for the assistant's replies, used when ElevenLabs is not configured; defaults to `microsoft/mai-voice-2.1-flash` (native pt-BR voices) |
| `ASSISTANT_VOICE` | Optional voice for `ASSISTANT_TTS_MODEL`; voices are model-specific. Defaults to `pt-BR-Luana:MAI-Voice-2.1-Flash` (others: `pt-BR-Caio`, `pt-BR-Pedro`, `pt-BR-Rafael`, `pt-BR-Harper`, `pt-BR-Grant`, with the same `:MAI-Voice-2.1-Flash` suffix). Set it whenever you change the model |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_BUCKET`, `S3_ENDPOINT` | Read implicitly by Bun's built-in `Bun.s3` client. The voice assistant keeps its images (uploads, generated images, camera snapshots) in this **private** bucket under `assistant/<userId>/`, and hands the browser presigned URLs (`server/modules/assistant/service/images.ts`) |
| `GOTIFY_URL` | Gotify base URL (`server/shared/gotify.ts`) |
| `GOTIFY_TOKEN` | Gotify application token |
| `AUTHENTIK_URL`, `AUTHENTIK_USERNAME`, `AUTHENTIK_PASSWORD` | Authentik client-credentials login (`server/shared/authentik.ts`) |
| `EMTU_BUSTIME_AUTH` | Full `Authorization` header (`Basic …`) for the EMTU bus-tracking portal (`server/modules/nearby-bus`). It is the credential embedded in the official EMTU app; without it the portal answers 200 with an empty body |
| `GOOGLE_MAPS_API_KEY` | Optional. Google Maps JavaScript API key for the nearby-bus map (`GET /api/nearby-bus/map-config`, behind the authz guard). Browser key: enable "Maps JavaScript API" and restrict it by HTTP referrer. Without it the screen simply has no map |
| `MOTIVA_API_KEY` | `apim-api-key` for the Motiva Trilhos (CCR/ViaMobilidade) train API (`server/modules/motiva-trilhos`). Embedded in the official app, see [`docs/motiva-trilhos.md`](./motiva-trilhos.md) |
| `ROUTER_PASSWORD_SECRET` | Encrypts the TP-Link router's admin password and the cameras' DVRIP passwords at rest (`server/modules/tplink`, `server/modules/cameras`) |
| `CAMERA_ALARM_SERVER_HOST` | Integra's LAN IP as the cameras see it (e.g. `192.168.0.3`). Written into the camera's `NetWork.AlarmServer` by **Ativar alarmes** (`server/modules/cameras`); without it that action fails with 503 |
| `CAMERA_ALARM_SERVER_PORT` | Optional. TCP port of the camera alarm listener started at boot; defaults to `15002` (publish it from the container) |
| `SSH_DEFAULT_HOST`, `SSH_DEFAULT_PORT`, `SSH_DEFAULT_USERNAME`, `SSH_DEFAULT_PRIVATE_KEY` | `server/shared/ssh.ts`, used by `server-metrics`, `server` (see [`server.md`](./server.md)) and `documents` |
| `DOCUMENTS_ROOTS` | Required by `server/modules/documents`: `:`-separated absolute folders of the SSH machine it may read and write (e.g. `/srv/documentos:/mnt/nas`). Unset, its file routes answer 503 |
| `STATS_SCRIPT_PATH` | Optional override for the remote stats script path; defaults to `/home/gsbenevides2/stats.sh` |
