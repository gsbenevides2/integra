# Graph Report - integra  (2026-12-26)

## Corpus Check
- 581 files · ~300,274 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3830 nodes · 9323 edges · 185 communities (166 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 216 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `82aa24f2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- google/index.ts
- train-status/model.ts
- tuya/service/devices.ts
- instrumentFrontend.ts
- sourceMaps.ts
- @testing-library/react
- tuya/component/DeviceDrawerContent/index.tsx
- dash-api.ts
- instrumentLogger.ts
- train-status/index.tsx
- useToast
- guard.ts
- accounts.ts
- schema.ts
- package.json
- status-platform/service/fetchers/index.ts
- camerasRoutes
- safeEnvGet
- service/alarm.ts
- dependencies
- VoiceAssistantContext/index.tsx
- permissions/index.test.tsx
- tuyaRoutes
- authz.ts
- tuya/index.test.ts
- recordings.ts
- GmailService
- permissions/index.tsx
- StatusHistory/index.tsx
- voice.ts
- ErrorBoundary.test.tsx
- router.ts
- recordSpanError
- tuya-tools.test.ts
- agent.ts
- assistant/index.ts
- assistant/index.test.ts
- pulsar/index.ts
- sw.test.ts
- assistantRoutes
- openinference.ts
- ServerMetricsService
- helpers/auth.ts
- TpLinkClient
- withSpan
- motiva.ts
- react
- service/calendar.ts
- HistoryTab.tsx
- elysia
- devDependencies
- service/index.ts
- cameras/index.ts
- deviceState.ts
- LiveVideo.test.tsx
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- renderWithProviders
- birthday.test.ts
- tplink/index.ts
- describe.ts
- NearbyBusMap.tsx
- Toast.tsx
- voice-assistant/index.test.tsx
- provider.test.tsx
- service/client.ts
- dvrip.ts
- server/index.ts
- ResourceType
- public-render.tsx
- instrumentHttpServer.ts
- nearby-bus/index.tsx
- tuya/index.tsx
- compilerOptions
- service/gmail.ts
- Topology/index.tsx
- NetworkMap.tsx
- permissions/index.ts
- Backend
- cameras/service/devices.ts
- TypedText.tsx
- status-platform/index.test.tsx
- emtu.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- jobs.test.ts
- MeContext.tsx
- Routes
- What You Must Do When Invoked
- users.ts
- alarms.ts
- network.ts
- transcriber.ts
- NearbyBusMap.test.tsx
- handler.ts
- syncSettings
- Ciclo de uma rodada
- scripts
- cron.ts
- stacking.test.ts
- public/index.tsx
- Triggers
- server-metrics/index.tsx
- SensorHistoryChart.tsx
- Flow
- routerTelemetry.ts
- platforms.ts
- DatePicker.tsx
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- server/index.test.ts
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- StatusPlatformService
- state.ts
- nearby-bus/index.test.tsx
- EventsTab.tsx
- microphone.ts
- speechStream.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- eta.test.ts
- Integra
- cameras/service/settings.ts
- TrainLineStatus
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- BusLines.test.tsx
- chatStream.test.ts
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
- GlobalDrawerContext/index.tsx
- tplink-db.ts
- train-status.test.ts
- DeviceTab.test.tsx
- NowTab.tsx
- eta.ts
- server-metrics.test.ts
- HistoryService
- LineSearch.test.tsx
- status-platform.test.ts
- gotify.ts
- lines.ts
- FakeAudioContext
- BusLines.tsx
- detect.ts
- instrumentDb.ts
- cloudflare/index.test.ts
- LineDiagram.tsx
- FailureHistory.tsx
- db/auth.ts
- cloudflareSpeedtest.ts
- NowTab.test.tsx
- public/index.test.tsx
- TuyaEventBus
- HistoryTab.test.tsx
- crons.test.ts
- router.test.ts
- version.ts
- google.ts
- StationSearch.test.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 171 edges
2. `useToast()` - 91 edges
3. `@testing-library/react` - 72 edges
4. `withSpan()` - 51 edges
5. `camerasRoutes` - 42 edges
6. `safeEnvGet()` - 40 edges
7. `fail()` - 37 edges
8. `tuyaRoutes` - 34 edges
9. `zod` - 33 edges
10. `Button()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `make()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/client.test.ts → server/modules/cameras/service/recordings.ts
- `frame()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/client.test.ts → server/modules/cameras/service/recordings.ts
- `frame()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/index.test.ts → server/modules/cameras/service/recordings.ts
- `mk()` --calls--> `TpLinkClient`  [EXTRACTED]
  test/server/modules/tplink/service/client.test.ts → server/modules/tplink/service/client.ts
- `Ask()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx

## Import Cycles
- None detected.

## Communities (185 total, 19 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.07
Nodes (51): CameraCard(), getCamerasEdenClient(), CameraDescription, cameras(), DeviceTab(), Dialog, DIALOG_TITLES, ImportButton() (+43 more)

### Community 1 - "google/index.ts"
Cohesion: 0.21
Nodes (12): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+4 more)

