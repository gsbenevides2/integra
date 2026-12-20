# Graph Report - integra  (2026-12-20)

## Corpus Check
- 558 files · ~277,164 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3622 nodes · 8873 edges · 169 communities (150 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 206 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `af9fb92a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- eta.test.ts
- train-status/service/fetchers/index.ts
- MeContext.tsx
- permissions/index.tsx
- sourceMaps.ts
- @testing-library/react
- PresetForm/index.tsx
- fail
- frigate/index.tsx
- nearby-bus/index.tsx
- react
- guard.ts
- accounts.ts
- schema.ts
- package.json
- status-platform/service/fetchers/index.ts
- cameras/service/devices.ts
- service/index.ts
- service/alarm.ts
- dependencies
- VoiceAssistantContext/index.tsx
- voice.ts
- SensorService
- authz.ts
- tuya-db.ts
- recordings.ts
- GmailService
- GlobalDrawerContext/index.tsx
- StatusHistory/index.tsx
- provider.test.tsx
- Toast.tsx
- router.ts
- tuya/index.test.tsx
- voice-assistant/index.test.tsx
- jobs.test.ts
- agent.ts
- helpers.ts
- network.test.ts
- sw.test.ts
- service/images.ts
- openinference.ts
- withSpan
- assistant/index.test.ts
- TpLinkClient
- RouterStatusPanel/index.tsx
- motiva.ts
- voice-assistant/index.tsx
- service/calendar.ts
- HistoryTab.tsx
- elysia
- devDependencies
- permissions/index.ts
- server/index.ts
- status-platform/index.tsx
- LiveVideo.test.tsx
- tuya/types.ts
- tuya/index.ts
- nearby-bus/model.ts
- safeEnvGet
- tplinkRoutes
- server/index.test.ts
- NearbyBusMap.tsx
- tuya-tools.test.ts
- pulsar/index.ts
- logWarn
- frigate/index.test.ts
- dvrip.ts
- db/sync.ts
- DeviceGrid.test.tsx
- instrumentFrontend.ts
- routerTelemetry.ts
- cameras/service/settings.ts
- camerasRoutes
- compilerOptions
- ErrorBoundary.test.tsx
- Topology/index.tsx
- tuyaRoutes
- device
- Backend
- cron.ts
- TypedText.tsx
- status-platform/index.test.tsx
- cameras/service/devices.test.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- network.ts
- cron.test.ts
- Routes
- What You Must Do When Invoked
- permissions/index.test.tsx
- tplink/index.ts
- google/index.test.ts
- transcriber.ts
- TuyaEventBus
- tuya/service/devices.ts
- calendarReminders.ts
- Ciclo de uma rodada
- scripts
- LineDiagram.tsx
- stacking.test.ts
- NowTab.tsx
- Triggers
- SensorHistoryChart.tsx
- service/client.ts
- Flow
- ssh.test.ts
- SensorCard/index.tsx
- instrumentFetch.ts
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- service/collect.ts
- NearbyBusMap.test.tsx
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- train-status/service/checks.ts
- state.ts
- google/index.ts
- crons/index.ts
- getConnectedDevices
- instrumentLogger.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- authentik/index.ts
- Integra
- train-status.test.ts
- registerServiceWorker.test.ts
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- birthday.test.ts
- microphone.ts
- watch.sh
- service/gmail.ts
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts
- instrumentDb.ts
- passwordCrypto.ts
- chatStream.ts
- db/auth.ts
- BusLines.tsx
- TpLinkSettingsService
- train-status/model.ts
- farewell.ts
- LineSearch.test.tsx
- router.test.ts
- cloudflareBypass.test.ts
- cameras/index.test.ts
- google.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 165 edges
2. `useToast()` - 92 edges
3. `@testing-library/react` - 68 edges
4. `withSpan()` - 45 edges
5. `safeEnvGet()` - 40 edges
6. `fail()` - 37 edges
7. `tuyaRoutes` - 34 edges
8. `zod` - 33 edges
9. `Button()` - 33 edges
10. `useConfirm()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `Bad()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `Trigger()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `make()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/client.test.ts → server/modules/cameras/service/recordings.ts
- `mk()` --calls--> `TpLinkClient`  [EXTRACTED]
  test/server/modules/tplink/service/client.test.ts → server/modules/tplink/service/client.ts
- `Ask()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx

## Import Cycles
- None detected.

## Communities (169 total, 19 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.05
Nodes (61): DatePicker(), iso(), MONTHS, pad(), parse(), Props, show(), WEEKDAYS (+53 more)

### Community 1 - "eta.test.ts"
Cohesion: 0.18
Nodes (15): PortalVehicle, alongRoute(), decodePolyline(), findNearbyStops(), haversine(), rad(), SAT, SUN (+7 more)

### Community 2 - "train-status/service/fetchers/index.ts"
Cohesion: 0.15
Nodes (24): ProcessedTrainLine, TRAIN_LINES, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine, fetchCPTMLines(), processCPTMLines() (+16 more)

### Community 3 - "MeContext.tsx"
Cohesion: 0.12
Nodes (20): Content(), initialsOf(), Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant (+12 more)

### Community 4 - "permissions/index.tsx"
Cohesion: 0.07
Nodes (33): ConfirmDialog(), ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmState, DEFAULT_STATE, useConfirm(), useConfirmState() (+25 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.15
Nodes (21): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+13 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.13
Nodes (23): @testing-library/react, pick(), Call, fail(), Handler, mockTuyaFetch(), btn(), field() (+15 more)

### Community 7 - "PresetForm/index.tsx"
Cohesion: 0.12
Nodes (35): Props, RingPicker(), Props, Slider(), DeviceCard(), DeviceDrawerContent(), LampControls(), Tab (+27 more)

### Community 8 - "fail"
Cohesion: 0.03
Nodes (88): ApiCall, fail(), fakeRecharts(), Handler, Reply, useApi(), Providers(), renderWithProviders() (+80 more)

### Community 9 - "frigate/index.tsx"
Cohesion: 0.11
Nodes (18): Bar(), Content(), gb(), uptime(), Stats, useFrigateStats(), getFrigateEdenClient(), CameraCard() (+10 more)

### Community 10 - "nearby-bus/index.tsx"
Cohesion: 0.15
Nodes (24): LineCard(), money(), getNearbyBusEdenClient(), etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), lineColor() (+16 more)

### Community 11 - "react"
Cohesion: 0.08
Nodes (59): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+51 more)

