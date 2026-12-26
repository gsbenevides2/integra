# Graph Report - integra  (2026-12-26)

## Corpus Check
- 582 files · ~300,110 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3830 nodes · 9326 edges · 172 communities (154 shown, 18 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 216 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ed362f63`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- google/index.ts
- train-status/service/fetchers/index.ts
- deviceState.ts
- permissions/index.tsx
- sourceMaps.ts
- @testing-library/react
- PresetForm/index.tsx
- dash-api.ts
- catalog.ts
- train-status/model.ts
- tplink/index.tsx
- guard.ts
- accounts.ts
- db/index.ts
- package.json
- platforms.ts
- camerasRoutes
- safeEnvGet
- service/alarm.ts
- dependencies
- VoiceAssistantContext/index.tsx
- voice.ts
- SensorService
- authz.ts
- tuya/index.test.ts
- recordings.ts
- service/gmail.ts
- GlobalDrawerContext/index.tsx
- StatusHistory/index.tsx
- voice-assistant/index.test.tsx
- ErrorBoundary.test.tsx
- router.ts
- withSpan
- tuya-tools.test.ts
- agent.ts
- assistant/index.ts
- agent.test.ts
- alarms.ts
- sw.test.ts
- assistantRoutes
- openinference.ts
- server-metrics/index.tsx
- helpers/auth.ts
- service/client.ts
- users.ts
- motiva.ts
- react
- service/calendar.ts
- HistoryTab.tsx
- openapi.ts
- devDependencies
- service/index.ts
- cameras/index.ts
- describe.ts
- LiveVideo.test.tsx
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- emtu.ts
- birthday/index.tsx
- tplinkRoutes
- pulsar/client.ts
- NearbyBusMap.tsx
- PlatformFormModal/index.tsx
- TuyaMessageSubscribeWebsocket
- syncSettings
- PresetPanel.test.tsx
- cameras/service/devices.ts
- server/index.ts
- service/collect.ts
- frigate/index.test.ts
- instrumentHttpServer.ts
- BusLines.tsx
- useToast
- compilerOptions
- google-services.test.ts
- Topology/index.tsx
- NetworkMap.tsx
- nearby-bus/index.test.tsx
- Backend
- cloudflare/index.test.ts
- MessageMarkdown.tsx
- status-platform/index.test.tsx
- eta.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- tuya-recharts.tsx
- transport/index.tsx
- Routes
- What You Must Do When Invoked
- instrumentFrontend.ts
- cloud/client.ts
- jobs.test.ts
- transcriber.ts
- NearbyBusMap.test.tsx
- tuyaRoutes
- cron.ts
- Ciclo de uma rodada
- scripts
- FakeAudioContext
- stacking.test.ts
- Toast.tsx
- Triggers
- SensorHistoryChart.tsx
- key
- Flow
- ssh.test.ts
- SensorCard/index.tsx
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
- network.ts
- tuya/service/devices.ts
- detect.test.ts
- routerTelemetry.ts
- wakeWord.ts
- instrumentLogger.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- eta.test.ts
- Integra
- cameras/service/settings.ts
- service/images.ts
- AGENTS.md
- schema.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- BusLines.test.tsx
- NowTab.test.tsx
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
- tplink/service/devices.ts
- tplink-db.ts
- train-status.test.ts
- DeviceTab.test.tsx
- chatStream.test.ts
- pulsar/index.ts
- NowTab.tsx
- tplink/index.ts
- LineSearch.test.tsx
- microphone.ts
- googleRoutes
- getConnectedDevices
- cameras/service/devices.test.ts
- speechStream.ts
- TpLinkSettingsService
- ResourceType
- TuyaEventBus

## God Nodes (most connected - your core abstractions)
1. `react` - 172 edges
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
- `Ask()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx
- `Bad1()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx
- `Bad()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `Trigger()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `make()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/client.test.ts → server/modules/cameras/service/recordings.ts

## Import Cycles
- None detected.

## Communities (172 total, 18 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.06
Nodes (53): useConfirm(), CameraCard(), ControlsTab(), getCamerasEdenClient(), CameraDescription, cameras(), DeviceTab(), Dialog (+45 more)

### Community 1 - "google/index.ts"
Cohesion: 0.21
Nodes (12): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+4 more)

