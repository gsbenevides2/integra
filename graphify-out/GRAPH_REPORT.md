# Graph Report - integra  (2026-12-21)

## Corpus Check
- 565 files · ~285,306 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3681 nodes · 8977 edges · 167 communities (149 shown, 18 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 208 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fd7f5c10`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- tuyaRoutes
- train-status/service/fetchers/index.ts
- permissions/index.test.tsx
- permissions/index.tsx
- sourceMaps.ts
- @testing-library/react
- PresetForm/index.tsx
- GlobalDrawerContext/index.tsx
- audio.ts
- nearby-bus/index.tsx
- useToast
- guard.ts
- accounts.ts
- schema.ts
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
- tuya-db.ts
- recordings.ts
- service/gmail.ts
- useGlobalDrawer
- StatusHistory/index.tsx
- voice-assistant/index.test.tsx
- ErrorBoundary.test.tsx
- router.ts
- service/client.ts
- tuya-tools.test.ts
- agent.ts
- assistant/index.ts
- agent.test.ts
- TuyaMessageSubscribeWebsocket
- sw.test.ts
- assistantRoutes
- openinference.ts
- instrumentLogger.ts
- helpers/auth.ts
- TpLinkClient
- describe.ts
- motiva.ts
- voice-assistant/index.tsx
- service/calendar.ts
- HistoryTab.tsx
- openapi.ts
- devDependencies
- service/index.ts
- server/index.ts
- train-status/model.ts
- LiveVideo.test.tsx
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- nearby-bus/model.ts
- provider.test.tsx
- tplink/index.ts
- ServerMetricsService
- NearbyBusMap.tsx
- PlatformFormModal/index.tsx
- pulsar/client.ts
- syncSettings
- network.ts
- dvrip.ts
- cameras/service/devices.ts
- CameraPage/index.test.tsx
- frigate/index.test.ts
- routerTelemetry.ts
- birthday.test.ts
- NowTab.tsx
- compilerOptions
- withSpan
- Topology/index.tsx
- NetworkMap.tsx
- nearby-bus/index.test.tsx
- Backend
- getConnectedDevices
- TypedText.tsx
- FakeAudioContext
- tplink/index.test.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- eta.test.ts
- cron.test.ts
- Routes
- What You Must Do When Invoked
- instrumentFrontend.ts
- key
- jobs.test.ts
- microphone.ts
- NearbyBusMap.test.tsx
- tuya/service/devices.ts
- cron.ts
- Ciclo de uma rodada
- scripts
- train-status/index.tsx
- stacking.test.ts
- Toast.tsx
- Triggers
- SensorHistoryChart.tsx
- Flow
- ssh.test.ts
- server-metrics.test.ts
- BirthdayService
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- server/index.test.ts
- SensorCard/index.tsx
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- TrainStatusService
- state.ts
- crons/index.ts
- TpLinkSettingsService
- wakeWord.ts
- db/sync.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- authentik/index.ts
- Integra
- cameras/service/settings.ts
- SensorDrawerContent/index.test.tsx
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- tuya-fixtures.ts
- conversation.test.ts
- watch.sh
- StationSearch.tsx
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts
- tuya/index.test.tsx
- tplink/service/devices.ts
- cloudflareSpeedtest.ts
- registerServiceWorker.test.ts
- react
- DatePicker.tsx
- ResourceType
- cloudflareBypass.test.ts
- LineSearch.test.tsx
- DeviceGrid.test.tsx
- db/birthday.ts
- BusLines.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 169 edges
2. `useToast()` - 92 edges
3. `@testing-library/react` - 70 edges
4. `withSpan()` - 45 edges
5. `safeEnvGet()` - 40 edges
6. `fail()` - 37 edges
7. `tuyaRoutes` - 34 edges
8. `zod` - 33 edges
9. `Button()` - 33 edges
10. `useConfirm()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `Probe()` --calls--> `useMe()`  [EXTRACTED]
  test/public/components/me.test.tsx → public/components/MeContext.tsx
- `Bad()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `Trigger()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `make()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/client.test.ts → server/modules/cameras/service/recordings.ts
- `mk()` --calls--> `TpLinkClient`  [EXTRACTED]
  test/server/modules/tplink/service/client.test.ts → server/modules/tplink/service/client.ts

## Import Cycles
- None detected.

## Communities (167 total, 18 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.09
Nodes (37): getCamerasEdenClient(), CameraDescription, cameras(), DeviceTab(), Dialog, DIALOG_TITLES, ImportButton(), Sections() (+29 more)

### Community 1 - "tuyaRoutes"
Cohesion: 0.15
Nodes (4): tuyaRoutes, DeviceCommand, DeviceService, PresetService

### Community 2 - "train-status/service/fetchers/index.ts"
Cohesion: 0.15
Nodes (23): ProcessedTrainLine, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine, fetchCPTMLines(), processCPTMLines(), getTrainLinesStatus() (+15 more)

### Community 3 - "permissions/index.test.tsx"
Cohesion: 0.08
Nodes (26): Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, isAccessDenied(), PERMISSION_DENIED_MESSAGE (+18 more)

### Community 4 - "permissions/index.tsx"
Cohesion: 0.10
Nodes (23): Content(), initialsOf(), useMe(), getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants (+15 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.15
Nodes (21): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+13 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.17
Nodes (21): @testing-library/react, pick(), Call, fail(), Handler, mockTuyaFetch(), btn(), field() (+13 more)

### Community 7 - "PresetForm/index.tsx"
Cohesion: 0.08
Nodes (52): Props, RingPicker(), Props, Slider(), DeviceCard(), LampControls(), Tab, TABS (+44 more)

### Community 8 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.03
Nodes (92): DASHBOARD_LIST, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, ApiCall, fail(), fakeRecharts(), Handler (+84 more)

### Community 9 - "audio.ts"
Cohesion: 0.10
Nodes (24): acquireElevenLabsSlot(), AudioService, DEFAULT_ELEVENLABS_MODEL, DEFAULT_TTS_MODEL, DEFAULT_VOICE, ELEVENLABS_API_URL, ELEVENLABS_OUTPUT_FORMAT, ELEVENLABS_RETRY_DELAYS_MS (+16 more)

### Community 10 - "nearby-bus/index.tsx"
Cohesion: 0.14
Nodes (25): LineCard(), money(), getNearbyBusEdenClient(), etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), lineColor() (+17 more)

### Community 11 - "useToast"
Cohesion: 0.06
Nodes (70): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+62 more)

### Community 12 - "guard.ts"
Cohesion: 0.13
Nodes (37): zod, BirthdayRow, MONTHS, cronTools(), defaultAccount(), gmailTools(), requireScope(), resolveLabel() (+29 more)

### Community 13 - "accounts.ts"
Cohesion: 0.10
Nodes (27): google, googleAccounts, eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody (+19 more)

### Community 14 - "schema.ts"
Cohesion: 0.07
Nodes (34): DiskUsage(), usageColor(), cloudflare, drizzle-orm, bypassToken, cloudflare, cronJobSettings, crons (+26 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (36): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+28 more)

### Community 16 - "platforms.ts"
Cohesion: 0.06
Nodes (48): platforms, platformStatusChecks, platformStatusEnum, platformTypeEnum, statusPlatform, statusPlatformRoutes, checkPlatformsStatus(), PlatformBody (+40 more)

### Community 17 - "camerasRoutes"
Cohesion: 0.15
Nodes (15): camerasRoutes, CameraInput, CameraDeviceService, cameraReplied(), configPatcher(), connect(), DvripClient, DvripError (+7 more)

### Community 18 - "safeEnvGet"
Cohesion: 0.15
Nodes (23): cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), frigateFetch(), frigateLiveStream() (+15 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (34): checkTrainLinesAlarm(), MONITORED_LINE_CODES, ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey() (+26 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+32 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.08
Nodes (33): streamChat(), AssistantImage, addUsage(), AssistantMessage, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS (+25 more)

### Community 22 - "voice.ts"
Cohesion: 0.10
Nodes (14): FAKE_SAMPLE_RATE, FakePort, FakeRecognizer, FakeVoskClient, FakeWorkletNode, installVoiceFakes(), Listener, realMediaDevices (+6 more)

### Community 23 - "SensorService"
Cohesion: 0.10
Nodes (3): HistoryService, handleSensorReport(), SensorService

### Community 24 - "authz.ts"
Cohesion: 0.06
Nodes (47): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers, meRoutes, grantCreatorOrRollback() (+39 more)

### Community 25 - "tuya-db.ts"
Cohesion: 0.13
Nodes (17): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, chain, fakeDbCalls, fakeDbResults, installFakeDb() (+9 more)

### Community 26 - "recordings.ts"
Cohesion: 0.12
Nodes (22): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+14 more)

### Community 27 - "service/gmail.ts"
Cohesion: 0.11
Nodes (16): RFC-2047, cleanAccessCodeEmails(), Classification, classificationSchema, destinationFor(), extractPayslips(), PAYSLIP_SENDERS, buildRawMessage() (+8 more)

### Community 28 - "useGlobalDrawer"
Cohesion: 0.07
Nodes (33): DashboardData, GlobalDrawerProvider(), useGlobalDrawer(), IconButton(), getBirthdayEdenClient(), EventFormModal(), EventFormValues, Props (+25 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "voice-assistant/index.test.tsx"
Cohesion: 0.09
Nodes (19): controlledStream(), holdChat(), ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER (+11 more)

### Community 31 - "ErrorBoundary.test.tsx"
Cohesion: 0.10
Nodes (16): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+8 more)

### Community 32 - "router.ts"
Cohesion: 0.12
Nodes (30): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), HOST_CONNECTION, isAlreadyExistsResponse(), KnownHost, listDHCPEntry(), listFirewallChains() (+22 more)

### Community 33 - "service/client.ts"
Cohesion: 0.17
Nodes (16): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClientOptions, tracer, aesDecrypt(), aesEncrypt(), md5Hex() (+8 more)

### Community 34 - "tuya-tools.test.ts"
Cohesion: 0.08
Nodes (24): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+16 more)

### Community 35 - "agent.ts"
Cohesion: 0.11
Nodes (21): @openrouter/agent, logWarn(), EmitStreamEvent, AssistantAgent, buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage (+13 more)

### Community 36 - "assistant/index.ts"
Cohesion: 0.11
Nodes (23): ChatRequestBody, assistantUserSettings, log, VOSK_MODEL_FILE, voskAssetRoutes, AssistantConfig, AssistantSettings, ChatBody (+15 more)

### Community 37 - "agent.test.ts"
Cohesion: 0.06
Nodes (27): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, FakeOpenRouter, Message (+19 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "assistantRoutes"
Cohesion: 0.19
Nodes (7): assistantRoutes, toSummary(), ConversationService, titleFrom(), call(), send(), spies

### Community 41 - "openinference.ts"
Cohesion: 0.06
Nodes (59): instrumentDb(), parseStatement(), runTraced(), traceQuery(), headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody() (+51 more)

### Community 42 - "instrumentLogger.ts"
Cohesion: 0.15
Nodes (15): getLogger(), LogAttrs, logError(), logInfo(), setupLoggerProvider(), log, sweepAssistantImages(), sweepOrphanImages() (+7 more)

### Community 43 - "helpers/auth.ts"
Cohesion: 0.07
Nodes (20): authzTestOverride, installTestAuthz(), TEST_USER, saved, url(), checkIfIsValid, cloudflareRoutes, createToken (+12 more)

### Community 44 - "TpLinkClient"
Cohesion: 0.27
Nodes (3): TpLinkClient, withSpan(), getStatus()

### Community 45 - "describe.ts"
Cohesion: 0.14
Nodes (16): DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items, LOG_TYPES (+8 more)

### Community 46 - "motiva.ts"
Cohesion: 0.17
Nodes (20): motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse, COMMUTE_LEGS, CommuteLeg, LineDepartures, MotivaLine (+12 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.07
Nodes (38): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+30 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.13
Nodes (22): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy(), googleRoutes (+14 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (19): dayLabel(), dayRange(), DaySummary, FrigateEvent, getJson(), HistoryTab(), hourOf(), unix() (+11 more)

### Community 50 - "openapi.ts"
Cohesion: 0.13
Nodes (19): author, email, name, url, description, displayName, license, name (+11 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "service/index.ts"
Cohesion: 0.10
Nodes (38): LAST_MANAGER, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, createResourceGrant(), createRouteGrant(), deleteResourceGrant() (+30 more)

### Community 53 - "server/index.ts"
Cohesion: 0.22
Nodes (8): elysia, @elysia/static, builtAssets(), app, devOverrideWarning, server, cloudflareRoutes, historyQuery

### Community 54 - "train-status/model.ts"
Cohesion: 0.15
Nodes (14): FailureSummary, TRAIN_LINES, TrainCompany, TrainLineData, TrainLineStatus, buildSegments(), StatusCheck, StatusSegment (+6 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.14
Nodes (19): DEVICE_AS_SENSOR, SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery, includeHiddenQuery (+11 more)

### Community 58 - "nearby-bus/model.ts"
Cohesion: 0.12
Nodes (30): nearbyBusRoutes, Arrival, CATALOG_URL, DayType, DEFAULT_SPEED_KMH, LINE_CODE, MAX_ARRIVALS, NEARBY_BUS_LINES (+22 more)

### Community 59 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.13
Nodes (10): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, getRouterClient() (+2 more)

### Community 61 - "ServerMetricsService"
Cohesion: 0.23
Nodes (5): serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), parseUnitValue(), ServerMetricsService

### Community 62 - "NearbyBusMap.tsx"
Cohesion: 0.19
Nodes (18): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+10 more)

### Community 63 - "PlatformFormModal/index.tsx"
Cohesion: 0.21
Nodes (17): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HistoryModal(), isValidPlatform(), PlatformFields(), PlatformFormModal() (+9 more)

### Community 64 - "pulsar/client.ts"
Cohesion: 0.16
Nodes (20): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+12 more)

### Community 65 - "syncSettings"
Cohesion: 0.21
Nodes (10): CircuitBreakerState, CONFIG, errorStates, getCircuitBreakerState(), log, recordError(), recordSuccess(), shouldThrottle() (+2 more)

### Community 66 - "network.ts"
Cohesion: 0.08
Nodes (35): discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer (+27 more)

### Community 67 - "dvrip.ts"
Cohesion: 0.11
Nodes (24): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_OK (+16 more)

### Community 68 - "cameras/service/devices.ts"
Cohesion: 0.12
Nodes (19): NetworkSettingsInput, ALARM_CONFIGS, ALARM_SERVER_PORT, EVENT_LABELS, extractMessages(), forwardAlarm(), handleAlarm(), ipToHex() (+11 more)

### Community 70 - "frigate/index.test.ts"
Cohesion: 0.17
Nodes (6): cameraSnapshot(), env, FakeWebSocket, get(), login, sent

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.11
Nodes (27): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-logs, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions (+19 more)

### Community 72 - "birthday.test.ts"
Cohesion: 0.29
Nodes (8): NOT_FOUND, sendBirthdayMessage(), daysInMonth(), EventBody, buildBirthdayMessage(), fake, gotify, sent

### Community 73 - "NowTab.tsx"
Cohesion: 0.17
Nodes (14): getMotivaTrilhosEdenClient(), LegCard(), LINE_COLORS, eta(), LineDiagram(), shortName(), STATUS_STYLE, TrainLineRow (+6 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "withSpan"
Cohesion: 0.11
Nodes (14): StoredImage, withSpan(), toChatRequest(), buildInput(), ChatRequest, IMAGE_ROUTE, IMAGE_URL_TTL_SECONDS, ImageStorage (+6 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.08
Nodes (31): DeviceGrid(), Filter, FILTERS, GridDevice, kindLabel(), rank(), buildTopology(), hexOnly() (+23 more)

### Community 77 - "NetworkMap.tsx"
Cohesion: 0.10
Nodes (28): along(), Dir, dist(), DOT_R, ends(), Entry, Label, labelFor() (+20 more)

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "getConnectedDevices"
Cohesion: 0.27
Nodes (8): getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached(), listKnownHosts(), mergeConnectedDevices(), preferKnown()

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "FakeAudioContext"
Cohesion: 0.17
Nodes (3): FakeAudioContext, FakeBufferSource, node()

### Community 83 - "tplink/index.test.ts"
Cohesion: 0.13
Nodes (14): createFakeDb(), fake, sent, fake, restartNetwork, seen, syncSettings, fake (+6 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "eta.test.ts"
Cohesion: 0.18
Nodes (17): PortalVehicle, alongRoute(), decodePolyline(), findNearbyStops(), haversine(), rad(), SAT, SUN (+9 more)

### Community 87 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "instrumentFrontend.ts"
Cohesion: 0.20
Nodes (14): fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), APP_VERSION, @openobserve/browser-logs (+6 more)

### Community 91 - "key"
Cohesion: 0.17
Nodes (8): ws, key(), encrypt(), FakeWebSocket, installFakeWs(), frame(), make(), frame()

### Community 92 - "jobs.test.ts"
Cohesion: 0.09
Nodes (21): googleapis, ChatCompletionResponse, chatJson(), MessageContent, chain, installDb(), real, restoreDb() (+13 more)

### Community 93 - "microphone.ts"
Cohesion: 0.12
Nodes (21): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, Microphone, openDevice() (+13 more)

### Community 94 - "NearbyBusMap.test.tsx"
Cohesion: 0.18
Nodes (10): appended, created, fakeGoogle(), idleCallbacks, imported, markers, paths, point() (+2 more)

### Community 95 - "tuya/service/devices.ts"
Cohesion: 0.09
Nodes (28): @tuya/tuya-connector-nodejs, DATA_CENTERS, getDeviceDetail(), getDevicesMacs(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands(), tuya (+20 more)

### Community 96 - "cron.ts"
Cohesion: 0.11
Nodes (22): CronJobEntry, jobDefinitions, jobRegistry, log, registerCrons(), tracedCronJob(), tracer, cacheRequests (+14 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, assistant:model, assistant:voices, build:web, db:studio, db:sync, dev, lint (+3 more)

### Community 99 - "train-status/index.tsx"
Cohesion: 0.17
Nodes (15): getTrainStatusEdenClient(), Card(), Props, STATUS_DOT, STATUS_LABEL, CardSkeleton(), HEALTHY_STATUSES, HistoryModal() (+7 more)

### Community 102 - "Toast.tsx"
Cohesion: 0.09
Nodes (30): ConfirmDialog(), ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmProvider(), ConfirmState, DEFAULT_STATE, useConfirm() (+22 more)

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "SensorHistoryChart.tsx"
Cohesion: 0.12
Nodes (24): formatTime(), MemoryChart(), Point, formatTime(), NetworkChart(), Point, formatTime(), Point (+16 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "ssh.test.ts"
Cohesion: 0.18
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 108 - "server-metrics.test.ts"
Cohesion: 0.20
Nodes (10): DiscoSchema, historyQuery, MemoriaSchema, RedeSchema, SistemaStatus, SistemaStatusSchema, fake, realSsh (+2 more)

### Community 109 - "BirthdayService"
Cohesion: 0.36
Nodes (4): birthdayTools(), toView(), birthdayRoutes, BirthdayService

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

### Community 115 - "SensorCard/index.tsx"
Cohesion: 0.36
Nodes (6): batteryLabel(), formatHumidity(), formatTemperature(), SensorCard(), sensor(), r()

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

### Community 120 - "TrainStatusService"
Cohesion: 0.31
Nodes (4): trainStatusRoutes, checkTrainLinesStatus(), newestFirst(), TrainStatusService

### Community 121 - "state.ts"
Cohesion: 0.12
Nodes (14): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, TuyaEventBus, tuyaEvents, DeviceState (+6 more)

### Community 122 - "crons/index.ts"
Cohesion: 0.31
Nodes (5): isEnabled(), cronsRoutes, SCHEDULE_LABELS, CronSettingsService, currentUser()

### Community 124 - "wakeWord.ts"
Cohesion: 0.22
Nodes (10): isWakePhrase(), loadModel(), MODEL_URL, startWakeWord(), WAKE_COOLDOWN_MS, WAKE_PHRASES, WakeWordEngine, WASM_URL (+2 more)

### Community 125 - "db/sync.ts"
Cohesion: 0.19
Nodes (9): DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), database, error, log (+1 more)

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

### Community 132 - "cameras/service/settings.ts"
Cohesion: 0.10
Nodes (26): cameraDevices, camerasSchema, presetThumbnails, cameraCall(), cameraBody, cameraSettingsBody, CameraSettingsInput, formatBody (+18 more)

### Community 133 - "SensorDrawerContent/index.test.tsx"
Cohesion: 0.22
Nodes (6): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts()

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.14
Nodes (16): assistant, assistantConversations, assistantMessages, StoredAction, AssistantAction, AssistantUsage, addUsage(), Conversation (+8 more)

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

### Community 142 - "tuya-fixtures.ts"
Cohesion: 0.27
Nodes (7): device(), state(), r(), last(), Over, setup(), r()

### Community 143 - "conversation.test.ts"
Cohesion: 0.28
Nodes (3): makeFakeDb(), fake, fake

### Community 145 - "StationSearch.tsx"
Cohesion: 0.32
Nodes (6): norm(), Props, SearchableStation, StationSearch(), suggest(), stations

### Community 155 - "tuya/index.test.tsx"
Cohesion: 0.25
Nodes (4): Data, full, intervalSpy, timers

### Community 156 - "tplink/service/devices.ts"
Cohesion: 0.15
Nodes (16): DeviceInput, DeviceInterfaceInput, DeviceType, arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer() (+8 more)

### Community 157 - "cloudflareSpeedtest.ts"
Cohesion: 0.48
Nodes (6): CloudflareSpeedtestResult, measureDownloadMbps(), measureLatencyMs(), measureUploadMbps(), median(), runCloudflareSpeedtest()

### Community 158 - "registerServiceWorker.test.ts"
Cohesion: 0.40
Nodes (3): registerServiceWorker(), nav, original

### Community 159 - "react"
Cohesion: 0.08
Nodes (29): Drawer(), Props, DeviceHistoryChart(), formatTime(), HistoryEntry, CONNECTION_LABEL, RouterStatus, RouterStatusPanel() (+21 more)

### Community 160 - "DatePicker.tsx"
Cohesion: 0.39
Nodes (8): DatePicker(), iso(), MONTHS, pad(), parse(), Props, show(), WEEKDAYS

### Community 161 - "ResourceType"
Cohesion: 0.47
Nodes (6): Catalog, ResourceGrantRow, ResourceGrantView, ResourceOption, ResourceAction, ResourceType

### Community 163 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

### Community 164 - "DeviceGrid.test.tsx"
Cohesion: 0.40
Nodes (3): d(), devices, order()

### Community 168 - "BusLines.tsx"
Cohesion: 0.10
Nodes (25): Props, SegmentedControl(), BusLines(), DAY_OPTIONS, EXTRA_LINES_KEY, savedExtraLines(), EmtuTab(), cellStyle() (+17 more)

## Knowledge Gaps
- **1150 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1145 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1459 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `permissions/index.test.tsx`, `permissions/index.tsx`, `SensorDrawerContent/index.test.tsx`, `@testing-library/react`, `PresetForm/index.tsx`, `GlobalDrawerContext/index.tsx`, `nearby-bus/index.tsx`, `useToast`, `schema.ts`, `package.json`, `tuya-fixtures.ts`, `StationSearch.tsx`, `VoiceAssistantContext/index.tsx`, `tuya/index.test.tsx`, `useGlobalDrawer`, `StatusHistory/index.tsx`, `voice-assistant/index.test.tsx`, `ErrorBoundary.test.tsx`, `DatePicker.tsx`, `LineSearch.test.tsx`, `DeviceGrid.test.tsx`, `BusLines.tsx`, `voice-assistant/index.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `provider.test.tsx`, `NearbyBusMap.tsx`, `PlatformFormModal/index.tsx`, `CameraPage/index.test.tsx`, `NowTab.tsx`, `Topology/index.tsx`, `NetworkMap.tsx`, `nearby-bus/index.test.tsx`, `TypedText.tsx`, `tplink/index.test.tsx`, `NearbyBusMap.test.tsx`, `train-status/index.tsx`, `Toast.tsx`, `SensorHistoryChart.tsx`, `useStickToBottom.test.tsx`, `SensorCard/index.tsx`?**
  _High betweenness centrality (0.239) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `network.ts`, `tuya-tools.test.ts`, `assistant/index.ts`, `cameras/service/devices.ts`, `cameras/service/settings.ts`, `service/conversation.ts`, `birthday.test.ts`, `accounts.ts`, `package.json`, `platforms.ts`, `service/index.ts`, `train-status/model.ts`, `authz.ts`, `state.ts`, `tplink/service/devices.ts`, `tuya/service/devices.ts`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `authentik/index.ts`, `cameras/service/settings.ts`, `accounts.ts`, `package.json`, `safeEnvGet`, `service/gmail.ts`, `agent.ts`, `assistant/index.ts`, `motiva.ts`, `service/calendar.ts`, `service/index.ts`, `server/index.ts`, `tuya/index.ts`, `nearby-bus/model.ts`, `tplink/index.ts`, `PlatformFormModal/index.tsx`, `network.ts`, `birthday.test.ts`, `jobs.test.ts`, `server-metrics.test.ts`, `crons/index.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1150 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09408033826638477 - nodes in this community are weakly interconnected._
- **Should `train-status/service/fetchers/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14717741935483872 - nodes in this community are weakly interconnected._
- **Should `permissions/index.test.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07681365576102418 - nodes in this community are weakly interconnected._