### Community 2 - "train-status/model.ts"
Cohesion: 0.13
Nodes (28): happy-dom, FailureSummary, ProcessedTrainLine, TRAIN_LINES, TrainCompany, TrainLineData, CCRResponse, fetchCCRLines() (+20 more)

### Community 3 - "tuya/service/devices.ts"
Cohesion: 0.13
Nodes (18): @tuya/tuya-connector-nodejs, DATA_CENTERS, getDeviceDetail(), getDevicesMacs(), getDevicesStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice (+10 more)

### Community 4 - "instrumentFrontend.ts"
Cohesion: 0.18
Nodes (13): fetchRumConfig(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), @openobserve/browser-logs, @opentelemetry/instrumentation-document-load, @opentelemetry/instrumentation-user-interaction (+5 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.14
Nodes (21): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+13 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.07
Nodes (39): @testing-library/react, Call, fail(), Handler, mockTuyaFetch(), btn(), device(), field() (+31 more)

### Community 7 - "tuya/component/DeviceDrawerContent/index.tsx"
Cohesion: 0.09
Nodes (48): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), Props, Switch() (+40 more)

### Community 8 - "dash-api.ts"
Cohesion: 0.06
Nodes (32): ApiCall, fail(), fakeRecharts(), Handler, Reply, useApi(), calls, rows (+24 more)

### Community 9 - "instrumentLogger.ts"
Cohesion: 0.07
Nodes (38): DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), getLogger(), LogAttrs, logError() (+30 more)

### Community 10 - "train-status/index.tsx"
Cohesion: 0.17
Nodes (15): getTrainStatusEdenClient(), Card(), Props, STATUS_DOT, STATUS_LABEL, CardSkeleton(), HEALTHY_STATUSES, HistoryModal() (+7 more)

### Community 11 - "useToast"
Cohesion: 0.06
Nodes (52): ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmState, DEFAULT_STATE, useConfirm(), useConfirmState(), useToast() (+44 more)

### Community 12 - "guard.ts"
Cohesion: 0.12
Nodes (40): zod, EmitStreamEvent, BirthdayRow, MONTHS, cronTools(), defaultAccount(), gmailTools(), requireScope() (+32 more)

### Community 13 - "accounts.ts"
Cohesion: 0.18
Nodes (15): AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary, oauthCredentials(), redirectUri(), ALL_SCOPES (+7 more)

### Community 14 - "schema.ts"
Cohesion: 0.07
Nodes (33): DiskUsage(), usageColor(), cloudflare, drizzle-kit, drizzle-orm, bypassToken, cloudflare, cronJobSettings (+25 more)

### Community 15 - "package.json"
Cohesion: 0.07
Nodes (34): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+26 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "camerasRoutes"
Cohesion: 0.11
Nodes (24): camerasRoutes, CameraInput, CameraDeviceService, cameraReplied(), configPatcher(), connect(), DvripClient, captureThumbnail() (+16 more)