### Community 2 - "train-status/service/fetchers/index.ts"
Cohesion: 0.15
Nodes (23): ProcessedTrainLine, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine, fetchCPTMLines(), processCPTMLines(), getTrainLinesStatus() (+15 more)

### Community 3 - "deviceState.ts"
Cohesion: 0.12
Nodes (26): MAX_SWITCH_CHANNELS, WORK_MODES, WorkMode, getDeviceStatus(), TuyaStatusEntry, CloudCodes, CloudDeviceCommand, CloudHsv (+18 more)

### Community 4 - "permissions/index.tsx"
Cohesion: 0.08
Nodes (32): Content(), initialsOf(), MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, useMe() (+24 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.15
Nodes (21): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+13 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.06
Nodes (42): @testing-library/react, pick(), Call, fail(), Handler, mockTuyaFetch(), btn(), device() (+34 more)

### Community 7 - "PresetForm/index.tsx"
Cohesion: 0.11
Nodes (38): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), DeviceCard(), LampControls() (+30 more)

### Community 8 - "dash-api.ts"
Cohesion: 0.05
Nodes (43): ApiCall, fail(), Handler, Reply, useApi(), renderWithProviders(), calls, rows (+35 more)

### Community 9 - "catalog.ts"
Cohesion: 0.09
Nodes (30): openvino-node, logError(), catalogAllSegments(), catalogDeviceSegments(), catalogOne(), detectMotion(), enforceRetention(), log (+22 more)

### Community 10 - "train-status/model.ts"
Cohesion: 0.16
Nodes (16): Card(), Props, STATUS_DOT, STATUS_LABEL, CardSkeleton(), HEALTHY_STATUSES, HistoryModal(), Props (+8 more)

### Community 11 - "tplink/index.tsx"
Cohesion: 0.08
Nodes (27): Props, Switch(), getTplinkEdenClient(), Device, DeviceDrawerContent(), EditDeviceForm(), Interface, InterfaceRow() (+19 more)

### Community 12 - "guard.ts"
Cohesion: 0.12
Nodes (41): zod, EmitStreamEvent, toDataUrl(), BirthdayRow, MONTHS, cronTools(), defaultAccount(), gmailTools() (+33 more)

### Community 13 - "accounts.ts"
Cohesion: 0.21
Nodes (15): google, googleAccounts, AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountSummary, oauthCredentials(), ALL_SCOPES (+7 more)

### Community 14 - "db/index.ts"
Cohesion: 0.07
Nodes (28): drizzle-kit, cronJobSettings, crons, db, tplink, tplinkDevices, tplinkDeviceType, tplinkInterfaces (+20 more)

### Community 15 - "package.json"
Cohesion: 0.07
Nodes (34): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+26 more)

### Community 16 - "platforms.ts"
Cohesion: 0.06
Nodes (49): platforms, platformStatusChecks, platformStatusEnum, platformTypeEnum, statusPlatform, statusPlatformRoutes, checkPlatformsStatus(), historyQuery (+41 more)

### Community 17 - "camerasRoutes"
Cohesion: 0.16
Nodes (15): drizzle-orm, cameraCall(), camerasRoutes, CameraInput, CameraDeviceService, CatalogRecording, listEvents(), motionBuckets() (+7 more)

