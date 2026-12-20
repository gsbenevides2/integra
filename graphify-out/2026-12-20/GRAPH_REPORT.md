# Graph Report - integra  (2026-12-20)

## Corpus Check
- 535 files · ~262,716 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3473 nodes · 8416 edges · 158 communities (142 shown, 16 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 200 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `909f44d0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useToast
- nearby-bus/index.tsx
- train-status/service/fetchers/index.ts
- birthday.test.ts
- audio.ts
- sourceMaps.ts
- tuya-fixtures.ts
- tuya/component/DeviceDrawerContent/index.tsx
- @testing-library/react
- discovery.ts
- train-status.test.ts
- permissions/index.ts
- guard.ts
- accounts.ts
- schema.ts
- package.json
- status-platform/service/fetchers/index.ts
- cameras/service/settings.ts
- service/index.ts
- service/alarm.ts
- dependencies
- VoiceAssistantContext/index.tsx
- FakeAudioContext
- tuyaRoutes
- authz.ts
- tuya-db.ts
- recordings.ts
- service/gmail.ts
- GlobalDrawerContext/index.tsx
- StatusHistory/index.tsx
- transcriber.ts
- Toast.tsx
- router.ts
- devLocal.test.ts
- MeContext.tsx
- jobs.test.ts
- agent.ts
- helpers.ts
- passwordCrypto.ts
- sw.test.ts
- service/images.ts
- openinference.ts
- permissions/index.tsx
- helpers/auth.ts
- service/client.ts
- tuya/index.tsx
- motiva.ts
- status-platform/index.test.tsx
- service/calendar.ts
- HistoryTab.tsx
- server/index.ts
- devDependencies
- train-status/index.tsx
- describe.ts
- status-platform/index.tsx
- LiveVideo.test.tsx
- train-status/index.test.tsx
- tuya/index.ts
- voice-assistant/index.test.tsx
- safeEnvGet
- tplink/index.ts
- server-metrics/index.tsx
- cameras/index.ts
- sensors.ts
- pulsar/index.ts
- tuya/service/devices.ts
- server/index.test.ts
- dvrip.ts
- frigate/index.test.ts
- cameras/service/devices.ts
- instrumentFrontend.ts
- routerTelemetry.ts
- service/conversation.ts
- DeviceTab.test.tsx
- compilerOptions
- ErrorBoundary.test.tsx
- Topology/index.tsx
- SensorHistoryChart.tsx
- nearby-bus/index.test.tsx
- Backend
- withSpan
- TypedText.tsx
- instrumentLogger.ts
- alarms.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- network.test.ts
- cameras/service/devices.test.ts
- Routes
- What You Must Do When Invoked
- service/collect.ts
- key
- birthday/index.tsx
- AudioService
- microphone.ts
- cloud/client.ts
- cron.ts
- Ciclo de uma rodada
- scripts
- payslipExtractor.ts
- wakeWord.ts
- CameraDeviceService
- Triggers
- tools/calendar.ts
- react
- Flow
- instrumentDb.ts
- pulsar/client.ts
- image-tools.test.ts
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- train-status/index.ts
- speechStream.ts
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- crons/index.ts
- tuya-tools.test.ts
- SensorCard/index.tsx
- CameraPage/index.tsx
- instrumentGaxios.test.ts
- db/sync.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- gotify.ts
- Integra
- VoiceAssistantContext/audio.test.ts
- cloudflareBypass.test.ts
- AGENTS.md
- assistant/index.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- chatStream.ts
- AssistantAction
- watch.sh
- FakeVoskClient
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts
- useStickToBottom.test.tsx
- url
- router.test.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 151 edges
2. `useToast()` - 86 edges
3. `@testing-library/react` - 61 edges
4. `withSpan()` - 45 edges
5. `safeEnvGet()` - 39 edges
6. `tuyaRoutes` - 34 edges
7. `fail()` - 34 edges
8. `useGlobalDrawer()` - 33 edges
9. `Button()` - 32 edges
10. `zod` - 31 edges

## Surprising Connections (you probably didn't know these)
- `make()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/client.test.ts → server/modules/cameras/service/recordings.ts
- `Ask()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx
- `Bad1()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx
- `Bad2()` --calls--> `useConfirmState()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx
- `Probe()` --calls--> `useGlobalDrawer()`  [EXTRACTED]
  test/public/components/GlobalDrawerContext/index.test.tsx → public/components/GlobalDrawerContext/index.tsx

## Import Cycles
- None detected.

## Communities (158 total, 16 thin omitted)

### Community 0 - "useToast"
Cohesion: 0.07
Nodes (55): ConfirmDialog(), ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmProvider(), ConfirmState, DEFAULT_STATE, useConfirm() (+47 more)

### Community 1 - "nearby-bus/index.tsx"
Cohesion: 0.05
Nodes (60): getNearbyBusEdenClient(), etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), lineColor(), placeName(), streetName() (+52 more)

### Community 2 - "train-status/service/fetchers/index.ts"
Cohesion: 0.17
Nodes (20): ProcessedTrainLine, TRAIN_LINES, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine, fetchCPTMLines(), processCPTMLines() (+12 more)

### Community 3 - "birthday.test.ts"
Cohesion: 0.06
Nodes (26): birthday, birthdayEvents, birthdayRoutes, NOT_FOUND, sendBirthdayMessage(), EventBody, BirthdayService, buildBirthdayMessage() (+18 more)

### Community 4 - "audio.ts"
Cohesion: 0.13
Nodes (17): DEFAULT_ELEVENLABS_MODEL, DEFAULT_TTS_MODEL, DEFAULT_VOICE, ELEVENLABS_API_URL, ELEVENLABS_OUTPUT_FORMAT, ELEVENLABS_RETRY_DELAYS_MS, ElevenLabsVoice, elevenLabsWaiting (+9 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.15
Nodes (22): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+14 more)

### Community 6 - "tuya-fixtures.ts"
Cohesion: 0.06
Nodes (41): EMPTY_PRESET_DRAFT, Call, fail(), Handler, mockTuyaFetch(), btn(), device(), field() (+33 more)

### Community 7 - "tuya/component/DeviceDrawerContent/index.tsx"
Cohesion: 0.09
Nodes (49): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), Props, Switch() (+41 more)

### Community 8 - "@testing-library/react"
Cohesion: 0.05
Nodes (44): googleAccountsDashboard, @testing-library/react, ApiCall, fail(), Handler, Reply, useApi(), Providers() (+36 more)

### Community 9 - "discovery.ts"
Cohesion: 0.32
Nodes (7): discoverCameras(), DiscoveredCamera, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer

### Community 10 - "train-status.test.ts"
Cohesion: 0.18
Nodes (11): TrainCompany, TrainLineData, TrainLineStatus, buildSegments(), StatusCheck, StatusSegment, ccrBody, cptmBody (+3 more)

### Community 11 - "permissions/index.ts"
Cohesion: 0.17
Nodes (19): LAST_MANAGER, meRoutes, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, createResourceGrant(), createRouteGrant() (+11 more)

### Community 12 - "guard.ts"
Cohesion: 0.12
Nodes (40): zod, EmitStreamEvent, toDataUrl(), BirthdayRow, birthdayTools(), MONTHS, toView(), cronTools() (+32 more)

### Community 13 - "accounts.ts"
Cohesion: 0.09
Nodes (28): google, googleAccounts, eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody (+20 more)

### Community 14 - "schema.ts"
Cohesion: 0.08
Nodes (34): drizzle-orm, bypassToken, cloudflare, db, platforms, platformStatusChecks, platformStatusEnum, platformTypeEnum (+26 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (36): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+28 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "cameras/service/settings.ts"
Cohesion: 0.11
Nodes (25): CameraSettingsInput, cameraReplied(), configPatcher(), connect(), redactSecrets(), DvripClient, DvripError, session() (+17 more)

### Community 18 - "service/index.ts"
Cohesion: 0.09
Nodes (33): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers, Catalog, GrantStatus (+25 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (36): checkTrainLinesAlarm(), ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey(), buildAlarmMessage() (+28 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+32 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.15
Nodes (22): addUsage(), CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE, readWakePreference(), RESUME_WINDOW_MS (+14 more)

### Community 22 - "FakeAudioContext"
Cohesion: 0.17
Nodes (3): FakeAudioContext, FakeBufferSource, node()

### Community 23 - "tuyaRoutes"
Cohesion: 0.09
Nodes (7): grantCreatorOrRollback(), tuyaRoutes, HistoryService, PresetService, handleSensorReport(), SensorService, revokeResourceGrants()

### Community 24 - "authz.ts"
Cohesion: 0.08
Nodes (34): ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER, AUTH_USERNAME_HEADER, authz, AUTHZ_PLUGIN_NAME (+26 more)

### Community 25 - "tuya-db.ts"
Cohesion: 0.14
Nodes (16): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, chain, fakeDbCalls, fakeDbResults, installFakeDb() (+8 more)

### Community 26 - "recordings.ts"
Cohesion: 0.12
Nodes (21): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+13 more)

### Community 27 - "service/gmail.ts"
Cohesion: 0.14
Nodes (13): RFC-2047, googleRoutes, cleanAccessCodeEmails(), extractPayslips(), buildRawMessage(), EmailContent, EmailLabel, EmailSummary (+5 more)

### Community 28 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.11
Nodes (22): DASHBOARD_LIST, DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, GlobalDrawerProvider(), useGlobalDrawer(), cronsDashboard (+14 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "transcriber.ts"
Cohesion: 0.22
Nodes (11): Microphone, Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript() (+3 more)

### Community 31 - "Toast.tsx"
Cohesion: 0.08
Nodes (30): Drawer(), Props, IconButton(), ToastContainer(), typeClasses, typeIcons, Toast, ToastAction (+22 more)

### Community 32 - "router.ts"
Cohesion: 0.07
Nodes (53): mac-oui-lookup, logWarn(), syncTpLinkData(), CircuitBreakerState, CONFIG, errorStates, getCircuitBreakerState(), log (+45 more)

### Community 33 - "devLocal.test.ts"
Cohesion: 0.15
Nodes (4): cleanups, FakeSocketConstructor, FakeWebSocket, FetchCall

### Community 34 - "MeContext.tsx"
Cohesion: 0.12
Nodes (21): Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, useMe(), isAccessDenied() (+13 more)

### Community 35 - "jobs.test.ts"
Cohesion: 0.10
Nodes (18): googleapis, ChatCompletionResponse, MessageContent, chain, installDb(), real, restoreDb(), state (+10 more)

### Community 36 - "agent.ts"
Cohesion: 0.10
Nodes (21): @openrouter/agent, AssistantAgent, buildInput(), buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage, loadExtraInstructions() (+13 more)

### Community 37 - "helpers.ts"
Cohesion: 0.08
Nodes (19): FakeRecognizer, row, spies, cal, spies, spies, items, spies (+11 more)

### Community 38 - "passwordCrypto.ts"
Cohesion: 0.54
Nodes (6): arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer(), uint8ArrayToHex()

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "service/images.ts"
Cohesion: 0.16
Nodes (9): toChatRequest(), IMAGE_ROUTE, IMAGE_URL_TTL_SECONDS, ImageStorage, ORPHAN_GRACE_MS, prefixOf(), S3_ATTRS, tracer (+1 more)

### Community 41 - "openinference.ts"
Cohesion: 0.10
Nodes (42): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, httpClientDuration, asArray(), asNumber() (+34 more)

### Community 42 - "permissions/index.tsx"
Cohesion: 0.11
Nodes (20): getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants, isResourceFullyGranted(), KIND_LABELS, matchesSearch() (+12 more)

### Community 43 - "helpers/auth.ts"
Cohesion: 0.10
Nodes (16): authzTestOverride, installTestAuthz(), TEST_USER, checkIfIsValid, cloudflareRoutes, createToken, FakeRules, inativateToken (+8 more)

### Community 44 - "service/client.ts"
Cohesion: 0.11
Nodes (20): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClient, TpLinkClientOptions, tracer, withSpan(), aesDecrypt() (+12 more)

### Community 45 - "tuya/index.tsx"
Cohesion: 0.07
Nodes (57): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+49 more)

### Community 46 - "motiva.ts"
Cohesion: 0.18
Nodes (10): motivaTrilhosRoutes, APIM_HOST, COMMUTE_LEGS, CommuteLeg, LegStatus, NextTrainEntry, cache, commuteStatus() (+2 more)

### Community 47 - "status-platform/index.test.tsx"
Cohesion: 0.11
Nodes (14): malformed(), calls, Cfg, resourceOptions, routeOptions, users, calls, history() (+6 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.16
Nodes (13): BRAZILIAN_HOLIDAYS_CALENDAR_ID, Calendar, CalendarService, clampResults(), EventInput, EventQuery, formatEvent(), isNotFound() (+5 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (18): dayLabel(), dayRange(), DaySummary, FrigateEvent, getJson(), HistoryTab(), hourOf(), unix() (+10 more)

### Community 50 - "server/index.ts"
Cohesion: 0.09
Nodes (28): author, email, name, url, description, displayName, license, name (+20 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "train-status/index.tsx"
Cohesion: 0.18
Nodes (15): getTrainStatusEdenClient(), Card(), Props, STATUS_DOT, STATUS_LABEL, CardSkeleton(), HEALTHY_STATUSES, HistoryModal() (+7 more)

### Community 53 - "describe.ts"
Cohesion: 0.14
Nodes (16): DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items, LOG_TYPES (+8 more)

### Community 54 - "status-platform/index.tsx"
Cohesion: 0.21
Nodes (17): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HistoryModal(), isValidPlatform(), PlatformFields(), PlatformFormModal() (+9 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.13
Nodes (5): CameraCard(), LiveVideo(), FakeBuffer, FakeSource, sources

### Community 56 - "train-status/index.test.tsx"
Cohesion: 0.16
Nodes (11): fakeRecharts(), history, realRecharts, speedtest, calls, history(), historyFn(), iso() (+3 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.13
Nodes (21): DEVICE_AS_SENSOR, SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery, includeHiddenQuery (+13 more)

### Community 58 - "voice-assistant/index.test.tsx"
Cohesion: 0.05
Nodes (46): sse(), controlledStream(), FakePort, FakeWorkletNode, installVoiceFakes(), Listener, realMediaDevices, replyEvents() (+38 more)

### Community 59 - "safeEnvGet"
Cohesion: 0.17
Nodes (21): cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), cameraSnapshot(), frigateFetch() (+13 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.08
Nodes (15): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+7 more)

### Community 61 - "server-metrics/index.tsx"
Cohesion: 0.12
Nodes (18): getServerMetricsEdenClient(), DiskUsage(), usageColor(), formatTime(), MemoryChart(), Point, formatTime(), NetworkChart() (+10 more)

### Community 62 - "cameras/index.ts"
Cohesion: 0.23
Nodes (14): cameraCall(), camerasRoutes, cameraBody, cameraSettingsBody, formatBody, networkSettingsBody, presetBody, recordingFileQuery (+6 more)

### Community 63 - "sensors.ts"
Cohesion: 0.13
Nodes (14): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+6 more)

### Community 64 - "pulsar/index.ts"
Cohesion: 0.13
Nodes (9): logError(), TuyaMessageSubscribeWebsocket, log, recordError(), recordEvent(), REGIONS, startConnectionSpan(), startTuyaPulsar() (+1 more)

### Community 65 - "tuya/service/devices.ts"
Cohesion: 0.10
Nodes (32): clamp(), hexToRgb(), hsvToRgb(), rgbToHex(), rgbToHsv(), WorkMode, TuyaStatusEntry, CloudCodes (+24 more)

### Community 66 - "server/index.test.ts"
Cohesion: 0.12
Nodes (16): MANAGER_ROUTE_KEY, guardedRoutes(), alarmServer, envKeys, gaxios, log, once, pulsar (+8 more)

### Community 67 - "dvrip.ts"
Cohesion: 0.10
Nodes (22): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_OK (+14 more)

### Community 68 - "frigate/index.test.ts"
Cohesion: 0.19
Nodes (5): env, FakeWebSocket, get(), login, sent

### Community 69 - "cameras/service/devices.ts"
Cohesion: 0.12
Nodes (12): cameraDevices, camerasSchema, presetThumbnails, NetworkSettingsInput, ipToHex(), blockedUntil, CONFIG_ITEMS, inFlight (+4 more)

### Community 70 - "instrumentFrontend.ts"
Cohesion: 0.14
Nodes (19): Content(), initialsOf(), fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError() (+11 more)

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.11
Nodes (26): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/sdk-logs, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions, appResource (+18 more)

### Community 72 - "service/conversation.ts"
Cohesion: 0.11
Nodes (19): assistant, assistantConversations, assistantMessages, StoredAction, StoredImage, assistantRoutes, AssistantUsage, ChatRequest (+11 more)

### Community 73 - "DeviceTab.test.tsx"
Cohesion: 0.11
Nodes (12): registerServiceWorker(), calls, frente, imported, info, ITEMS, recordings, render() (+4 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "ErrorBoundary.test.tsx"
Cohesion: 0.10
Nodes (16): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+8 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.09
Nodes (25): buildTopology(), hexOnly(), join(), shortConnection(), Topology, TopologyDevice, TopologyEdge, TopologyKind (+17 more)

### Community 77 - "SensorHistoryChart.tsx"
Cohesion: 0.25
Nodes (15): formatTime(), isConnected(), Point, RouterStatusChart(), bucketCount(), downsample(), evenTicks(), formatTime() (+7 more)

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "withSpan"
Cohesion: 0.30
Nodes (7): headerAttributes(), instrumentGaxios(), patch(), recordBody(), serializeBody(), recordSpanError(), withSpan()

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "instrumentLogger.ts"
Cohesion: 0.21
Nodes (7): getLogger(), LogAttrs, setupLoggerProvider(), log, sweepAssistantImages(), sweepOrphanImages(), spies

### Community 83 - "alarms.ts"
Cohesion: 0.22
Nodes (12): logInfo(), ALARM_CONFIGS, ALARM_SERVER_PORT, EVENT_LABELS, extractMessages(), forwardAlarm(), handleAlarm(), log (+4 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "network.test.ts"
Cohesion: 0.20
Nodes (7): CABO, fake, found, registry, sent, store, WIFI

### Community 87 - "cameras/service/devices.test.ts"
Cohesion: 0.10
Nodes (17): createFakeDb(), writes(), fake, sent, fake, okClient, row, seenCreds (+9 more)

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "service/collect.ts"
Cohesion: 0.08
Nodes (29): DiskSnapshot, serverMetrics, serverMetricsSnapshots, serverMetricsSpeedtestSnapshots, serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), DiscoSchema (+21 more)

### Community 91 - "key"
Cohesion: 0.18
Nodes (9): ws, key(), encrypt(), FakeWebSocket, installFakeWs(), frame(), make(), frame() (+1 more)

### Community 92 - "birthday/index.tsx"
Cohesion: 0.32
Nodes (9): getBirthdayEdenClient(), EventFormModal(), EventFormValues, Props, birthdayDashboard, EventRow, MONTHS, WEEKDAYS (+1 more)

### Community 93 - "AudioService"
Cohesion: 0.24
Nodes (7): acquireElevenLabsSlot(), AudioService, elevenLabsBody(), ensureOk(), fetchElevenLabsAudio(), headers(), releaseElevenLabsSlot()

### Community 94 - "microphone.ts"
Cohesion: 0.24
Nodes (10): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, openDevice(), openMicrophone() (+2 more)

### Community 95 - "cloud/client.ts"
Cohesion: 0.09
Nodes (18): @tuya/tuya-connector-nodejs, DeviceCommand, DATA_CENTERS, getDeviceDetail(), getDevicesMacs(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands() (+10 more)

### Community 96 - "cron.ts"
Cohesion: 0.07
Nodes (38): CronJobEntry, jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, cacheRequests, cronDuration (+30 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, assistant:model, assistant:voices, build:web, db:studio, db:sync, dev, lint (+3 more)

### Community 99 - "payslipExtractor.ts"
Cohesion: 0.11
Nodes (12): node-ssh, Classification, classificationSchema, destinationFor(), PAYSLIP_SENDERS, tracer, writeSshFile(), FakeSSH (+4 more)

### Community 100 - "wakeWord.ts"
Cohesion: 0.22
Nodes (10): isWakePhrase(), loadModel(), MODEL_URL, startWakeWord(), WAKE_COOLDOWN_MS, WAKE_PHRASES, WakeWordEngine, WASM_URL (+2 more)

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "tools/calendar.ts"
Cohesion: 0.54
Nodes (7): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy()

### Community 105 - "react"
Cohesion: 0.08
Nodes (34): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+26 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "instrumentDb.ts"
Cohesion: 0.29
Nodes (7): instrumentDb(), parseStatement(), runTraced(), traceQuery(), dbDuration, makeClient(), makeQuery()

### Community 108 - "pulsar/client.ts"
Cohesion: 0.16
Nodes (20): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+12 more)

### Community 109 - "image-tools.test.ts"
Cohesion: 0.17
Nodes (9): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, ModelTool, spies (+1 more)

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

### Community 114 - "train-status/index.ts"
Cohesion: 0.36
Nodes (3): trainStatusRoutes, newestFirst(), TrainStatusService

### Community 115 - "speechStream.ts"
Cohesion: 0.43
Nodes (4): createSentencer(), ACTION_CLAIM, WRITE_TOOLS, run()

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

### Community 120 - "crons/index.ts"
Cohesion: 0.38
Nodes (5): getCronsEdenClient(), jobRegistry, cronsRoutes, SCHEDULE_LABELS, currentUser()

### Community 121 - "tuya-tools.test.ts"
Cohesion: 0.08
Nodes (21): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, TuyaEventBus, tuyaEvents, DeviceState (+13 more)

### Community 122 - "SensorCard/index.tsx"
Cohesion: 0.39
Nodes (5): batteryLabel(), formatHumidity(), formatTemperature(), SensorCard(), r()

### Community 123 - "CameraPage/index.tsx"
Cohesion: 0.17
Nodes (15): getFrigateEdenClient(), ControlsTab(), LABELS, sameFeatures(), EventsTab(), FrigateEvent, when(), CameraPage() (+7 more)

### Community 124 - "instrumentGaxios.test.ts"
Cohesion: 0.29
Nodes (4): cjs, classes, originals, seen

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

### Community 130 - "gotify.ts"
Cohesion: 0.29
Nodes (7): authentikRoutes, loginFailedBody, generateMessage(), notifyGotify(), sendGotifyMessage(), gotify, sent

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "VoiceAssistantContext/audio.test.ts"
Cohesion: 0.40
Nodes (5): FAKE_SAMPLE_RATE, calls, flush(), sttReply, until()

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "assistant/index.ts"
Cohesion: 0.08
Nodes (27): assistantUserSettings, log, toSummary(), VOSK_MODEL_FILE, AssistantConfig, AssistantSettings, ChatBody, ChatReply (+19 more)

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

### Community 142 - "chatStream.ts"
Cohesion: 0.29
Nodes (4): ChatRequestBody, streamChat(), REPLY, sent

### Community 143 - "AssistantAction"
Cohesion: 0.50
Nodes (5): AssistantImage, AssistantMessage, VoiceAssistantValue, MessageProps, AssistantAction

### Community 157 - "router.test.ts"
Cohesion: 0.47
Nodes (5): baseHandlers(), fake, MAC(), queueDb(), wanRow

## Knowledge Gaps
- **1077 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1072 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1385 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `useToast`, `nearby-bus/index.tsx`, `tuya-fixtures.ts`, `tuya/component/DeviceDrawerContent/index.tsx`, `@testing-library/react`, `package.json`, `VoiceAssistantContext/index.tsx`, `useStickToBottom.test.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `Toast.tsx`, `MeContext.tsx`, `permissions/index.tsx`, `tuya/index.tsx`, `status-platform/index.test.tsx`, `HistoryTab.tsx`, `train-status/index.tsx`, `status-platform/index.tsx`, `LiveVideo.test.tsx`, `train-status/index.test.tsx`, `voice-assistant/index.test.tsx`, `server-metrics/index.tsx`, `instrumentFrontend.ts`, `DeviceTab.test.tsx`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `SensorHistoryChart.tsx`, `nearby-bus/index.test.tsx`, `TypedText.tsx`, `tplink/index.test.tsx`, `birthday/index.tsx`, `SensorCard/index.tsx`, `CameraPage/index.tsx`?**
  _High betweenness centrality (0.227) - this node is a cross-community bridge._
- **Why does `@testing-library/react` connect `@testing-library/react` to `useToast`, `nearby-bus/index.tsx`, `tuya-fixtures.ts`, `tuya/component/DeviceDrawerContent/index.tsx`, `package.json`, `useStickToBottom.test.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `Toast.tsx`, `MeContext.tsx`, `tuya/index.tsx`, `status-platform/index.test.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `train-status/index.test.tsx`, `voice-assistant/index.test.tsx`, `instrumentFrontend.ts`, `DeviceTab.test.tsx`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `nearby-bus/index.test.tsx`, `TypedText.tsx`, `tplink/index.test.tsx`, `SensorCard/index.tsx`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `tuya/service/devices.ts`, `birthday.test.ts`, `cameras/service/devices.ts`, `assistant/index.ts`, `service/conversation.ts`, `train-status.test.ts`, `accounts.ts`, `package.json`, `cameras/service/settings.ts`, `service/index.ts`, `alarms.ts`, `authz.ts`, `service/collect.ts`, `sensors.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1077 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useToast` be split into smaller, more focused modules?**
  _Cohesion score 0.06648575305291723 - nodes in this community are weakly interconnected._
- **Should `nearby-bus/index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05405405405405406 - nodes in this community are weakly interconnected._
- **Should `birthday.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06019871420222092 - nodes in this community are weakly interconnected._