### Community 18 - "safeEnvGet"
Cohesion: 0.06
Nodes (35): node-ssh, cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), cameraSnapshot() (+27 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (36): checkTrainLinesAlarm(), MONITORED_LINE_CODES, ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey() (+28 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+33 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.12
Nodes (28): AssistantImage, addUsage(), AssistantMessage, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE (+20 more)

### Community 22 - "permissions/index.test.tsx"
Cohesion: 0.11
Nodes (16): malformed(), renderWithMe(), Providers(), renderProvider(), calls, Cfg, renderLoaded(), resourceOptions (+8 more)

### Community 23 - "tuyaRoutes"
Cohesion: 0.10
Nodes (4): tuyaRoutes, PresetService, handleSensorReport(), SensorService

### Community 24 - "authz.ts"
Cohesion: 0.08
Nodes (34): ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER, AUTH_USERNAME_HEADER, authz, AUTHZ_PLUGIN_NAME (+26 more)

### Community 25 - "tuya/index.test.ts"
Cohesion: 0.07
Nodes (29): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, createTuyaDb(), installFakeDb(), resetFakeDb(), last() (+21 more)

### Community 26 - "recordings.ts"
Cohesion: 0.11
Nodes (25): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, key(), prepareRecording(), prune() (+17 more)

### Community 27 - "GmailService"
Cohesion: 0.18
Nodes (6): googleRoutes, cleanAccessCodeEmails(), extractPayslips(), findHeader(), GmailService, summarize()

### Community 28 - "permissions/index.tsx"
Cohesion: 0.11
Nodes (20): getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants, isResourceFullyGranted(), KIND_LABELS, matchesSearch() (+12 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.13
Nodes (24): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+16 more)

### Community 30 - "voice.ts"
Cohesion: 0.10
Nodes (14): FAKE_SAMPLE_RATE, FakePort, FakeRecognizer, FakeVoskClient, FakeWorkletNode, installVoiceFakes(), Listener, realMediaDevices (+6 more)

### Community 31 - "ErrorBoundary.test.tsx"
Cohesion: 0.11
Nodes (15): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+7 more)

### Community 32 - "router.ts"
Cohesion: 0.09
Nodes (37): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached() (+29 more)

### Community 33 - "recordSpanError"
Cohesion: 0.21
Nodes (10): headerAttributes(), instrumentGaxios(), patch(), recordBody(), serializeBody(), recordSpanError(), cjs, classes (+2 more)

### Community 34 - "tuya-tools.test.ts"
Cohesion: 0.08
Nodes (24): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+16 more)

### Community 35 - "agent.ts"
Cohesion: 0.10
Nodes (21): @openrouter/agent, logWarn(), AssistantAgent, buildInput(), buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage (+13 more)

### Community 36 - "assistant/index.ts"
Cohesion: 0.08
Nodes (30): ChatRequestBody, assistantUserSettings, log, toSummary(), VOSK_MODEL_FILE, AssistantConfig, AssistantSettings, ChatBody (+22 more)

### Community 37 - "assistant/index.test.ts"
Cohesion: 0.07
Nodes (25): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, row, spies (+17 more)

### Community 38 - "pulsar/index.ts"
Cohesion: 0.06
Nodes (37): ws, IConfig, LoggerLevel, TuyaMessageSubscribeWebsocket, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD (+29 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "assistantRoutes"
Cohesion: 0.17
Nodes (7): StoredImage, assistantRoutes, toChatRequest(), ChatRequest, ConversationService, ImageStorage, prefixOf()

### Community 41 - "openinference.ts"
Cohesion: 0.11
Nodes (41): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, asArray(), asNumber(), asObject() (+33 more)

### Community 42 - "ServerMetricsService"
Cohesion: 0.21
Nodes (6): serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), parseUnitValue(), ServerMetricsService, runSshCommand()