### Community 18 - "safeEnvGet"
Cohesion: 0.21
Nodes (19): cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), cameraSnapshot(), frigateFetch() (+11 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.08
Nodes (36): CalendarEvent, checkTrainLinesAlarm(), MONITORED_LINE_CODES, ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow (+28 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+33 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.14
Nodes (24): AssistantImage, addUsage(), CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE, readWakePreference() (+16 more)

### Community 22 - "voice.ts"
Cohesion: 0.12
Nodes (13): FAKE_SAMPLE_RATE, FakePort, FakeVoskClient, FakeWorkletNode, installVoiceFakes(), Listener, realMediaDevices, StreamedReply (+5 more)

### Community 24 - "authz.ts"
Cohesion: 0.08
Nodes (34): ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER, AUTH_USERNAME_HEADER, authz, AUTHZ_PLUGIN_NAME (+26 more)

### Community 25 - "tuya/index.test.ts"
Cohesion: 0.07
Nodes (29): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, createTuyaDb(), installFakeDb(), resetFakeDb(), grant() (+21 more)

### Community 26 - "recordings.ts"
Cohesion: 0.11
Nodes (24): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+16 more)

### Community 27 - "service/gmail.ts"
Cohesion: 0.13
Nodes (12): RFC-2047, cleanAccessCodeEmails(), watchSupportTickets(), buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader() (+4 more)

### Community 28 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.10
Nodes (30): DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, useGlobalDrawer(), DASHBOARD_LIST, GlobalDrawerProvider(), getCronsEdenClient() (+22 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.13
Nodes (24): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+16 more)

### Community 30 - "voice-assistant/index.test.tsx"
Cohesion: 0.04
Nodes (52): Me, sse(), ME_FIXTURE, renderWithMe(), Providers(), controlledStream(), replyEvents(), replyStreamBody() (+44 more)

### Community 31 - "ErrorBoundary.test.tsx"
Cohesion: 0.10
Nodes (16): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+8 more)

### Community 32 - "router.ts"
Cohesion: 0.11
Nodes (33): normalizeMac(), addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), HOST_CONNECTION, isAlreadyExistsResponse(), KnownHost, listDHCPEntry() (+25 more)

### Community 33 - "withSpan"
Cohesion: 0.09
Nodes (25): withSpan(), acquireElevenLabsSlot(), AudioService, DEFAULT_ELEVENLABS_MODEL, DEFAULT_TTS_MODEL, DEFAULT_VOICE, ELEVENLABS_API_URL, ELEVENLABS_OUTPUT_FORMAT (+17 more)

### Community 34 - "tuya-tools.test.ts"
Cohesion: 0.08
Nodes (24): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+16 more)

### Community 35 - "agent.ts"
Cohesion: 0.11
Nodes (21): @openrouter/agent, logWarn(), AssistantAgent, buildInput(), buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage (+13 more)

### Community 36 - "assistant/index.ts"
Cohesion: 0.14
Nodes (19): ChatRequestBody, log, VOSK_MODEL_FILE, AssistantConfig, AssistantSettings, ChatBody, ChatReply, ConversationDetail (+11 more)

### Community 37 - "agent.test.ts"
Cohesion: 0.05
Nodes (32): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, FakeRecognizer, label() (+24 more)

