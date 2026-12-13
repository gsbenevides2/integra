# Configuration

All configuration is environment variables, read via `safeEnvGet(key)` (`server/safeEnvGet.ts`) — it throws the first time a missing variable is actually needed, not at import time, and not upfront for every variable the app could ever use. Copy `.env` to `.env.local` and fill it in.

There is no CLI argument parser (no `--only-run`, `--debug`, `--only`) — the only runtime flags are environment variables.

## Runtime flags

| Variable | Purpose | Default |
|----------|---------|---------|
| `NODE_ENV` | `production` enables cron jobs and disables Bun's dev/HMR mode | unset |
| `ENABLE_CRONS` | `true` runs cron jobs even when `NODE_ENV !== "production"` — use to test one job locally | unset |
| `ENABLE_DB_SYNC` | `true` pushes the schema at startup even when `NODE_ENV !== "production"` — in production it always runs, before the first request | unset |
| `USER_UID` | Development-only identity override: the Authentik UID to act as. Both this and `USER_NAME` must be set; only honored when `NODE_ENV` is `development` or `test` (Bun reports an unset `NODE_ENV` as `development`), and ignored whenever a request carries `x-authentik-uid` | unset |
| `USER_NAME` | Development-only identity override: the username paired with `USER_UID` | unset |

## Authentication (Authentik forwardAuth)

Every `/api/*` route, plus `GET /openapi` and `GET /openapi/json`, is deny-all: a request is only allowed when it carries an identity and the user holds the matching **route grant**. Access comes exclusively from explicit grants; there is no admin bypass.

The app trusts the headers the Authentik proxy outpost injects. It never validates a JWT itself:

- `x-authentik-uid` — required; becomes `auth.users.uid`.
- `x-authentik-username` — required; stored in `auth.users.username`.
- `x-authentik-name` — optional; shown in the drawer and `/api/me`, never stored, falls back to the username.

**Deployment requirements** (infrastructure, not this repository):

1. forwardAuth must cover the whole host, on every path.
2. The outpost response must overwrite the identity headers (in Traefik, list `X-authentik-uid`, `X-authentik-username`, `X-authentik-name` in `authResponseHeaders`), so a client cannot forge them.
3. The app port must not be published directly; the app is reachable only through the proxy.

**Development override.** Only when `NODE_ENV` is explicitly `development` or `test` (any other value, such as `staging`, disables it), when both `USER_UID` and `USER_NAME` are set and a request has no `x-authentik-uid`, those values are used. The header always wins. If only one variable is set, the server logs a warning and the override is ignored. `test/setup.ts` never sets them. The production `Dockerfile` sets `NODE_ENV=production`, so the override cannot activate in the deployed image.

**Bootstrap.** The first permission manager must be seeded manually, because a brand-new user has zero grants. Run the idempotent `server/db/sql/auth-bootstrap.sql` with your own UID and username (and optionally the `login_failed` service account) as described in the file header. It grants the owner every guarded route plus every existing Tuya resource and cron job. Frigate cameras are not in the database, so grant them through the **Permissões** dashboard afterwards. A service account omitted from the bootstrap is auto-created with zero grants on its first webhook call (which returns `403`); grant it `POST /api/authentik/login-failed` through the dashboard.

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
| `PUBLIC_RUM_TOKEN`, `PUBLIC_RUM_SITE`, `PUBLIC_OTEL_ORGANIZATION` | Frontend OpenObserve RUM/logs config (`public/instrumentFrontend.ts`). Also served to the Android app by the public `GET /client-config` (`server/modules/client-config`), so they must be set at runtime too, not only at build time. That route is outside `/api/`, so the authz guard skips it; bypass it in Authentik and Cloudflare as well. |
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
| `FRIGATE_CLIENT_ID`, `FRIGATE_ENDPOINT` | Frigate camera proxy (`server/modules/frigate`), authenticated via the above |
| `FRIGATE_CONFIG_PATH` | Frigate's `config.yaml`, mounted read-only (e.g. `/frigate/config.yml`). Read by **Importar do Frigate** (`server/modules/cameras`) for each camera's onvif host, user and password; without it the import fails with 503 |
| `ROUTER_PASSWORD_SECRET` | Encrypts the TP-Link router's admin password and the cameras' DVRIP passwords at rest (`server/modules/tplink`, `server/modules/cameras`) |
| `CAMERA_ALARM_SERVER_HOST` | Integra's LAN IP as the cameras see it (e.g. `192.168.0.3`). Written into the camera's `NetWork.AlarmServer` by **Ativar alarmes** (`server/modules/cameras`); without it that action fails with 503 |
| `CAMERA_ALARM_SERVER_PORT` | Optional. TCP port of the camera alarm listener started at boot; defaults to `15002` (publish it from the container) |
| `SSH_DEFAULT_HOST`, `SSH_DEFAULT_PORT`, `SSH_DEFAULT_USERNAME`, `SSH_DEFAULT_PRIVATE_KEY` | `server/shared/ssh.ts`, used by `server-metrics` |
| `STATS_SCRIPT_PATH` | Optional override for the remote stats script path; defaults to `/home/gsbenevides2/stats.sh` |