### Community 43 - "helpers/auth.ts"
Cohesion: 0.11
Nodes (12): authzTestOverride, installTestAuthz(), TEST_USER, saved, url(), realService, restoreAuthz, service (+4 more)

### Community 44 - "TpLinkClient"
Cohesion: 0.24
Nodes (4): TpLinkClient, withSpan(), getRouterClient(), getStatus()

### Community 45 - "withSpan"
Cohesion: 0.09
Nodes (25): withSpan(), acquireElevenLabsSlot(), AudioService, DEFAULT_ELEVENLABS_MODEL, DEFAULT_TTS_MODEL, DEFAULT_VOICE, ELEVENLABS_API_URL, ELEVENLABS_OUTPUT_FORMAT (+17 more)

### Community 46 - "motiva.ts"
Cohesion: 0.17
Nodes (20): motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse, COMMUTE_LEGS, CommuteLeg, LineDepartures, MotivaLine (+12 more)

### Community 47 - "react"
Cohesion: 0.08
Nodes (30): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+22 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.13
Nodes (21): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy(), BRAZILIAN_HOLIDAYS_CALENDAR_ID (+13 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.12
Nodes (19): CatalogEvent, Clip, dayLabel(), dayRange(), DaySummary, getJson(), HistoryTab(), hourOf() (+11 more)

### Community 50 - "elysia"
Cohesion: 0.12
Nodes (20): author, email, name, url, description, displayName, license, name (+12 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "service/index.ts"
Cohesion: 0.13
Nodes (25): createResourceGrant(), createRouteGrant(), GrantStatus, listResourceGrantRows(), listResources(), listRouteGrantRows(), listUserGrants(), loadCatalog() (+17 more)

### Community 53 - "cameras/index.ts"
Cohesion: 0.12
Nodes (29): cameraCall(), cameraBody, cameraPasswordBody, cameraSettingsBody, cameraUserBody, cameraUserUpdateBody, catalogFileQuery, eventsQuery (+21 more)

### Community 54 - "deviceState.ts"
Cohesion: 0.16
Nodes (20): clamp(), hexToRgb(), hsvToRgb(), rgbToHex(), rgbToHsv(), MAX_SWITCH_CHANNELS, percentToRaw(), WORK_MODES (+12 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.19
Nodes (17): DEVICE_AS_SENSOR, grantCreatorOrRollback(), SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery (+9 more)

### Community 58 - "renderWithProviders"
Cohesion: 0.08
Nodes (19): renderWithProviders(), calls, reply(), summary(), calls, camera, interval, LIST (+11 more)

### Community 59 - "birthday.test.ts"
Cohesion: 0.15
Nodes (13): birthday, birthdayEvents, birthdayTools(), toView(), birthdayRoutes, NOT_FOUND, sendBirthdayMessage(), EventBody (+5 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.10
Nodes (11): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+3 more)

### Community 61 - "describe.ts"
Cohesion: 0.14
Nodes (16): DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items, LOG_TYPES (+8 more)

### Community 62 - "NearbyBusMap.tsx"
Cohesion: 0.21
Nodes (16): etaLabel(), dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES (+8 more)

### Community 63 - "Toast.tsx"
Cohesion: 0.11
Nodes (29): typeClasses, typeIcons, Toast, ToastAction, ToastContext, ToastContextValue, ToastType, getStatusPlatformEdenClient() (+21 more)

### Community 64 - "voice-assistant/index.test.tsx"
Cohesion: 0.09
Nodes (19): controlledStream(), holdChat(), ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER (+11 more)

### Community 65 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 66 - "service/client.ts"
Cohesion: 0.18
Nodes (16): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClientOptions, tracer, aesDecrypt(), aesEncrypt(), md5Hex() (+8 more)

### Community 67 - "dvrip.ts"
Cohesion: 0.13
Nodes (20): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_NO_FILE (+12 more)

### Community 68 - "server/index.ts"
Cohesion: 0.23
Nodes (8): @elysia/static, builtAssets(), app, devOverrideWarning, server, voskAssetRoutes, cloudflareRoutes, CloudflareRules

### Community 69 - "ResourceType"
Cohesion: 0.47
Nodes (6): Catalog, ResourceGrantRow, ResourceGrantView, ResourceOption, ResourceAction, ResourceType

### Community 70 - "public-render.tsx"
Cohesion: 0.13
Nodes (12): ConfirmDialog(), ConfirmProvider(), ToastContainer(), ToastProvider(), calls, lines(), r, reset() (+4 more)

### Community 71 - "instrumentHttpServer.ts"
Cohesion: 0.16
Nodes (15): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions, elysiaOtel, appResource, SERVICE_NAME (+7 more)

### Community 72 - "nearby-bus/index.tsx"
Cohesion: 0.15
Nodes (22): LineCard(), money(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), lineColor(), placeName(), streetName() (+14 more)

### Community 73 - "tuya/index.tsx"
Cohesion: 0.08
Nodes (44): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+36 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "service/gmail.ts"
Cohesion: 0.13
Nodes (15): RFC-2047, googleapis, buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader(), SendInput (+7 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.07
Nodes (34): DeviceGrid(), Filter, FILTERS, GridDevice, kindLabel(), rank(), buildTopology(), hexOnly() (+26 more)

### Community 77 - "NetworkMap.tsx"
Cohesion: 0.09
Nodes (33): along(), Dir, dist(), DOT_R, ends(), Entry, Label, labelFor() (+25 more)

### Community 78 - "permissions/index.ts"
Cohesion: 0.18
Nodes (16): LAST_MANAGER, meRoutes, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, deleteResourceGrant(), deleteRouteGrant() (+8 more)

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "cameras/service/devices.ts"
Cohesion: 0.11
Nodes (21): NetworkSettingsInput, ipToHex(), blockedUntil, CONFIG_ITEMS, inFlight, LOGIN_BLOCK_MS, tracer, arrayBufferToHex() (+13 more)

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "status-platform/index.test.tsx"
Cohesion: 0.21
Nodes (8): calls, history(), historyFn(), iso(), now, realRecharts, rows, submit()

### Community 83 - "emtu.ts"
Cohesion: 0.18
Nodes (16): nearbyBusRoutes, CATALOG_URL, LINE_CODE, NEARBY_BUS_LINES, cache, fetchAllLines(), fetchLineCatalog(), fetchPortalLine() (+8 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "jobs.test.ts"
Cohesion: 0.11
Nodes (15): Classification, classificationSchema, destinationFor(), PAYSLIP_SENDERS, ChatCompletionResponse, MessageContent, label(), chatCalls (+7 more)

### Community 87 - "MeContext.tsx"
Cohesion: 0.20
Nodes (13): Content(), initialsOf(), Me, MeContext, MeContextValue, MeStatus, ResourceGrant, useMe() (+5 more)

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "users.ts"
Cohesion: 0.20
Nodes (17): CameraPasswordInput, CameraUserInput, CameraUserUpdateInput, redactSecrets(), DvripError, sofiaHash(), addUser(), CameraGroup (+9 more)

### Community 91 - "alarms.ts"
Cohesion: 0.21
Nodes (11): ALARM_CONFIGS, ALARM_SERVER_PORT, EVENT_LABELS, extractMessages(), forwardAlarm(), handleAlarm(), log, MAX_BUFFER (+3 more)

### Community 92 - "network.ts"
Cohesion: 0.08
Nodes (36): tplinkDevices, tplinkInterfaces, discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply() (+28 more)

### Community 93 - "transcriber.ts"
Cohesion: 0.24
Nodes (10): Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript(), downsample() (+2 more)

### Community 94 - "NearbyBusMap.test.tsx"
Cohesion: 0.18
Nodes (10): appended, created, fakeGoogle(), idleCallbacks, imported, markers, paths, point() (+2 more)

### Community 95 - "handler.ts"
Cohesion: 0.13
Nodes (14): DeviceCommand, getDeviceStatus(), TuyaStatusEntry, cloudStatusToDeviceState(), cloudStatusToSwitchState(), toPercent(), DeviceService, fullStatusByDevice (+6 more)

### Community 96 - "syncSettings"
Cohesion: 0.13
Nodes (16): cacheRequests, cronDuration, cronRuns, httpClientDuration, meter, pulsarEvents, CircuitBreakerState, CONFIG (+8 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, assistant:model, assistant:voices, build:web, camera:model, db:studio, db:sync, dev (+4 more)

### Community 99 - "cron.ts"
Cohesion: 0.10
Nodes (20): CronJobEntry, isEnabled(), jobDefinitions, jobRegistry, log, registerCrons(), tracedCronJob(), tracer (+12 more)

### Community 102 - "public/index.tsx"
Cohesion: 0.17
Nodes (6): ensureCloudflareBypass(), MeProvider(), root, registerServiceWorker(), nav, original

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "server-metrics/index.tsx"
Cohesion: 0.13
Nodes (16): getServerMetricsEdenClient(), formatTime(), MemoryChart(), Point, formatTime(), NetworkChart(), Point, formatTime() (+8 more)

### Community 105 - "SensorHistoryChart.tsx"
Cohesion: 0.25
Nodes (15): formatTime(), isConnected(), Point, RouterStatusChart(), bucketCount(), downsample(), evenTicks(), formatTime() (+7 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "routerTelemetry.ts"
Cohesion: 0.22
Nodes (13): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, buildSnapshotAttributes(), countDevicesByInterface(), getRouterTelemetryPipeline(), reportRouterSnapshot(), ROUTER_OTLP_ENDPOINT_ENV, ROUTER_OTLP_HEADERS_ENV (+5 more)

### Community 108 - "platforms.ts"
Cohesion: 0.15
Nodes (13): platforms, platformStatusChecks, platformStatusEnum, platformTypeEnum, statusPlatform, buildSegments(), StatusCheck, StatusSegment (+5 more)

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

### Community 114 - "server/index.test.ts"
Cohesion: 0.12
Nodes (15): MANAGER_ROUTE_KEY, alarmServer, envKeys, gaxios, log, once, pulsar, realAlarms (+7 more)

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

### Community 120 - "StatusPlatformService"
Cohesion: 0.25
Nodes (5): statusPlatformRoutes, checkPlatformsStatus(), historyQuery, PlatformBody, StatusPlatformService

### Community 121 - "state.ts"
Cohesion: 0.18
Nodes (13): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, DeviceState, Device (+5 more)

### Community 122 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 123 - "EventsTab.tsx"
Cohesion: 0.24
Nodes (7): Drawer(), CatalogEvent, EventsTab(), when(), swipe(), touch(), window()

### Community 124 - "microphone.ts"
Cohesion: 0.13
Nodes (19): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, Microphone, openDevice() (+11 more)

### Community 125 - "speechStream.ts"
Cohesion: 0.43
Nodes (4): createSentencer(), ACTION_CLAIM, WRITE_TOOLS, run()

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

### Community 130 - "eta.test.ts"
Cohesion: 0.21
Nodes (15): PortalVehicle, alongRoute(), decodePolyline(), findNearbyStops(), haversine(), rad(), SAT, SUN (+7 more)

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "cameras/service/settings.ts"
Cohesion: 0.12
Nodes (17): cameraDevices, cameraRecordings, camerasSchema, presetThumbnails, CameraSettingsInput, applyCameraSettings(), Config, ContinuousPtzCommand (+9 more)

### Community 133 - "TrainLineStatus"
Cohesion: 0.83
Nodes (3): TrainLineStatus, StatusCheck, StatusSegment

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.09
Nodes (21): assistant, assistantConversations, assistantMessages, StoredAction, AssistantAction, AssistantUsage, addUsage(), Conversation (+13 more)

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

### Community 142 - "BusLines.test.tsx"
Cohesion: 0.52
Nodes (6): calls, catalog, defaults(), lookup(), overview(), reply

### Community 143 - "chatStream.test.ts"
Cohesion: 0.33
Nodes (3): streamChat(), REPLY, sent

### Community 145 - "live.ts"
Cohesion: 0.16
Nodes (10): cameraLiveStream(), cameraSnapshot(), ensureGo2rtc(), RTSP_PORT, tracer, waitUntilReady(), writeConfig(), job() (+2 more)

### Community 155 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.08
Nodes (37): Props, DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, useGlobalDrawer(), DASHBOARD_LIST, GlobalDrawerProvider() (+29 more)

### Community 156 - "tplink-db.ts"
Cohesion: 0.13
Nodes (12): createFakeDb(), fake, sent, fake, spawnCalls, fake, GROUPS, readClient (+4 more)

### Community 157 - "train-status.test.ts"
Cohesion: 0.13
Nodes (11): trainStatusRoutes, checkTrainLinesStatus(), newestFirst(), TrainStatusService, buildSegments(), ccrBody, cptmBody, fake (+3 more)

### Community 158 - "DeviceTab.test.tsx"
Cohesion: 0.08
Nodes (17): pick(), calls, devices, online, devices, calls, frente, groups (+9 more)

### Community 159 - "NowTab.tsx"
Cohesion: 0.23
Nodes (11): LegCard(), LINE_COLORS, Props, TrainLineRow, BUS_STOP, defaultTrip(), NowData, Trip (+3 more)

### Community 160 - "eta.ts"
Cohesion: 0.27
Nodes (11): Arrival, DayType, DEFAULT_SPEED_KMH, MAX_ARRIVALS, PortalLine, PortalRoute, PortalStop, PREFERRED_STOP (+3 more)

### Community 161 - "server-metrics.test.ts"
Cohesion: 0.21
Nodes (10): DiscoSchema, historyQuery, MemoriaSchema, RedeSchema, SistemaStatus, SistemaStatusSchema, fake, realSsh (+2 more)

### Community 163 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

### Community 164 - "status-platform.test.ts"
Cohesion: 0.19
Nodes (5): makeFakeDb(), fake, fake, fake, platform

### Community 165 - "gotify.ts"
Cohesion: 0.16
Nodes (16): authentikRoutes, loginFailedBody, generateMessage(), endOfTodayISO(), formatEventMessage(), formatSaoPaulo(), getPending(), NON_EVENTS (+8 more)

### Community 166 - "lines.ts"
Cohesion: 0.35
Nodes (10): dayType(), localClock(), nextDepartures(), parseTimes(), scheduleOf(), tableOf(), lineOverview(), SAT (+2 more)

### Community 167 - "FakeAudioContext"
Cohesion: 0.17
Nodes (3): FakeAudioContext, FakeBufferSource, node()

### Community 168 - "BusLines.tsx"
Cohesion: 0.29
Nodes (8): BusLines(), DAY_OPTIONS, EXTRA_LINES_KEY, savedExtraLines(), getNearbyBusEdenClient(), EmtuTab(), NearbyBusDashboard(), LineOverview

### Community 169 - "detect.ts"
Cohesion: 0.15
Nodes (10): openvino-node, COCO_CLASSES, compile(), detectObjects(), extractFrames(), labelsAbove(), toTensorData(), tracer (+2 more)

### Community 170 - "instrumentDb.ts"
Cohesion: 0.29
Nodes (7): instrumentDb(), parseStatement(), runTraced(), traceQuery(), dbDuration, makeClient(), makeQuery()

### Community 171 - "cloudflare/index.test.ts"
Cohesion: 0.20
Nodes (8): checkIfIsValid, cloudflareRoutes, createToken, FakeRules, inativateToken, Jar, realService, restoreAuthz

### Community 172 - "LineDiagram.tsx"
Cohesion: 0.39
Nodes (5): getMotivaTrilhosEdenClient(), eta(), LineDiagram(), shortName(), STATUS_STYLE

### Community 173 - "FailureHistory.tsx"
Cohesion: 0.38
Nodes (6): cellStyle(), FailureHistory(), Heatmap(), HeatmapProps, percent(), PERIODS

### Community 174 - "db/auth.ts"
Cohesion: 0.29
Nodes (6): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers

### Community 175 - "cloudflareSpeedtest.ts"
Cohesion: 0.48
Nodes (6): CloudflareSpeedtestResult, measureDownloadMbps(), measureLatencyMs(), measureUploadMbps(), median(), runCloudflareSpeedtest()

### Community 176 - "NowTab.test.tsx"
Cohesion: 0.38
Nodes (6): base(), calls, legs, line(), r, stop()

### Community 177 - "public/index.test.tsx"
Cohesion: 0.33
Nodes (4): @openobserve/browser-rum, ME_FIXTURE, fetchSpy, xhrSend

### Community 180 - "crons.test.ts"
Cohesion: 0.33
Nodes (4): envKeys, prev, realSettings, settings

### Community 181 - "router.test.ts"
Cohesion: 0.47
Nodes (5): baseHandlers(), fake, MAC(), queueDb(), wanRow

## Knowledge Gaps
- **1204 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1199 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1525 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `@testing-library/react`, `tuya/component/DeviceDrawerContent/index.tsx`, `dash-api.ts`, `train-status/index.tsx`, `useToast`, `schema.ts`, `package.json`, `BusLines.test.tsx`, `VoiceAssistantContext/index.tsx`, `permissions/index.test.tsx`, `GlobalDrawerContext/index.tsx`, `permissions/index.tsx`, `StatusHistory/index.tsx`, `DeviceTab.test.tsx`, `NowTab.tsx`, `ErrorBoundary.test.tsx`, `LineSearch.test.tsx`, `BusLines.tsx`, `LineDiagram.tsx`, `FailureHistory.tsx`, `NowTab.test.tsx`, `HistoryTab.tsx`, `HistoryTab.test.tsx`, `LiveVideo.test.tsx`, `StationSearch.test.tsx`, `renderWithProviders`, `NearbyBusMap.tsx`, `Toast.tsx`, `voice-assistant/index.test.tsx`, `provider.test.tsx`, `public-render.tsx`, `nearby-bus/index.tsx`, `tuya/index.tsx`, `Topology/index.tsx`, `NetworkMap.tsx`, `TypedText.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `MeContext.tsx`, `NearbyBusMap.test.tsx`, `public/index.tsx`, `server-metrics/index.tsx`, `SensorHistoryChart.tsx`, `DatePicker.tsx`, `nearby-bus/index.test.tsx`, `EventsTab.tsx`?**
  _High betweenness centrality (0.241) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `train-status/model.ts`, `tuya/service/devices.ts`, `cameras/service/settings.ts`, `service/conversation.ts`, `instrumentLogger.ts`, `accounts.ts`, `package.json`, `authz.ts`, `router.ts`, `tuya-tools.test.ts`, `assistant/index.ts`, `service/index.ts`, `cameras/index.ts`, `birthday.test.ts`, `cameras/service/devices.ts`, `alarms.ts`, `network.ts`, `routerTelemetry.ts`, `platforms.ts`, `state.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `google/index.ts`, `package.json`, `safeEnvGet`, `train-status.test.ts`, `server-metrics.test.ts`, `agent.ts`, `assistant/index.ts`, `gotify.ts`, `motiva.ts`, `service/calendar.ts`, `cameras/index.ts`, `tuya/index.ts`, `birthday.test.ts`, `tplink/index.ts`, `Toast.tsx`, `server/index.ts`, `service/gmail.ts`, `permissions/index.ts`, `emtu.ts`, `jobs.test.ts`, `network.ts`, `cron.ts`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1204 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0671602326811211 - nodes in this community are weakly interconnected._
- **Should `train-status/model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13225371120107962 - nodes in this community are weakly interconnected._
- **Should `tuya/service/devices.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12648221343873517 - nodes in this community are weakly interconnected._