### Community 12 - "guard.ts"
Cohesion: 0.12
Nodes (39): zod, BirthdayRow, MONTHS, cronTools(), defaultAccount(), gmailTools(), requireScope(), resolveLabel() (+31 more)

### Community 13 - "accounts.ts"
Cohesion: 0.17
Nodes (15): AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary, oauthCredentials(), redirectUri(), ALL_SCOPES (+7 more)

### Community 14 - "schema.ts"
Cohesion: 0.07
Nodes (36): cloudflare, drizzle-orm, bypassToken, cloudflare, cronJobSettings, crons, db, serverMetrics (+28 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (35): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+27 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "cameras/service/devices.ts"
Cohesion: 0.13
Nodes (18): ipToHex(), blockedUntil, cameraReplied(), CONFIG_ITEMS, configPatcher(), connect(), inFlight, LOGIN_BLOCK_MS (+10 more)

### Community 18 - "service/index.ts"
Cohesion: 0.11
Nodes (28): Catalog, deleteRouteGrant(), GrantStatus, isLastManager(), listResourceGrantRows(), listRouteGrantRows(), listUserGrants(), log (+20 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (35): checkTrainLinesAlarm(), ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey(), buildAlarmMessage() (+27 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+32 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.10
Nodes (33): AssistantImage, addUsage(), AssistantMessage, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE (+25 more)

### Community 22 - "voice.ts"
Cohesion: 0.08
Nodes (16): FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeVoskClient, FakeWorkletNode, installVoiceFakes(), Listener (+8 more)

### Community 24 - "authz.ts"
Cohesion: 0.08
Nodes (34): ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER, AUTH_USERNAME_HEADER, authz, AUTHZ_PLUGIN_NAME (+26 more)

### Community 25 - "tuya-db.ts"
Cohesion: 0.13
Nodes (17): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, chain, fakeDbCalls, fakeDbResults, installFakeDb() (+9 more)

### Community 26 - "recordings.ts"
Cohesion: 0.12
Nodes (22): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+14 more)

### Community 27 - "GmailService"
Cohesion: 0.19
Nodes (6): googleRoutes, cleanAccessCodeEmails(), extractPayslips(), findHeader(), GmailService, summarize()

### Community 28 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.07
Nodes (40): DASHBOARD_LIST, DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, GlobalDrawerProvider(), useGlobalDrawer(), getBirthdayEdenClient() (+32 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.14
Nodes (23): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+15 more)

### Community 30 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 31 - "Toast.tsx"
Cohesion: 0.17
Nodes (11): ConfirmProvider(), ToastContainer(), typeClasses, typeIcons, Toast, ToastAction, ToastContext, ToastContextValue (+3 more)

### Community 32 - "router.ts"
Cohesion: 0.11
Nodes (32): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), HOST_CONNECTION, isAlreadyExistsResponse(), KnownHost, listDHCPEntry(), listFirewallChains() (+24 more)

### Community 33 - "tuya/index.test.tsx"
Cohesion: 0.13
Nodes (10): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts(), Data, full (+2 more)

### Community 34 - "voice-assistant/index.test.tsx"
Cohesion: 0.09
Nodes (19): controlledStream(), holdChat(), ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER (+11 more)

### Community 35 - "jobs.test.ts"
Cohesion: 0.10
Nodes (17): node-ssh, Classification, classificationSchema, destinationFor(), PAYSLIP_SENDERS, ChatCompletionResponse, MessageContent, runSshCommand() (+9 more)

### Community 36 - "agent.ts"
Cohesion: 0.06
Nodes (41): @openrouter/agent, assistantUserSettings, log, toSummary(), VOSK_MODEL_FILE, AssistantConfig, AssistantSettings, ChatBody (+33 more)

### Community 37 - "helpers.ts"
Cohesion: 0.06
Nodes (23): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, FakeRecognizer, row (+15 more)

### Community 38 - "network.test.ts"
Cohesion: 0.12
Nodes (13): DiscoveredCamera, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer, CABO, fake (+5 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "service/images.ts"
Cohesion: 0.09
Nodes (17): StoredImage, assistantRoutes, toChatRequest(), buildInput(), ConversationService, titleFrom(), IMAGE_EXTENSIONS, IMAGE_ROUTE (+9 more)

### Community 41 - "openinference.ts"
Cohesion: 0.15
Nodes (34): asArray(), asNumber(), asObject(), asString(), chatMessage(), contentText(), fromStream(), invocationParameters() (+26 more)

### Community 42 - "withSpan"
Cohesion: 0.09
Nodes (25): withSpan(), acquireElevenLabsSlot(), AudioService, DEFAULT_ELEVENLABS_MODEL, DEFAULT_TTS_MODEL, DEFAULT_VOICE, ELEVENLABS_API_URL, ELEVENLABS_OUTPUT_FORMAT (+17 more)

### Community 43 - "assistant/index.test.ts"
Cohesion: 0.09
Nodes (21): authzTestOverride, installTestAuthz(), TEST_USER, call(), send(), spies, checkIfIsValid, cloudflareRoutes (+13 more)

### Community 44 - "TpLinkClient"
Cohesion: 0.24
Nodes (4): TpLinkClient, withSpan(), getRouterClient(), getStatus()

### Community 45 - "RouterStatusPanel/index.tsx"
Cohesion: 0.40
Nodes (3): CONNECTION_LABEL, RouterStatus, RouterStatusPanel()

### Community 46 - "motiva.ts"
Cohesion: 0.14
Nodes (20): motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse, COMMUTE_LEGS, CommuteLeg, LineDepartures, MotivaLine (+12 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.08
Nodes (34): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+26 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.13
Nodes (21): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy(), BRAZILIAN_HOLIDAYS_CALENDAR_ID (+13 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (19): dayLabel(), dayRange(), DaySummary, FrigateEvent, getJson(), HistoryTab(), hourOf(), unix() (+11 more)

### Community 50 - "elysia"
Cohesion: 0.12
Nodes (20): author, email, name, url, description, displayName, license, name (+12 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "permissions/index.ts"
Cohesion: 0.16
Nodes (19): LAST_MANAGER, meRoutes, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, createResourceGrant(), createRouteGrant() (+11 more)

### Community 53 - "server/index.ts"
Cohesion: 0.23
Nodes (8): @elysia/static, builtAssets(), app, devOverrideWarning, server, voskAssetRoutes, cloudflareRoutes, CloudflareRules

### Community 54 - "status-platform/index.tsx"
Cohesion: 0.14
Nodes (21): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HEALTHY_STATUSES, HistoryModal(), Props, StatusCheck (+13 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "tuya/types.ts"
Cohesion: 0.18
Nodes (14): Props, Props, Props, Props, Props, PresetCard(), Props, Props (+6 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.14
Nodes (19): DEVICE_AS_SENSOR, grantCreatorOrRollback(), SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery (+11 more)

### Community 58 - "nearby-bus/model.ts"
Cohesion: 0.12
Nodes (30): nearbyBusRoutes, Arrival, CATALOG_URL, DayType, DEFAULT_SPEED_KMH, LINE_CODE, MAX_ARRIVALS, NEARBY_BUS_LINES (+22 more)

### Community 59 - "safeEnvGet"
Cohesion: 0.17
Nodes (21): cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), cameraSnapshot(), frigateFetch() (+13 more)

### Community 60 - "tplinkRoutes"
Cohesion: 0.16
Nodes (5): tplinkRoutes, TpLinkChecksService, TpLinkDeviceService, rebootRouter(), restartNetwork()

### Community 61 - "server/index.test.ts"
Cohesion: 0.12
Nodes (15): MANAGER_ROUTE_KEY, alarmServer, envKeys, gaxios, log, once, pulsar, realAlarms (+7 more)

### Community 62 - "NearbyBusMap.tsx"
Cohesion: 0.20
Nodes (17): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+9 more)

### Community 63 - "tuya-tools.test.ts"
Cohesion: 0.08
Nodes (24): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+16 more)

### Community 64 - "pulsar/index.ts"
Cohesion: 0.06
Nodes (38): crypto-js, ws, key(), IConfig, LoggerLevel, TuyaMessageSubscribeWebsocket, getTuyaEnvConfig(), IEnvConfig (+30 more)

### Community 65 - "logWarn"
Cohesion: 0.26
Nodes (10): logWarn(), CircuitBreakerState, CONFIG, errorStates, getCircuitBreakerState(), log, recordError(), recordSuccess() (+2 more)

### Community 66 - "frigate/index.test.ts"
Cohesion: 0.19
Nodes (5): env, FakeWebSocket, get(), login, sent

### Community 67 - "dvrip.ts"
Cohesion: 0.10
Nodes (22): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_OK (+14 more)

### Community 68 - "db/sync.ts"
Cohesion: 0.19
Nodes (9): DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), database, error, log (+1 more)

### Community 69 - "DeviceGrid.test.tsx"
Cohesion: 0.40
Nodes (3): d(), devices, order()

### Community 70 - "instrumentFrontend.ts"
Cohesion: 0.20
Nodes (14): fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), APP_VERSION, @openobserve/browser-logs (+6 more)

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.11
Nodes (26): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions, elysiaOtel, appResource (+18 more)

### Community 72 - "cameras/service/settings.ts"
Cohesion: 0.10
Nodes (28): cameraDevices, camerasSchema, presetThumbnails, cameraCall(), cameraBody, cameraSettingsBody, CameraSettingsInput, formatBody (+20 more)

### Community 73 - "camerasRoutes"
Cohesion: 0.38
Nodes (3): camerasRoutes, CameraInput, CameraDeviceService

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "ErrorBoundary.test.tsx"
Cohesion: 0.10
Nodes (16): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+8 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.08
Nodes (32): DeviceGrid(), Filter, FILTERS, GridDevice, kindLabel(), rank(), buildTopology(), findTuyaDevice() (+24 more)

### Community 77 - "tuyaRoutes"
Cohesion: 0.15
Nodes (4): tuyaRoutes, DeviceCommand, DeviceService, PresetService

### Community 78 - "device"
Cohesion: 0.19
Nodes (9): SwitchControls(), device(), state(), r(), last(), Over, ring(), setup() (+1 more)

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "cron.ts"
Cohesion: 0.14
Nodes (14): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, cacheRequests (+6 more)

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "status-platform/index.test.tsx"
Cohesion: 0.19
Nodes (10): malformed(), calls, calls, history(), historyFn(), iso(), now, realRecharts (+2 more)

### Community 83 - "cameras/service/devices.test.ts"
Cohesion: 0.14
Nodes (12): createFakeDb(), fake, sent, fake, okClient, row, seenCreds, creds() (+4 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "network.ts"
Cohesion: 0.12
Nodes (23): tplinkDevices, discoverCameras(), DiscoveredInterface, CameraStatus, checkCameraInterfaces(), scanCameras(), summarySchema, SUPPORT_SENDERS (+15 more)

### Community 87 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "permissions/index.test.tsx"
Cohesion: 0.17
Nodes (9): renderWithMe(), renderProvider(), Cfg, renderLoaded(), resourceOptions, routeOptions, users, renderApp() (+1 more)

### Community 91 - "tplink/index.ts"
Cohesion: 0.24
Nodes (8): deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, fake, restartNetwork, seen, syncSettings

### Community 92 - "google/index.test.ts"
Cohesion: 0.14
Nodes (12): googleapis, chain, installDb(), real, restoreDb(), state, saved, url() (+4 more)

### Community 93 - "transcriber.ts"
Cohesion: 0.24
Nodes (10): Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript(), downsample() (+2 more)

### Community 95 - "tuya/service/devices.ts"
Cohesion: 0.07
Nodes (43): @tuya/tuya-connector-nodejs, MAX_SWITCH_CHANNELS, percentToRaw(), WORK_MODES, WorkMode, DATA_CENTERS, getDeviceDetail(), getDevicesMacs() (+35 more)

### Community 96 - "calendarReminders.ts"
Cohesion: 0.31
Nodes (10): endOfTodayISO(), formatEventMessage(), formatSaoPaulo(), getPending(), NON_EVENTS, PendingReminder, scheduleCalendarMessages(), sendScheduledMessages() (+2 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, assistant:model, assistant:voices, build:web, db:studio, db:sync, dev, lint (+3 more)

### Community 99 - "LineDiagram.tsx"
Cohesion: 0.13
Nodes (20): StatusVisual, eta(), LineDiagram(), shortName(), STATUS_STYLE, getTrainStatusEdenClient(), Card(), Props (+12 more)

### Community 102 - "NowTab.tsx"
Cohesion: 0.20
Nodes (12): getMotivaTrilhosEdenClient(), LegCard(), LINE_COLORS, PLACES, TrainLineRow, BUS_STOP, defaultTrip(), NowData (+4 more)

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "SensorHistoryChart.tsx"
Cohesion: 0.12
Nodes (25): formatTime(), MemoryChart(), Point, formatTime(), NetworkChart(), Point, formatTime(), Point (+17 more)

### Community 105 - "service/client.ts"
Cohesion: 0.17
Nodes (17): InstrumentedInit, COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClientOptions, tracer, aesDecrypt(), aesEncrypt() (+9 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "ssh.test.ts"
Cohesion: 0.18
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 108 - "SensorCard/index.tsx"
Cohesion: 0.31
Nodes (7): batteryLabel(), formatHumidity(), formatTemperature(), SensorCard(), Sensor, sensor(), r()

### Community 109 - "instrumentFetch.ts"
Cohesion: 0.13
Nodes (16): headerAttributes(), instrumentFetch(), peekBody(), PreconnectOptions, headerAttributes(), instrumentGaxios(), patch(), recordBody() (+8 more)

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

### Community 114 - "service/collect.ts"
Cohesion: 0.09
Nodes (24): serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), DiscoSchema, historyQuery, MemoriaSchema, RedeSchema, SistemaStatus (+16 more)

### Community 115 - "NearbyBusMap.test.tsx"
Cohesion: 0.18
Nodes (10): appended, created, fakeGoogle(), idleCallbacks, imported, markers, paths, point() (+2 more)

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

### Community 120 - "train-status/service/checks.ts"
Cohesion: 0.30
Nodes (5): trainStatusRoutes, FailureSummary, newestFirst(), TrainStatusService, buildSegments()

### Community 121 - "state.ts"
Cohesion: 0.17
Nodes (14): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, DeviceState, statesEqual() (+6 more)

### Community 122 - "google/index.ts"
Cohesion: 0.29
Nodes (10): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+2 more)

### Community 123 - "crons/index.ts"
Cohesion: 0.31
Nodes (5): jobRegistry, cronsRoutes, SCHEDULE_LABELS, CronSettingsService, currentUser()

### Community 124 - "getConnectedDevices"
Cohesion: 0.31
Nodes (6): getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached(), syncConnectedDevices()

### Community 125 - "instrumentLogger.ts"
Cohesion: 0.10
Nodes (25): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, getLogger(), LogAttrs, logError(), logInfo(), setupLoggerProvider(), log (+17 more)

### Community 126 - "Cameras (Xiongmai / iCSee)"
Cohesion: 0.22
Nodes (8): Authenticated reads (DVRIP, TCP 34567), Camera alarms (TCP 15002), Cameras (Xiongmai / iCSee), Discovery (no password), Image, motion, recording, presets and SD card (writes), Network requirement for discovery: the container must be on the cameras' LAN, Network settings (writes), Telemetry

### Community 127 - "Configuration"
Cohesion: 0.33
Nodes (6): Authentication (Authentik forwardAuth), Configuration, Core, Frontend source maps (startup / deploy only), Per-module, Runtime flags

### Community 128 - "Environment"
Cohesion: 0.40
Nodes (5): Code Quality, Environment, Project Conventions, Quick Start, Requirements

### Community 129 - "graphify reference: query, path, explain"
Cohesion: 0.33
Nodes (5): For /graphify explain, For /graphify path, graphify reference: query, path, explain, Step 0 — Constrained query expansion (REQUIRED before traversal), Step 1 — Traversal

### Community 130 - "authentik/index.ts"
Cohesion: 0.36
Nodes (5): authentikRoutes, loginFailedBody, generateMessage(), gotify, sent

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "train-status.test.ts"
Cohesion: 0.22
Nodes (6): ccrBody, cptmBody, fake, liaBody, ticBody, triviaBody

### Community 133 - "registerServiceWorker.test.ts"
Cohesion: 0.40
Nodes (3): registerServiceWorker(), nav, original

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.17
Nodes (14): assistant, assistantConversations, assistantMessages, StoredAction, AssistantUsage, addUsage(), Conversation, LIST_LIMIT (+6 more)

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

### Community 142 - "birthday.test.ts"
Cohesion: 0.06
Nodes (28): birthday, birthdayEvents, birthdayTools(), toView(), birthdayRoutes, NOT_FOUND, sendBirthdayMessage(), EventBody (+20 more)

### Community 143 - "microphone.ts"
Cohesion: 0.13
Nodes (19): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, Microphone, openDevice() (+11 more)

### Community 145 - "service/gmail.ts"
Cohesion: 0.32
Nodes (7): RFC-2047, buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader(), SendInput

### Community 155 - "instrumentDb.ts"
Cohesion: 0.29
Nodes (7): instrumentDb(), parseStatement(), runTraced(), traceQuery(), dbDuration, makeClient(), makeQuery()

### Community 156 - "passwordCrypto.ts"
Cohesion: 0.54
Nodes (6): arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer(), uint8ArrayToHex()

### Community 157 - "chatStream.ts"
Cohesion: 0.29
Nodes (4): ChatRequestBody, streamChat(), REPLY, sent

### Community 158 - "db/auth.ts"
Cohesion: 0.29
Nodes (6): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers

### Community 159 - "BusLines.tsx"
Cohesion: 0.07
Nodes (33): Drawer(), Props, IconButton(), Props, SegmentedControl(), BusLines(), DAY_OPTIONS, EXTRA_LINES_KEY (+25 more)

### Community 161 - "train-status/model.ts"
Cohesion: 0.36
Nodes (6): MONITORED_LINE_CODES, TrainCompany, TrainLineData, TrainLineStatus, StatusCheck, StatusSegment

### Community 162 - "farewell.ts"
Cohesion: 0.33
Nodes (5): FAREWELL, FAREWELL_OR_FILLER, FAREWELL_PHRASES, FILLERS, isFarewell()

### Community 163 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

### Community 164 - "router.test.ts"
Cohesion: 0.47
Nodes (5): baseHandlers(), fake, MAC(), queueDb(), wanRow

## Knowledge Gaps
- **1119 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1114 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1426 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `MeContext.tsx`, `permissions/index.tsx`, `@testing-library/react`, `PresetForm/index.tsx`, `fail`, `frigate/index.tsx`, `nearby-bus/index.tsx`, `package.json`, `VoiceAssistantContext/index.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `provider.test.tsx`, `Toast.tsx`, `BusLines.tsx`, `tuya/index.test.tsx`, `voice-assistant/index.test.tsx`, `LineSearch.test.tsx`, `useStickToBottom.test.tsx`, `RouterStatusPanel/index.tsx`, `voice-assistant/index.tsx`, `HistoryTab.tsx`, `status-platform/index.tsx`, `LiveVideo.test.tsx`, `tuya/types.ts`, `NearbyBusMap.tsx`, `DeviceGrid.test.tsx`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `device`, `TypedText.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `permissions/index.test.tsx`, `LineDiagram.tsx`, `NowTab.tsx`, `SensorHistoryChart.tsx`, `SensorCard/index.tsx`, `NearbyBusMap.test.tsx`?**
  _High betweenness centrality (0.242) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `authentik/index.ts`, `birthday.test.ts`, `package.json`, `jobs.test.ts`, `agent.ts`, `motiva.ts`, `service/calendar.ts`, `permissions/index.ts`, `server/index.ts`, `status-platform/index.tsx`, `tuya/index.ts`, `nearby-bus/model.ts`, `safeEnvGet`, `cameras/service/settings.ts`, `network.ts`, `tplink/index.ts`, `google/index.test.ts`, `service/collect.ts`, `train-status/service/checks.ts`, `google/index.ts`, `crons/index.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Why does `@testing-library/react` connect `@testing-library/react` to `MeContext.tsx`, `permissions/index.tsx`, `PresetForm/index.tsx`, `fail`, `frigate/index.tsx`, `react`, `package.json`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `provider.test.tsx`, `BusLines.tsx`, `tuya/index.test.tsx`, `voice-assistant/index.test.tsx`, `LineSearch.test.tsx`, `useStickToBottom.test.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `tuya/types.ts`, `DeviceGrid.test.tsx`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `device`, `TypedText.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `permissions/index.test.tsx`, `SensorCard/index.tsx`, `NearbyBusMap.test.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1119 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05403348554033485 - nodes in this community are weakly interconnected._
- **Should `train-status/service/fetchers/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14962121212121213 - nodes in this community are weakly interconnected._
- **Should `MeContext.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11576354679802955 - nodes in this community are weakly interconnected._