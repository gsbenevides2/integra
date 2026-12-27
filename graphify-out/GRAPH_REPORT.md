# Graph Report - integra  (2026-12-27)

## Corpus Check
- 604 files · ~306,314 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3964 nodes · 9794 edges · 182 communities (163 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 218 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c0643e4e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- google/index.ts
- train-status/service/fetchers/index.ts
- cloud/client.ts
- instrumentFrontend.ts
- sourceMaps.ts
- @testing-library/react
- tuya/index.tsx
- renderWithProviders
- detect.ts
- service/images.ts
- fail
- guard.ts
- accounts.ts
- schema.ts
- package.json
- platforms.ts
- cameras/service/settings.ts
- ssh.test.ts
- service/alarm.ts
- dependencies
- VoiceAssistantContext/index.tsx
- documents/service/catalog.ts
- tuyaRoutes
- authz.ts
- createTuyaDb
- recordings.ts
- GmailService
- useToast
- StatusHistory/index.tsx
- documents/index.ts
- ErrorBoundary.test.tsx
- router.ts
- files.ts
- dash-api.ts
- MeContext.tsx
- eta.test.ts
- voice-assistant/index.test.tsx
- pulsar/client.ts
- sw.test.ts
- agent.ts
- openinference.ts
- service/collect.ts
- helpers/auth.ts
- service/client.ts
- getLogger
- motiva.ts
- voice-assistant/index.tsx
- service/calendar.ts
- HistoryTab.tsx
- openapi.ts
- devDependencies
- permissions/index.ts
- cameras/index.ts
- deviceState.ts
- react
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- TuyaMessageSubscribeWebsocket
- NearbyBusMap.tsx
- tplink/index.ts
- describe.ts
- NowTab.tsx
- PlatformFormModal/index.tsx
- voice.ts
- NetworkMap.tsx
- cron.ts
- withSpan
- provider.test.tsx
- safeEnvGet
- assistantRoutes
- routerTelemetry.ts
- LineSearch.test.tsx
- crons/index.ts
- compilerOptions
- service/gmail.ts
- Topology/index.tsx
- writeDocument
- FakeAudioContext
- Backend
- tplink-db.ts
- TypedText.tsx
- status-platform/index.test.tsx
- server/index.test.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- documents/index.test.tsx
- wakeWord.ts
- Routes
- What You Must Do When Invoked
- tools/documents.ts
- Toast.tsx
- train-status/index.test.tsx
- microphone.ts
- NearbyBusMap.test.tsx
- gotify.ts
- network.ts
- Ciclo de uma rodada
- scripts
- pulsar/index.test.ts
- stacking.test.ts
- ServerMetricsService
- Triggers
- GlobalDrawerContext/index.tsx
- SensorHistoryChart.tsx
- Flow
- pulsar/index.ts
- cameras/service/devices.ts
- DatePicker.tsx
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- agent.test.ts
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- handler.ts
- state.ts
- nearby-bus/index.test.tsx
- instrumentGaxios.ts
- PresetService
- sensors.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- instrumentDb.ts
- Integra
- tplink/service/devices.ts
- documents/documents.test.ts
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- assistant/index.ts
- chatStream.ts
- watch.sh
- live.ts
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts
- tuya-tools.test.ts
- service/index.ts
- train-status.test.ts
- DeviceTab.test.tsx
- birthday/index.tsx
- eta.ts
- syncSettings
- tuya/index.test.ts
- train-status/model.ts
- instrumentLogger.ts
- calendarReminders.ts
- NowTab.test.tsx
- concatUrlAndResolveTrallingSlash.ts
- logError
- helpers.ts
- LineDiagram.test.tsx
- server/index.ts
- cloudflareBypass.test.ts
- tuya/service/devices.ts
- HistoryService
- tools/gmail.ts
- FakeSource
- RecordingsList.test.tsx
- BusLines.test.tsx
- cron.test.ts
- Documents
- transport/index.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 176 edges
2. `useToast()` - 102 edges
3. `@testing-library/react` - 72 edges
4. `withSpan()` - 51 edges
5. `camerasRoutes` - 40 edges
6. `Button()` - 39 edges
7. `fail()` - 37 edges
8. `useConfirm()` - 36 edges
9. `zod` - 34 edges
10. `tuyaRoutes` - 34 edges

## Surprising Connections (you probably didn't know these)
- `Ask()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx
- `Bad1()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx
- `Probe()` --calls--> `useMe()`  [EXTRACTED]
  test/public/components/me.test.tsx → public/components/MeContext.tsx
- `Bad()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `Trigger()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx

## Import Cycles
- None detected.

## Communities (182 total, 19 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.08
Nodes (44): useConfirm(), getCamerasEdenClient(), CameraDescription, cameras(), DeviceTab(), Dialog, DIALOG_TITLES, Sections() (+36 more)

### Community 1 - "google/index.ts"
Cohesion: 0.21
Nodes (12): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+4 more)