### Community 38 - "alarms.ts"
Cohesion: 0.13
Nodes (19): getLogger(), authentikRoutes, loginFailedBody, generateMessage(), ALARM_CONFIGS, ALARM_SERVER_PORT, EVENT_LABELS, extractMessages() (+11 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "assistantRoutes"
Cohesion: 0.14
Nodes (9): StoredImage, assistantRoutes, toChatRequest(), toSummary(), ChatRequest, ConversationService, titleFrom(), ImageStorage (+1 more)

### Community 41 - "openinference.ts"
Cohesion: 0.06
Nodes (59): instrumentDb(), parseStatement(), runTraced(), traceQuery(), headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody() (+51 more)

### Community 42 - "server-metrics/index.tsx"
Cohesion: 0.13
Nodes (17): getServerMetricsEdenClient(), formatTime(), MemoryChart(), Point, formatTime(), NetworkChart(), Point, formatTime() (+9 more)

### Community 43 - "helpers/auth.ts"
Cohesion: 0.12
Nodes (11): authzTestOverride, installTestAuthz(), TEST_USER, url(), envKeys, prev, realSettings, settings (+3 more)

### Community 44 - "service/client.ts"
Cohesion: 0.09
Nodes (23): registerServiceWorker(), COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClient, TpLinkClientOptions, tracer, withSpan() (+15 more)

### Community 45 - "users.ts"
Cohesion: 0.13
Nodes (23): CameraPasswordInput, CameraUserInput, CameraUserUpdateInput, redactSecrets(), DvripClient, RET_OK, continuousPtz(), directionPtz() (+15 more)

### Community 46 - "motiva.ts"
Cohesion: 0.16
Nodes (20): motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse, COMMUTE_LEGS, CommuteLeg, LineDepartures, MotivaLine (+12 more)

### Community 47 - "react"
Cohesion: 0.05
Nodes (54): Drawer(), Props, IconButton(), ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props (+46 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.13
Nodes (20): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy(), BRAZILIAN_HOLIDAYS_CALENDAR_ID (+12 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.12
Nodes (19): CatalogEvent, Clip, dayLabel(), dayRange(), DaySummary, getJson(), HistoryTab(), hourOf() (+11 more)

### Community 50 - "openapi.ts"
Cohesion: 0.13
Nodes (19): author, email, name, url, description, displayName, license, name (+11 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "service/index.ts"
Cohesion: 0.10
Nodes (41): LAST_MANAGER, meRoutes, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, createResourceGrant(), createRouteGrant() (+33 more)

### Community 53 - "cameras/index.ts"
Cohesion: 0.19
Nodes (18): cameraBody, cameraPasswordBody, cameraSettingsBody, cameraUserBody, cameraUserUpdateBody, catalogFileQuery, eventsQuery, formatBody (+10 more)

### Community 54 - "describe.ts"
Cohesion: 0.14
Nodes (16): DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items, LOG_TYPES (+8 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.19
Nodes (18): DEVICE_AS_SENSOR, grantCreatorOrRollback(), SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery (+10 more)

### Community 58 - "emtu.ts"
Cohesion: 0.18
Nodes (16): nearbyBusRoutes, CATALOG_URL, LINE_CODE, NEARBY_BUS_LINES, cache, fetchAllLines(), fetchLineCatalog(), fetchPortalLine() (+8 more)

### Community 59 - "birthday/index.tsx"
Cohesion: 0.11
Nodes (21): getBirthdayEdenClient(), EventFormModal(), EventFormValues, birthdayDashboard, EventRow, MONTHS, WEEKDAYS, birthday (+13 more)

### Community 60 - "tplinkRoutes"
Cohesion: 0.18
Nodes (5): tplinkRoutes, TpLinkChecksService, TpLinkDeviceService, rebootRouter(), restartNetwork()

### Community 61 - "pulsar/client.ts"
Cohesion: 0.21
Nodes (15): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+7 more)

### Community 62 - "NearbyBusMap.tsx"
Cohesion: 0.20
Nodes (17): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+9 more)

### Community 63 - "PlatformFormModal/index.tsx"
Cohesion: 0.15
Nodes (22): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HEALTHY_STATUSES, HistoryModal(), Props, StatusCheck (+14 more)

### Community 65 - "syncSettings"
Cohesion: 0.19
Nodes (10): meter, CircuitBreakerState, CONFIG, errorStates, getCircuitBreakerState(), log, recordError(), recordSuccess() (+2 more)

### Community 66 - "PresetPanel.test.tsx"
Cohesion: 0.17
Nodes (8): calls, linked, LIST, render(), saved, send, thumb, write

### Community 67 - "cameras/service/devices.ts"
Cohesion: 0.09
Nodes (30): NetworkSettingsInput, ipToHex(), blockedUntil, cameraReplied(), CONFIG_ITEMS, configPatcher(), connect(), inFlight (+22 more)

### Community 68 - "server/index.ts"
Cohesion: 0.13
Nodes (12): elysia, @elysia/static, builtAssets(), jobRegistry, app, devOverrideWarning, server, voskAssetRoutes (+4 more)

### Community 69 - "service/collect.ts"
Cohesion: 0.06
Nodes (34): DiskUsage(), usageColor(), DiskSnapshot, serverMetrics, serverMetricsSnapshots, serverMetricsSpeedtestSnapshots, serverMetricsRoutes, collectServerMetrics() (+26 more)

### Community 70 - "frigate/index.test.ts"
Cohesion: 0.19
Nodes (5): env, FakeWebSocket, get(), login, sent

### Community 71 - "instrumentHttpServer.ts"
Cohesion: 0.15
Nodes (16): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions, elysiaOtel, appResource (+8 more)

### Community 72 - "BusLines.tsx"
Cohesion: 0.13
Nodes (29): BusLines(), DAY_OPTIONS, EXTRA_LINES_KEY, LineCard(), money(), savedExtraLines(), getNearbyBusEdenClient(), etaLabel() (+21 more)

### Community 73 - "useToast"
Cohesion: 0.09
Nodes (52): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+44 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "google-services.test.ts"
Cohesion: 0.21
Nodes (8): googleapis, createGoogleDb(), real, env, { installDb, restoreDb, state }, auth, { installDb, restoreDb }, spies

### Community 76 - "Topology/index.tsx"
Cohesion: 0.07
Nodes (34): DeviceGrid(), Filter, FILTERS, GridDevice, kindLabel(), rank(), buildTopology(), hexOnly() (+26 more)

### Community 77 - "NetworkMap.tsx"
Cohesion: 0.09
Nodes (33): along(), Dir, dist(), DOT_R, ends(), Entry, Label, labelFor() (+25 more)

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "cloudflare/index.test.ts"
Cohesion: 0.13
Nodes (13): cloudflare, bypassToken, cloudflare, cloudflareRoutes, CloudflareRules, checkIfIsValid, cloudflareRoutes, createToken (+5 more)

### Community 81 - "MessageMarkdown.tsx"
Cohesion: 0.33
Nodes (5): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, react-markdown, remark-gfm

### Community 82 - "status-platform/index.test.tsx"
Cohesion: 0.11
Nodes (15): malformed(), calls, Cfg, renderLoaded(), resourceOptions, routeOptions, users, calls (+7 more)

### Community 83 - "eta.ts"
Cohesion: 0.18
Nodes (21): Arrival, DayType, DEFAULT_SPEED_KMH, MAX_ARRIVALS, PortalLine, PortalRoute, PortalStop, PREFERRED_STOP (+13 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.07
Nodes (19): fakeRecharts(), history, realRecharts, speedtest, calls, devices(), iface(), online (+11 more)

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "tuya-recharts.tsx"
Cohesion: 0.27
Nodes (6): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts()

### Community 87 - "transport/index.tsx"
Cohesion: 0.13
Nodes (20): getMotivaTrilhosEdenClient(), eta(), LineDiagram(), shortName(), STATUS_STYLE, EmtuTab(), getTrainStatusEdenClient(), cellStyle() (+12 more)

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "instrumentFrontend.ts"
Cohesion: 0.20
Nodes (14): fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), APP_VERSION, @openobserve/browser-logs (+6 more)

### Community 91 - "cloud/client.ts"
Cohesion: 0.14
Nodes (14): @tuya/tuya-connector-nodejs, DATA_CENTERS, getDeviceDetail(), getDevicesMacs(), getDevicesStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice (+6 more)

### Community 92 - "jobs.test.ts"
Cohesion: 0.10
Nodes (21): node-ssh, Classification, classificationSchema, destinationFor(), extractPayslips(), PAYSLIP_SENDERS, summarySchema, SUPPORT_SENDERS (+13 more)

### Community 93 - "transcriber.ts"
Cohesion: 0.22
Nodes (11): Microphone, Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript() (+3 more)

### Community 94 - "NearbyBusMap.test.tsx"
Cohesion: 0.18
Nodes (10): appended, created, fakeGoogle(), idleCallbacks, imported, markers, paths, point() (+2 more)

### Community 95 - "tuyaRoutes"
Cohesion: 0.15
Nodes (4): tuyaRoutes, DeviceCommand, DeviceService, PresetService

### Community 96 - "cron.ts"
Cohesion: 0.09
Nodes (30): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, cacheRequests (+22 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, assistant:model, assistant:voices, build:web, camera:model, db:studio, db:sync, dev (+4 more)

### Community 99 - "FakeAudioContext"
Cohesion: 0.17
Nodes (3): FakeAudioContext, FakeBufferSource, node()

### Community 102 - "Toast.tsx"
Cohesion: 0.08
Nodes (24): ensureCloudflareBypass(), ConfirmDialog(), ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmProvider(), ConfirmState, DEFAULT_STATE (+16 more)

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "SensorHistoryChart.tsx"
Cohesion: 0.42
Nodes (10): bucketCount(), downsample(), evenTicks(), formatTime(), makeTickFormatter(), tooltipStyle, DeviceHistoryChart(), Props (+2 more)

### Community 105 - "key"
Cohesion: 0.17
Nodes (8): ws, key(), encrypt(), FakeWebSocket, installFakeWs(), frame(), make(), frame()

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "ssh.test.ts"
Cohesion: 0.20
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 108 - "SensorCard/index.tsx"
Cohesion: 0.53
Nodes (4): batteryLabel(), formatHumidity(), formatTemperature(), SensorCard()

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

### Community 120 - "network.ts"
Cohesion: 0.12
Nodes (18): discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer (+10 more)

### Community 121 - "tuya/service/devices.ts"
Cohesion: 0.15
Nodes (17): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, DeviceState, Device (+9 more)

### Community 123 - "routerTelemetry.ts"
Cohesion: 0.24
Nodes (12): buildSnapshotAttributes(), countDevicesByInterface(), getRouterTelemetryPipeline(), reportRouterSnapshot(), ROUTER_OTLP_ENDPOINT_ENV, ROUTER_OTLP_HEADERS_ENV, RouterTelemetryPipeline, RouterStatus (+4 more)

### Community 124 - "wakeWord.ts"
Cohesion: 0.22
Nodes (10): isWakePhrase(), loadModel(), MODEL_URL, startWakeWord(), WAKE_COOLDOWN_MS, WAKE_PHRASES, WakeWordEngine, WASM_URL (+2 more)

### Community 125 - "instrumentLogger.ts"
Cohesion: 0.10
Nodes (15): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), LogAttrs (+7 more)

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
Cohesion: 0.09
Nodes (28): cameraDevices, cameraRecordings, camerasSchema, presetThumbnails, CameraSettingsInput, RET_NO_FILE, applyCameraSettings(), captureThumbnail() (+20 more)

### Community 133 - "service/images.ts"
Cohesion: 0.17
Nodes (11): log, sweepAssistantImages(), IMAGE_EXTENSIONS, IMAGE_ROUTE, IMAGE_URL_TTL_SECONDS, MAX_IMAGE_BYTES, ORPHAN_GRACE_MS, S3_ATTRS (+3 more)

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "schema.ts"
Cohesion: 0.08
Nodes (25): AssistantMessage, MessageProps, assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, auth (+17 more)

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

### Community 143 - "NowTab.test.tsx"
Cohesion: 0.38
Nodes (6): base(), calls, legs, line(), r, stop()

### Community 145 - "live.ts"
Cohesion: 0.17
Nodes (9): cameraLiveStream(), cameraSnapshot(), ensureGo2rtc(), tracer, waitUntilReady(), writeConfig(), job(), seen (+1 more)

### Community 155 - "tplink/service/devices.ts"
Cohesion: 0.25
Nodes (11): DeviceInput, DeviceInterfaceInput, DeviceType, arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer() (+3 more)

### Community 156 - "tplink-db.ts"
Cohesion: 0.08
Nodes (21): createFakeDb(), fake, sent, fake, spawnCalls, fake, GROUPS, readClient (+13 more)

### Community 157 - "train-status.test.ts"
Cohesion: 0.12
Nodes (15): trainStatusRoutes, checkTrainLinesStatus(), FailureSummary, TrainLineStatus, newestFirst(), TrainStatusService, buildSegments(), StatusCheck (+7 more)

### Community 158 - "DeviceTab.test.tsx"
Cohesion: 0.12
Nodes (12): calls, frente, groups, imported, info, ITEMS, rebootReply, recordings (+4 more)

### Community 159 - "chatStream.test.ts"
Cohesion: 0.33
Nodes (3): streamChat(), REPLY, sent

### Community 160 - "pulsar/index.ts"
Cohesion: 0.15
Nodes (13): pulsarEvents, TuyaRegionConfigEnum, CN, EU, IN, US, PulsarMessage, log (+5 more)

### Community 161 - "NowTab.tsx"
Cohesion: 0.24
Nodes (10): LegCard(), LINE_COLORS, PLACES, TrainLineRow, BUS_STOP, defaultTrip(), NowData, Trip (+2 more)

### Community 162 - "tplink/index.ts"
Cohesion: 0.24
Nodes (8): deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, fake, restartNetwork, seen, syncSettings

### Community 163 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

### Community 164 - "microphone.ts"
Cohesion: 0.24
Nodes (10): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, openDevice(), openMicrophone() (+2 more)

### Community 165 - "googleRoutes"
Cohesion: 0.31
Nodes (3): googleRoutes, GoogleAccountService, redirectUri()

### Community 166 - "getConnectedDevices"
Cohesion: 0.31
Nodes (6): getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached(), syncConnectedDevices()

### Community 167 - "cameras/service/devices.test.ts"
Cohesion: 0.25
Nodes (6): fake, okClient, row, seenCreds, stopGo2rtc, creds()

### Community 168 - "speechStream.ts"
Cohesion: 0.43
Nodes (4): createSentencer(), ACTION_CLAIM, WRITE_TOOLS, run()

### Community 170 - "ResourceType"
Cohesion: 0.47
Nodes (6): Catalog, ResourceGrantRow, ResourceGrantView, ResourceOption, ResourceAction, ResourceType

## Knowledge Gaps
- **1201 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1196 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1522 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `permissions/index.tsx`, `@testing-library/react`, `PresetForm/index.tsx`, `dash-api.ts`, `train-status/model.ts`, `tplink/index.tsx`, `BusLines.test.tsx`, `package.json`, `NowTab.test.tsx`, `VoiceAssistantContext/index.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `voice-assistant/index.test.tsx`, `ErrorBoundary.test.tsx`, `DeviceTab.test.tsx`, `NowTab.tsx`, `LineSearch.test.tsx`, `server-metrics/index.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `birthday/index.tsx`, `NearbyBusMap.tsx`, `PlatformFormModal/index.tsx`, `PresetPanel.test.tsx`, `service/collect.ts`, `BusLines.tsx`, `useToast`, `Topology/index.tsx`, `NetworkMap.tsx`, `nearby-bus/index.test.tsx`, `MessageMarkdown.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `tuya-recharts.tsx`, `transport/index.tsx`, `NearbyBusMap.test.tsx`, `Toast.tsx`, `SensorHistoryChart.tsx`, `SensorCard/index.tsx`, `DatePicker.tsx`?**
  _High betweenness centrality (0.248) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `camerasRoutes` to `cameras/service/settings.ts`, `schema.ts`, `catalog.ts`, `accounts.ts`, `db/index.ts`, `package.json`, `platforms.ts`, `authz.ts`, `tplink/service/devices.ts`, `train-status.test.ts`, `router.ts`, `tuya-tools.test.ts`, `assistant/index.ts`, `alarms.ts`, `service/index.ts`, `birthday/index.tsx`, `cameras/service/devices.ts`, `service/collect.ts`, `cloudflare/index.test.ts`, `network.ts`, `tuya/service/devices.ts`, `routerTelemetry.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `google/index.ts`, `package.json`, `safeEnvGet`, `train-status.test.ts`, `tplink/index.ts`, `agent.ts`, `assistant/index.ts`, `alarms.ts`, `motiva.ts`, `service/calendar.ts`, `service/index.ts`, `cameras/index.ts`, `tuya/index.ts`, `emtu.ts`, `birthday/index.tsx`, `PlatformFormModal/index.tsx`, `server/index.ts`, `service/collect.ts`, `google-services.test.ts`, `cloudflare/index.test.ts`, `jobs.test.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1201 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0648018648018648 - nodes in this community are weakly interconnected._
- **Should `train-status/service/fetchers/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14717741935483872 - nodes in this community are weakly interconnected._
- **Should `deviceState.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12183908045977011 - nodes in this community are weakly interconnected._