### Community 2 - "train-status/service/fetchers/index.ts"
Cohesion: 0.15
Nodes (24): ProcessedTrainLine, TRAIN_LINES, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine, fetchCPTMLines(), processCPTMLines() (+16 more)

### Community 3 - "cloud/client.ts"
Cohesion: 0.13
Nodes (9): recordSpanError(), DATA_CENTERS, tuya, TuyaCloudDevice, TuyaCommand, TuyaDataCenter, TuyaEnvelope, fetchRpc (+1 more)

### Community 4 - "instrumentFrontend.ts"
Cohesion: 0.16
Nodes (14): fetchRumConfig(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), RUM_SERVICE_NAME, APP_VERSION, @openobserve/browser-rum (+6 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.15
Nodes (20): main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log, multipartBody() (+12 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.06
Nodes (48): @testing-library/react, pick(), Call, fail(), Handler, mockTuyaFetch(), btn(), device() (+40 more)

### Community 7 - "tuya/index.tsx"
Cohesion: 0.06
Nodes (72): Props, RingPicker(), Props, Slider(), Props, Switch(), getTuyaEdenClient(), ApplyPresetModal() (+64 more)

### Community 8 - "renderWithProviders"
Cohesion: 0.10
Nodes (16): useApi(), renderWithProviders(), GeoCb, realGeo, calls, reply(), summary(), calls (+8 more)

### Community 9 - "detect.ts"
Cohesion: 0.15
Nodes (10): openvino-node, COCO_CLASSES, compile(), detectObjects(), extractFrames(), labelsAbove(), toTensorData(), tracer (+2 more)

### Community 10 - "service/images.ts"
Cohesion: 0.18
Nodes (11): log, sweepAssistantImages(), IMAGE_ROUTE, IMAGE_URL_TTL_SECONDS, ORPHAN_GRACE_MS, S3_ATTRS, sweepOrphanImages(), toDataUrl() (+3 more)

### Community 11 - "fail"
Cohesion: 0.10
Nodes (12): fail(), calls, rows, submit(), calls, accounts, calls, calls (+4 more)

### Community 12 - "guard.ts"
Cohesion: 0.13
Nodes (36): zod, BirthdayRow, birthdayTools(), MONTHS, toView(), cronTools(), detailValue(), findByName() (+28 more)

### Community 13 - "accounts.ts"
Cohesion: 0.15
Nodes (17): google, googleAccounts, AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary, oauthCredentials() (+9 more)

### Community 14 - "schema.ts"
Cohesion: 0.11
Nodes (22): drizzle-orm, cronJobSettings, crons, db, tplink, tplinkDevices, tplinkDeviceType, tplinkInterfaces (+14 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (36): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+28 more)

### Community 16 - "platforms.ts"
Cohesion: 0.06
Nodes (51): platforms, platformStatusChecks, platformStatusEnum, platformTypeEnum, statusPlatform, statusPlatformRoutes, checkPlatformsStatus(), FIXED_URL_PLATFORMS (+43 more)

### Community 17 - "cameras/service/settings.ts"
Cohesion: 0.08
Nodes (49): camerasRoutes, CameraSettingsInput, cameraReplied(), configPatcher(), connect(), redactSecrets(), DvripClient, DvripError (+41 more)

### Community 18 - "ssh.test.ts"
Cohesion: 0.18
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (36): checkTrainLinesAlarm(), MONITORED_LINE_CODES, ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey() (+28 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+33 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.11
Nodes (28): addUsage(), CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE, readWakePreference(), RESUME_WINDOW_MS (+20 more)

### Community 22 - "documents/service/catalog.ts"
Cohesion: 0.23
Nodes (16): documentCollections, documentEntries, documents, answer(), documentsRoutes, assertCollection(), assertPathFree(), createCollection() (+8 more)

### Community 23 - "tuyaRoutes"
Cohesion: 0.13
Nodes (3): tuyaRoutes, handleSensorReport(), SensorService

### Community 24 - "authz.ts"
Cohesion: 0.08
Nodes (32): ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER, AUTH_USERNAME_HEADER, authz, AUTHZ_PLUGIN_NAME (+24 more)

### Community 25 - "createTuyaDb"
Cohesion: 0.09
Nodes (22): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, createTuyaDb(), installFakeDb(), resetFakeDb(), edit (+14 more)

### Community 26 - "recordings.ts"
Cohesion: 0.11
Nodes (24): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+16 more)

### Community 27 - "GmailService"
Cohesion: 0.14
Nodes (11): attachment(), googleRoutes, cleanAccessCodeEmails(), destinationFor(), extractPayslips(), formatEvent(), isNotFound(), toEventBody() (+3 more)

### Community 28 - "useToast"
Cohesion: 0.07
Nodes (63): Button(), Props, Variant, variantClasses, IconButton(), Input(), Props, Modal() (+55 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.13
Nodes (24): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+16 more)

### Community 30 - "documents/index.ts"
Cohesion: 0.18
Nodes (12): FilePreview(), log, browseQuery, CollectionBody, contentQuery, EntryBody, MAX_DOCUMENT_BYTES, PREVIEW_TYPES (+4 more)

### Community 31 - "ErrorBoundary.test.tsx"
Cohesion: 0.10
Nodes (15): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+7 more)

### Community 32 - "router.ts"
Cohesion: 0.09
Nodes (39): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached() (+31 more)

### Community 33 - "files.ts"
Cohesion: 0.17
Nodes (20): browse(), call(), connect(), describePath(), Done, Entry, listEntry(), Listing (+12 more)

### Community 34 - "dash-api.ts"
Cohesion: 0.15
Nodes (9): ApiCall, Handler, malformed(), Reply, calls, Cfg, resourceOptions, routeOptions (+1 more)

### Community 35 - "MeContext.tsx"
Cohesion: 0.09
Nodes (24): Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, isAccessDenied(), PERMISSION_DENIED_MESSAGE (+16 more)

### Community 36 - "eta.test.ts"
Cohesion: 0.21
Nodes (15): PortalVehicle, alongRoute(), decodePolyline(), findNearbyStops(), haversine(), rad(), SAT, SUN (+7 more)

### Community 37 - "voice-assistant/index.test.tsx"
Cohesion: 0.09
Nodes (19): controlledStream(), holdChat(), ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER (+11 more)

### Community 38 - "pulsar/client.ts"
Cohesion: 0.16
Nodes (20): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+12 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "agent.ts"
Cohesion: 0.11
Nodes (19): @openrouter/agent, AssistantSettings, EmitStreamEvent, AssistantAgent, buildInput(), buildInstructions(), DEFAULT_MODEL, guardActionClaims() (+11 more)

### Community 41 - "openinference.ts"
Cohesion: 0.05
Nodes (66): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, httpClientDuration, asArray(), asNumber() (+58 more)

### Community 42 - "service/collect.ts"
Cohesion: 0.10
Nodes (25): DiskUsage(), usageColor(), DiskSnapshot, serverMetrics, serverMetricsSnapshots, serverMetricsSpeedtestSnapshots, DiscoSchema, historyQuery (+17 more)

### Community 43 - "helpers/auth.ts"
Cohesion: 0.11
Nodes (12): authzTestOverride, installTestAuthz(), TEST_USER, saved, url(), envKeys, prev, realSettings (+4 more)

### Community 44 - "service/client.ts"
Cohesion: 0.09
Nodes (23): registerServiceWorker(), COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClient, TpLinkClientOptions, tracer, withSpan() (+15 more)

### Community 45 - "getLogger"
Cohesion: 0.25
Nodes (12): getLogger(), UPLOAD_PREFIX, assertFileName(), isInside(), shellQuote(), EntryRow, FileHit, findCommand() (+4 more)

### Community 46 - "motiva.ts"
Cohesion: 0.13
Nodes (25): LegCard(), LINE_COLORS, NowData, motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse, COMMUTE_LEGS (+17 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.06
Nodes (39): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+31 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.14
Nodes (19): allDayNextDay(), calendarTools(), onEventCalendar(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy() (+11 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (18): CatalogEvent, Clip, dayLabel(), dayRange(), DaySummary, getJson(), HistoryTab(), hourOf() (+10 more)

### Community 50 - "openapi.ts"
Cohesion: 0.13
Nodes (19): author, email, name, url, description, displayName, license, name (+11 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "permissions/index.ts"
Cohesion: 0.17
Nodes (19): LAST_MANAGER, meRoutes, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, createResourceGrant(), createRouteGrant() (+11 more)

### Community 53 - "cameras/index.ts"
Cohesion: 0.09
Nodes (35): EVENT_LABELS, KINDS, cameraCall(), cameraBody, cameraPasswordBody, CameraPasswordInput, cameraSettingsBody, cameraUserBody (+27 more)

### Community 54 - "deviceState.ts"
Cohesion: 0.16
Nodes (20): clamp(), hsvToRgb(), rgbToHex(), rgbToHsv(), MAX_SWITCH_CHANNELS, WORK_MODES, WorkMode, CloudCodes (+12 more)

### Community 55 - "react"
Cohesion: 0.06
Nodes (28): Drawer(), Props, DeviceHistoryChart(), formatTime(), HistoryEntry, CONNECTION_LABEL, RouterStatus, RouterStatusPanel() (+20 more)

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.17
Nodes (20): DEVICE_AS_SENSOR, grantCreatorOrRollback(), SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery (+12 more)

### Community 58 - "TuyaMessageSubscribeWebsocket"
Cohesion: 0.18
Nodes (3): TuyaMessageSubscribeWebsocket, startConnectionSpan(), startTuyaPulsar()

### Community 59 - "NearbyBusMap.tsx"
Cohesion: 0.20
Nodes (17): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+9 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.09
Nodes (15): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+7 more)

### Community 61 - "describe.ts"
Cohesion: 0.14
Nodes (16): DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items, LOG_TYPES (+8 more)

### Community 62 - "NowTab.tsx"
Cohesion: 0.11
Nodes (34): getMotivaTrilhosEdenClient(), BusLines(), DAY_OPTIONS, EXTRA_LINES_KEY, LineCard(), money(), savedExtraLines(), getNearbyBusEdenClient() (+26 more)

### Community 63 - "PlatformFormModal/index.tsx"
Cohesion: 0.16
Nodes (20): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HEALTHY_STATUSES, HistoryModal(), Props, StatusCheck (+12 more)

### Community 64 - "voice.ts"
Cohesion: 0.10
Nodes (14): FAKE_SAMPLE_RATE, FakePort, FakeRecognizer, FakeVoskClient, FakeWorkletNode, installVoiceFakes(), Listener, realMediaDevices (+6 more)

### Community 65 - "NetworkMap.tsx"
Cohesion: 0.09
Nodes (33): along(), Dir, dist(), DOT_R, ends(), Entry, Label, labelFor() (+25 more)

### Community 66 - "cron.ts"
Cohesion: 0.19
Nodes (10): CronJobEntry, jobDefinitions, log, tracer, cacheRequests, cronDuration, cronRuns, meter (+2 more)

### Community 67 - "withSpan"
Cohesion: 0.08
Nodes (29): withSpan(), DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply (+21 more)

### Community 68 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 69 - "safeEnvGet"
Cohesion: 0.09
Nodes (23): cloudflare, node-ssh, bypassToken, cloudflare, CloudflareRules, Classification, classificationSchema, PAYSLIP_SENDERS (+15 more)

### Community 70 - "assistantRoutes"
Cohesion: 0.16
Nodes (7): StoredImage, assistantRoutes, toChatRequest(), ChatRequest, ConversationService, ImageStorage, prefixOf()

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.10
Nodes (28): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-logs, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions (+20 more)

### Community 72 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

### Community 73 - "crons/index.ts"
Cohesion: 0.21
Nodes (8): isEnabled(), jobRegistry, registerCrons(), tracedCronJob(), cronsRoutes, SCHEDULE_LABELS, CronSettingsService, currentUser()

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "service/gmail.ts"
Cohesion: 0.13
Nodes (15): RFC-2047, googleapis, buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader(), SendInput (+7 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.07
Nodes (34): DeviceGrid(), Filter, FILTERS, GridDevice, kindLabel(), rank(), buildTopology(), hexOnly() (+26 more)

### Community 78 - "FakeAudioContext"
Cohesion: 0.17
Nodes (3): FakeAudioContext, FakeBufferSource, node()

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "tplink-db.ts"
Cohesion: 0.09
Nodes (19): createFakeDb(), fake, spawnCalls, fake, GROUPS, readClient, row, USERS (+11 more)

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "status-platform/index.test.tsx"
Cohesion: 0.21
Nodes (8): calls, history(), historyFn(), iso(), now, realRecharts, rows, submit()

### Community 83 - "server/index.test.ts"
Cohesion: 0.12
Nodes (16): MANAGER_ROUTE_KEY, guardedRoutes(), alarmServer, envKeys, gaxios, log, once, pulsar (+8 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.17
Nodes (11): AssistantImage, MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted (+3 more)

### Community 86 - "documents/index.test.tsx"
Cohesion: 0.11
Nodes (16): button(), calls, cancel(), click(), collections, confirmWith(), entries, expand() (+8 more)

### Community 87 - "wakeWord.ts"
Cohesion: 0.22
Nodes (10): isWakePhrase(), loadModel(), MODEL_URL, startWakeWord(), WAKE_COOLDOWN_MS, WAKE_PHRASES, WakeWordEngine, WASM_URL (+2 more)

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "tools/documents.ts"
Cohesion: 0.31
Nodes (10): account, attachmentIndex, documentTools(), extensionOf(), knownFolder(), knownFolders(), mailbox(), messageId (+2 more)

### Community 91 - "Toast.tsx"
Cohesion: 0.10
Nodes (24): ConfirmDialog(), ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmProvider(), ConfirmState, DEFAULT_STATE, useConfirmState() (+16 more)

### Community 92 - "train-status/index.test.tsx"
Cohesion: 0.16
Nodes (11): fakeRecharts(), history, realRecharts, speedtest, calls, history(), historyFn(), iso() (+3 more)

### Community 93 - "microphone.ts"
Cohesion: 0.13
Nodes (19): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, Microphone, openDevice() (+11 more)

### Community 94 - "NearbyBusMap.test.tsx"
Cohesion: 0.18
Nodes (10): appended, created, fakeGoogle(), idleCallbacks, imported, markers, paths, point() (+2 more)

### Community 95 - "gotify.ts"
Cohesion: 0.29
Nodes (7): authentikRoutes, loginFailedBody, generateMessage(), notifyGotify(), sendGotifyMessage(), gotify, sent

### Community 96 - "network.ts"
Cohesion: 0.12
Nodes (19): discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer (+11 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, assistant:model, assistant:voices, build:web, camera:model, db:studio, db:sync, dev (+4 more)

### Community 99 - "pulsar/index.test.ts"
Cohesion: 0.16
Nodes (10): ws, key(), encrypt(), FakeWebSocket, installFakeWs(), frame(), make(), frame() (+2 more)

### Community 102 - "ServerMetricsService"
Cohesion: 0.29
Nodes (3): serverMetricsRoutes, parseUnitValue(), ServerMetricsService

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.06
Nodes (52): Content(), DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, useGlobalDrawer(), DASHBOARD_LIST, initialsOf() (+44 more)

### Community 105 - "SensorHistoryChart.tsx"
Cohesion: 0.12
Nodes (24): formatTime(), MemoryChart(), Point, formatTime(), NetworkChart(), Point, formatTime(), Point (+16 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "pulsar/index.ts"
Cohesion: 0.29
Nodes (7): pulsarEvents, PulsarMessage, log, recordError(), recordEvent(), REGIONS, tracer

### Community 108 - "cameras/service/devices.ts"
Cohesion: 0.10
Nodes (22): cameraDevices, cameraRecordings, camerasSchema, presetThumbnails, NetworkSettingsInput, ALARM_CONFIGS, ALARM_SERVER_PORT, EVENT_LABELS (+14 more)

### Community 109 - "DatePicker.tsx"
Cohesion: 0.39
Nodes (8): DatePicker(), iso(), MONTHS, pad(), parse(), Props, show(), WEEKDAYS

### Community 110 - "Development Workflow"
Cohesion: 0.20
Nodes (10): 1. Explore before you build, 2. Database changes, 3. Service layer, 4. HTTP routes, 5. Dashboard UI, 6. Naming & language, 7. Verification, Checklist (+2 more)

### Community 111 - "Integra — Complete Overview"
Cohesion: 0.13
Nodes (15): CLI / Runtime Flags, Conventions, Cron safety, Database Schema, Development Commands, Directory Structure, Execution Flow, Instrumentation (+7 more)

### Community 112 - "Tuya"
Cohesion: 0.18
Nodes (11): Cloud API quirks — `service/cloud/client.ts`, History, How it works, HTTP API, Normalization, Pulsar (real-time push), Reacting to a change from other code, Reading back after a command (+3 more)

### Community 113 - "graphify reference: extra exports and benchmark"
Cohesion: 0.22
Nodes (8): graphify reference: extra exports and benchmark, Step 6b - Wiki (only if --wiki flag), Step 7 - Neo4j export (only if --neo4j or --neo4j-push flag), Step 7a - FalkorDB export (only if --falkordb or --falkordb-push flag), Step 7b - SVG export (only if --svg flag), Step 7c - GraphML export (only if --graphml flag), Step 7d - MCP server (only if --mcp flag), Step 8 - Token reduction benchmark (only if total_words > 5000)

### Community 114 - "agent.test.ts"
Cohesion: 0.09
Nodes (13): StreamEvent, FAREWELL, FAREWELL_OR_FILLER, FAREWELL_PHRASES, FILLERS, isFarewell(), FakeOpenRouter, Message (+5 more)

### Community 116 - "`server/shared/` — cross-module services"
Cohesion: 0.25
Nodes (8): `loginInAuthentik(clientId: string): Promise<{ access_token: string }>` — `authentik.ts`, `redisGet(key)` / `redisSet(key, value)` — `cache.ts`, `runSshCommand(command, attributes?)` — `ssh.ts`, `safeEnvGet(keyName: string): string` — `server/safeEnvGet.ts`, `sendGotifyMessage(message: string): Promise<void>` — `gotify.ts`, `server/shared/` — cross-module services, Shared Utilities, What moved elsewhere

### Community 117 - "elevenlabs-voices.ts"
Cohesion: 0.29
Nodes (5): AccountVoice, [command, ...args], describe(), LibraryVoice, listVoices()

### Community 118 - "discovery.test.ts"
Cohesion: 0.28
Nodes (4): cam(), FakeSocket, reply(), sent

### Community 119 - "check-coverage.ts"
Cohesion: 0.25
Nodes (7): covered, LINE_COVERAGE_EXEMPT, missing, partial, problems, staleExempt, uncovered

### Community 120 - "handler.ts"
Cohesion: 0.31
Nodes (9): TuyaStatusEntry, cloudStatusToSwitchState(), fullStatusByDevice, handleDeviceReport(), handleOnlineChange(), handlePulsarMessage(), mergedStatus(), tracer (+1 more)

### Community 121 - "state.ts"
Cohesion: 0.11
Nodes (13): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, TuyaEventBus, tuyaEvents, Device (+5 more)

### Community 122 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 123 - "instrumentGaxios.ts"
Cohesion: 0.21
Nodes (9): headerAttributes(), instrumentGaxios(), patch(), recordBody(), serializeBody(), cjs, classes, originals (+1 more)

### Community 125 - "sensors.ts"
Cohesion: 0.13
Nodes (14): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+6 more)

### Community 126 - "Cameras (Xiongmai / iCSee)"
Cohesion: 0.17
Nodes (11): Authenticated reads (DVRIP, TCP 34567), Camera alarms (TCP 15002), Cameras (Xiongmai / iCSee), Discovery (no password), Image, motion, recording, presets and SD card (writes), Network requirement for discovery: the container must be on the cameras' LAN, Network settings (writes), Reboot (write, not exercised against a real camera yet) (+3 more)

### Community 127 - "Configuration"
Cohesion: 0.33
Nodes (6): Authentication (Authentik forwardAuth), Configuration, Core, Frontend source maps (startup / deploy only), Per-module, Runtime flags

### Community 128 - "Environment"
Cohesion: 0.40
Nodes (5): Code Quality, Environment, Project Conventions, Quick Start, Requirements

### Community 129 - "graphify reference: query, path, explain"
Cohesion: 0.33
Nodes (5): For /graphify explain, For /graphify path, graphify reference: query, path, explain, Step 0 — Constrained query expansion (REQUIRED before traversal), Step 1 — Traversal

### Community 130 - "instrumentDb.ts"
Cohesion: 0.29
Nodes (7): instrumentDb(), parseStatement(), runTraced(), traceQuery(), dbDuration, makeClient(), makeQuery()

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "tplink/service/devices.ts"
Cohesion: 0.25
Nodes (10): DeviceInput, DeviceInterfaceInput, DeviceType, arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer() (+2 more)

### Community 133 - "documents/documents.test.ts"
Cohesion: 0.16
Nodes (10): fakeRemote(), Node, sampleTree(), body, fake, remote, restoreAuthz, file (+2 more)

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.12
Nodes (20): AssistantMessage, VoiceAssistantValue, MessageProps, assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction (+12 more)

### Community 136 - "Example: Authentik Login Failed"
Cohesion: 0.40
Nodes (5): Creating a New Module, Example: Authentik Login Failed, How It Works, Modules, Structure

### Community 137 - "build-web.ts"
Cohesion: 0.50
Nodes (4): bun-plugin-tailwind, BundledSourceMap, collectSourceMaps(), rewriteSourceMap()

### Community 138 - "Architecture"
Cohesion: 0.50
Nodes (4): Architecture, Directory Structure, High-Level Flow, Key Concepts

### Community 139 - "graphify reference: add a URL and watch a folder"
Cohesion: 0.50
Nodes (3): For /graphify add, For --watch, graphify reference: add a URL and watch a folder

### Community 140 - "graphify reference: commit hook and native CLAUDE.md integration"
Cohesion: 0.50
Nodes (3): For git commit hook, For native CLAUDE.md integration, graphify reference: commit hook and native CLAUDE.md integration

### Community 141 - "graphify reference: incremental update and cluster-only"
Cohesion: 0.50
Nodes (3): For --cluster-only, For --update (incremental re-extraction), graphify reference: incremental update and cluster-only

### Community 142 - "assistant/index.ts"
Cohesion: 0.15
Nodes (19): log, toSummary(), VOSK_MODEL_FILE, voskAssetRoutes, AssistantConfig, ChatBody, ChatReply, ConversationDetail (+11 more)

### Community 143 - "chatStream.ts"
Cohesion: 0.29
Nodes (5): ChatRequestBody, streamChat(), frame(), REPLY, sent

### Community 145 - "live.ts"
Cohesion: 0.12
Nodes (17): CameraInput, CameraDeviceService, cameraLiveStream(), cameraSnapshot(), ensureGo2rtc(), RTSP_PORT, tracer, waitUntilReady() (+9 more)

### Community 155 - "tuya-tools.test.ts"
Cohesion: 0.18
Nodes (9): Preset, base, hidden, lamp, offline, ON, plug, preset (+1 more)

### Community 156 - "service/index.ts"
Cohesion: 0.09
Nodes (31): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers, Catalog, GrantStatus (+23 more)

### Community 157 - "train-status.test.ts"
Cohesion: 0.12
Nodes (15): trainStatusRoutes, checkTrainLinesStatus(), FailureSummary, TrainLineStatus, newestFirst(), TrainStatusService, buildSegments(), StatusCheck (+7 more)

### Community 158 - "DeviceTab.test.tsx"
Cohesion: 0.13
Nodes (11): calls, frente, groups, info, ITEMS, rebootReply, recordings, render() (+3 more)

### Community 159 - "birthday/index.tsx"
Cohesion: 0.08
Nodes (22): getBirthdayEdenClient(), EventFormModal(), EventFormValues, birthdayDashboard, EventRow, MONTHS, WEEKDAYS, birthday (+14 more)

### Community 160 - "eta.ts"
Cohesion: 0.10
Nodes (37): nearbyBusRoutes, Arrival, CATALOG_URL, DayType, DEFAULT_SPEED_KMH, MAX_ARRIVALS, NEARBY_BUS_LINES, NearbyStop (+29 more)

### Community 161 - "syncSettings"
Cohesion: 0.36
Nodes (6): syncTpLinkData(), getCircuitBreakerState(), recordSuccess(), shouldThrottle(), checkMissingReservations(), syncSettings()

### Community 162 - "tuya/index.test.ts"
Cohesion: 0.25
Nodes (4): grant(), { installFakeDb }, restores, spies

### Community 163 - "train-status/model.ts"
Cohesion: 0.17
Nodes (13): Card(), Props, STATUS_DOT, STATUS_LABEL, HEALTHY_STATUSES, Props, StatusCheck, StatusSegment (+5 more)

### Community 164 - "instrumentLogger.ts"
Cohesion: 0.21
Nodes (8): LogAttrs, logWarn(), setupLoggerProvider(), CircuitBreakerState, CONFIG, errorStates, log, recordError()

### Community 165 - "calendarReminders.ts"
Cohesion: 0.17
Nodes (19): endOfTodayISO(), formatEventMessage(), formatSaoPaulo(), getPending(), NON_EVENTS, PendingReminder, scheduleCalendarMessages(), sendScheduledMessages() (+11 more)

### Community 166 - "NowTab.test.tsx"
Cohesion: 0.38
Nodes (6): base(), calls, legs, line(), r, stop()

### Community 168 - "logError"
Cohesion: 0.11
Nodes (23): DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), logError(), logInfo(), catalogAllSegments() (+15 more)

### Community 169 - "helpers.ts"
Cohesion: 0.06
Nodes (31): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, trash(), row (+23 more)

### Community 170 - "LineDiagram.test.tsx"
Cohesion: 0.47
Nodes (5): calls, lines(), r, reset(), st()

### Community 171 - "server/index.ts"
Cohesion: 0.13
Nodes (15): elysia, @elysia/static, builtAssets(), app, devOverrideWarning, server, cloudflareRoutes, checkIfIsValid (+7 more)

### Community 173 - "tuya/service/devices.ts"
Cohesion: 0.17
Nodes (13): DeviceCommand, DeviceState, getDeviceDetail(), getDevicesMacs(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands(), unwrap() (+5 more)

### Community 175 - "tools/gmail.ts"
Cohesion: 0.42
Nodes (6): defaultAccount(), gmailTools(), messageAccount(), NO_ACCOUNT, requireScope(), resolveLabel()

### Community 177 - "RecordingsList.test.tsx"
Cohesion: 0.20
Nodes (7): calls, camera, interval, LIST, prepare(), show(), states

### Community 180 - "BusLines.test.tsx"
Cohesion: 0.52
Nodes (6): calls, catalog, defaults(), lookup(), overview(), reply

### Community 181 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 182 - "Documents"
Cohesion: 0.40
Nodes (5): Concepts, Documents, Files, Search, Setup

### Community 188 - "transport/index.tsx"
Cohesion: 0.11
Nodes (21): Props, SegmentedControl(), eta(), LineDiagram(), shortName(), STATUS_STYLE, EmtuTab(), getTrainStatusEdenClient() (+13 more)

## Knowledge Gaps
- **1233 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1228 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1563 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `@testing-library/react`, `tuya/index.tsx`, `renderWithProviders`, `fail`, `package.json`, `VoiceAssistantContext/index.tsx`, `useToast`, `StatusHistory/index.tsx`, `documents/index.ts`, `birthday/index.tsx`, `ErrorBoundary.test.tsx`, `DeviceTab.test.tsx`, `dash-api.ts`, `MeContext.tsx`, `train-status/model.ts`, `voice-assistant/index.test.tsx`, `NowTab.test.tsx`, `service/collect.ts`, `LineDiagram.test.tsx`, `motiva.ts`, `voice-assistant/index.tsx`, `HistoryTab.tsx`, `RecordingsList.test.tsx`, `BusLines.test.tsx`, `NearbyBusMap.tsx`, `transport/index.tsx`, `NowTab.tsx`, `PlatformFormModal/index.tsx`, `NetworkMap.tsx`, `provider.test.tsx`, `LineSearch.test.tsx`, `Topology/index.tsx`, `TypedText.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `documents/index.test.tsx`, `Toast.tsx`, `train-status/index.test.tsx`, `NearbyBusMap.test.tsx`, `GlobalDrawerContext/index.tsx`, `SensorHistoryChart.tsx`, `DatePicker.tsx`, `nearby-bus/index.test.tsx`?**
  _High betweenness centrality (0.276) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `google/index.ts`, `assistant/index.ts`, `package.json`, `platforms.ts`, `documents/index.ts`, `birthday/index.tsx`, `eta.ts`, `calendarReminders.ts`, `agent.ts`, `service/collect.ts`, `server/index.ts`, `motiva.ts`, `tools/gmail.ts`, `service/calendar.ts`, `permissions/index.ts`, `cameras/index.ts`, `tuya/index.ts`, `tplink/index.ts`, `safeEnvGet`, `crons/index.ts`, `service/gmail.ts`, `tools/documents.ts`, `gotify.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `tplink/service/devices.ts`, `service/conversation.ts`, `accounts.ts`, `package.json`, `platforms.ts`, `cameras/service/settings.ts`, `documents/service/catalog.ts`, `authz.ts`, `service/index.ts`, `train-status.test.ts`, `birthday/index.tsx`, `router.ts`, `logError`, `service/collect.ts`, `tuya/service/devices.ts`, `cameras/index.ts`, `safeEnvGet`, `network.ts`, `cameras/service/devices.ts`, `state.ts`, `sensors.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1233 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0841799709724238 - nodes in this community are weakly interconnected._
- **Should `train-status/service/fetchers/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14962121212121213 - nodes in this community are weakly interconnected._
- **Should `cloud/client.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._