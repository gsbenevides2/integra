# Graph Report - integra  (2026-12-20)

## Corpus Check
- 541 files · ~264,715 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3489 nodes · 8481 edges · 151 communities (133 shown, 18 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 200 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `85f84bc8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- nearby-bus/index.tsx
- train-status/index.tsx
- tools/birthday.ts
- permissions/index.tsx
- sourceMaps.ts
- @testing-library/react
- PresetForm/index.tsx
- fail
- tuya/index.tsx
- deviceState.ts
- provider.test.tsx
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
- voice.ts
- tuyaRoutes
- authz.ts
- tuya-db.ts
- recordings.ts
- service/gmail.ts
- GlobalDrawerContext/index.tsx
- StatusHistory/index.tsx
- assistant/index.ts
- HistoryDrawer.tsx
- router.ts
- TuyaMessageSubscribeWebsocket
- MeContext.tsx
- jobs.test.ts
- agent.ts
- agent.test.ts
- passwordCrypto.ts
- sw.test.ts
- service/images.ts
- openinference.ts
- service/client.ts
- helpers/auth.ts
- TpLinkClient
- useToast
- motiva.ts
- status-platform/index.test.tsx
- service/calendar.ts
- HistoryTab.tsx
- elysia
- devDependencies
- key
- describe.ts
- PlatformFormModal/index.tsx
- LiveVideo.test.tsx
- train-status/index.test.tsx
- tuya/index.ts
- voice-assistant/index.test.tsx
- safeEnvGet
- tplink/index.ts
- server-metrics/index.tsx
- cameras/index.ts
- sensors.ts
- pulsar/client.ts
- logWarn
- birthday.test.ts
- dvrip.ts
- tuya-tools.test.ts
- DeviceTab.test.tsx
- instrumentFrontend.ts
- routerTelemetry.ts
- cameras/service/devices.ts
- CameraDeviceService
- compilerOptions
- ErrorBoundary.test.tsx
- Topology/index.tsx
- DeviceService
- nearby-bus/index.test.tsx
- Backend
- crons/index.ts
- TypedText.tsx
- drizzle-kit
- CameraPage/index.test.tsx
- tplink/index.test.tsx
- imageUpload.test.ts
- network.ts
- cron.test.ts
- Routes
- What You Must Do When Invoked
- service/collect.ts
- pulsar/index.ts
- google/index.ts
- MessageMarkdown.tsx
- TuyaEventBus
- cloud/client.ts
- cron.ts
- Ciclo de uma rodada
- scripts
- ssh.test.ts
- stacking.test.ts
- LampControls.test.tsx
- Triggers
- tuya-recharts.tsx
- voice-assistant/index.tsx
- Flow
- router.test.ts
- HistoryService
- withSpan
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- renderWithProviders
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- tuya/service/devices.ts
- SensorCard/index.tsx
- react
- server/index.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- gotify.ts
- Integra
- microphone.ts
- Toast.tsx
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- platforms.ts
- watch.sh
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 151 edges
2. `useToast()` - 86 edges
3. `@testing-library/react` - 62 edges
4. `withSpan()` - 45 edges
5. `safeEnvGet()` - 39 edges
6. `tuyaRoutes` - 34 edges
7. `fail()` - 34 edges
8. `useGlobalDrawer()` - 33 edges
9. `zod` - 32 edges
10. `Button()` - 32 edges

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

## Communities (151 total, 18 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.09
Nodes (37): getCamerasEdenClient(), CameraDescription, cameras(), DeviceTab(), Dialog, DIALOG_TITLES, ImportButton(), Sections() (+29 more)

### Community 1 - "nearby-bus/index.tsx"
Cohesion: 0.05
Nodes (64): getNearbyBusEdenClient(), etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), lineColor(), placeName(), streetName() (+56 more)

### Community 2 - "train-status/index.tsx"
Cohesion: 0.06
Nodes (49): getTrainStatusEdenClient(), Card(), Props, STATUS_DOT, STATUS_LABEL, CardSkeleton(), HEALTHY_STATUSES, HistoryModal() (+41 more)

### Community 3 - "tools/birthday.ts"
Cohesion: 0.27
Nodes (6): BirthdayRow, birthdayTools(), MONTHS, toView(), birthdayRoutes, BirthdayService

### Community 4 - "permissions/index.tsx"
Cohesion: 0.11
Nodes (20): getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants, isResourceFullyGranted(), KIND_LABELS, matchesSearch() (+12 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.15
Nodes (20): main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log, multipartBody() (+12 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.12
Nodes (28): @testing-library/react, Call, fail(), Handler, mockTuyaFetch(), btn(), device(), field() (+20 more)

### Community 7 - "PresetForm/index.tsx"
Cohesion: 0.06
Nodes (67): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), formatTime(), isConnected() (+59 more)

### Community 8 - "fail"
Cohesion: 0.07
Nodes (22): ApiCall, fail(), Handler, malformed(), Reply, useApi(), calls, rows (+14 more)

### Community 9 - "tuya/index.tsx"
Cohesion: 0.11
Nodes (33): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+25 more)

### Community 10 - "deviceState.ts"
Cohesion: 0.13
Nodes (23): MAX_SWITCH_CHANNELS, percentToRaw(), WORK_MODES, WorkMode, TuyaStatusEntry, CloudCodes, CloudDeviceCommand, CloudHsv (+15 more)

### Community 11 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 12 - "guard.ts"
Cohesion: 0.13
Nodes (37): zod, EmitStreamEvent, cronTools(), defaultAccount(), gmailTools(), requireScope(), resolveLabel(), detailValue() (+29 more)

### Community 13 - "accounts.ts"
Cohesion: 0.14
Nodes (17): google, googleAccounts, AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary, oauthCredentials() (+9 more)

### Community 14 - "schema.ts"
Cohesion: 0.07
Nodes (31): cloudflare, drizzle-orm, birthday, birthdayEvents, bypassToken, cloudflare, cronJobSettings, crons (+23 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (35): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+27 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "cameras/service/settings.ts"
Cohesion: 0.12
Nodes (27): cameraCall(), camerasRoutes, CameraSettingsInput, NetworkSettingsInput, cameraReplied(), configPatcher(), connect(), DvripClient (+19 more)

### Community 18 - "service/index.ts"
Cohesion: 0.05
Nodes (63): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers, MANAGER_ROUTE_KEY, LAST_MANAGER (+55 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (36): checkTrainLinesAlarm(), ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey(), buildAlarmMessage() (+28 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+32 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.10
Nodes (33): AssistantImage, addUsage(), AssistantMessage, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE (+25 more)

### Community 22 - "voice.ts"
Cohesion: 0.06
Nodes (17): FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeRecognizer, FakeVoskClient, FakeWorkletNode, installVoiceFakes() (+9 more)

### Community 23 - "tuyaRoutes"
Cohesion: 0.10
Nodes (6): grantCreatorOrRollback(), tuyaRoutes, PresetService, handleSensorReport(), SensorService, revokeResourceGrants()

### Community 24 - "authz.ts"
Cohesion: 0.06
Nodes (42): cloudflareRoutes, CloudflareRules, meRoutes, ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER (+34 more)

### Community 25 - "tuya-db.ts"
Cohesion: 0.14
Nodes (16): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, chain, fakeDbCalls, fakeDbResults, installFakeDb() (+8 more)

### Community 26 - "recordings.ts"
Cohesion: 0.13
Nodes (21): DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues, recordingJob (+13 more)

### Community 27 - "service/gmail.ts"
Cohesion: 0.14
Nodes (14): RFC-2047, googleRoutes, cleanAccessCodeEmails(), extractPayslips(), watchSupportTickets(), buildRawMessage(), EmailContent, EmailLabel (+6 more)

### Community 28 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.07
Nodes (39): Content(), DASHBOARD_LIST, DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, GlobalDrawerProvider(), useGlobalDrawer() (+31 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "assistant/index.ts"
Cohesion: 0.12
Nodes (21): ChatRequestBody, streamChat(), log, VOSK_MODEL_FILE, voskAssetRoutes, AssistantConfig, ChatBody, ChatReply (+13 more)

### Community 31 - "HistoryDrawer.tsx"
Cohesion: 0.13
Nodes (15): Drawer(), Props, EventsTab(), FrigateEvent, when(), getAssistantEdenClient(), ConversationSummary, DATE_FORMAT (+7 more)

### Community 32 - "router.ts"
Cohesion: 0.09
Nodes (37): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached() (+29 more)

### Community 34 - "MeContext.tsx"
Cohesion: 0.09
Nodes (25): Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, useMe(), isAccessDenied() (+17 more)

### Community 35 - "jobs.test.ts"
Cohesion: 0.10
Nodes (19): node-ssh, Classification, classificationSchema, destinationFor(), PAYSLIP_SENDERS, summarySchema, SUPPORT_SENDERS, ChatCompletionResponse (+11 more)

### Community 36 - "agent.ts"
Cohesion: 0.10
Nodes (20): @openrouter/agent, AssistantSettings, AssistantAgent, buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage, loadExtraInstructions() (+12 more)

### Community 37 - "agent.test.ts"
Cohesion: 0.05
Nodes (30): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, trash(), FakeOpenRouter (+22 more)

### Community 38 - "passwordCrypto.ts"
Cohesion: 0.18
Nodes (13): arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer(), uint8ArrayToHex(), fake, okClient (+5 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "service/images.ts"
Cohesion: 0.08
Nodes (23): StoredImage, assistantRoutes, toChatRequest(), toSummary(), log, sweepAssistantImages(), buildInput(), ChatRequest (+15 more)

### Community 41 - "openinference.ts"
Cohesion: 0.05
Nodes (65): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, asArray(), asNumber(), asObject() (+57 more)

### Community 42 - "service/client.ts"
Cohesion: 0.18
Nodes (16): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClientOptions, tracer, aesDecrypt(), aesEncrypt(), md5Hex() (+8 more)

### Community 43 - "helpers/auth.ts"
Cohesion: 0.08
Nodes (22): authzTestOverride, installTestAuthz(), TEST_USER, checkIfIsValid, cloudflareRoutes, createToken, FakeRules, inativateToken (+14 more)

### Community 44 - "TpLinkClient"
Cohesion: 0.24
Nodes (4): TpLinkClient, withSpan(), getRouterClient(), getStatus()

### Community 45 - "useToast"
Cohesion: 0.08
Nodes (37): Option, Props, Select(), useToast(), getTplinkEdenClient(), Device, DeviceDrawerContent(), EditDeviceForm() (+29 more)

### Community 46 - "motiva.ts"
Cohesion: 0.14
Nodes (12): motivaTrilhosRoutes, APIM_HOST, COMMUTE_LEGS, CommuteLeg, LegStatus, NextTrainEntry, cache, commuteStatus() (+4 more)

### Community 47 - "status-platform/index.test.tsx"
Cohesion: 0.21
Nodes (8): calls, history(), historyFn(), iso(), now, realRecharts, rows, submit()

### Community 48 - "service/calendar.ts"
Cohesion: 0.10
Nodes (23): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy(), BRAZILIAN_HOLIDAYS_CALENDAR_ID (+15 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (19): dayLabel(), dayRange(), DaySummary, FrigateEvent, getJson(), HistoryTab(), hourOf(), unix() (+11 more)

### Community 50 - "elysia"
Cohesion: 0.12
Nodes (20): author, email, name, url, description, displayName, license, name (+12 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "key"
Cohesion: 0.18
Nodes (9): ws, key(), encrypt(), FakeWebSocket, installFakeWs(), frame(), make(), frame() (+1 more)

### Community 53 - "describe.ts"
Cohesion: 0.14
Nodes (16): DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items, LOG_TYPES (+8 more)

### Community 54 - "PlatformFormModal/index.tsx"
Cohesion: 0.19
Nodes (18): IconButton(), getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HistoryModal(), isValidPlatform(), PlatformFields() (+10 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "train-status/index.test.tsx"
Cohesion: 0.16
Nodes (11): fakeRecharts(), history, realRecharts, speedtest, calls, history(), historyFn(), iso() (+3 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.15
Nodes (18): DEVICE_AS_SENSOR, SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery, includeHiddenQuery (+10 more)

### Community 58 - "voice-assistant/index.test.tsx"
Cohesion: 0.09
Nodes (19): controlledStream(), holdChat(), ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER (+11 more)

### Community 59 - "safeEnvGet"
Cohesion: 0.10
Nodes (26): cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), cameraSnapshot(), frigateFetch() (+18 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.10
Nodes (11): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+3 more)

### Community 61 - "server-metrics/index.tsx"
Cohesion: 0.13
Nodes (16): getServerMetricsEdenClient(), formatTime(), MemoryChart(), Point, formatTime(), NetworkChart(), Point, formatTime() (+8 more)

### Community 62 - "cameras/index.ts"
Cohesion: 0.33
Nodes (9): cameraBody, cameraSettingsBody, formatBody, networkSettingsBody, presetBody, RECORDING_FILE, recordingFileQuery, recordingPrepareBody (+1 more)

### Community 63 - "sensors.ts"
Cohesion: 0.13
Nodes (14): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+6 more)

### Community 64 - "pulsar/client.ts"
Cohesion: 0.16
Nodes (20): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+12 more)

### Community 65 - "logWarn"
Cohesion: 0.23
Nodes (11): logWarn(), CircuitBreakerState, CONFIG, errorStates, getCircuitBreakerState(), log, recordError(), recordSuccess() (+3 more)

### Community 66 - "birthday.test.ts"
Cohesion: 0.19
Nodes (6): makeFakeDb(), fake, fake, fake, gotify, sent

### Community 67 - "dvrip.ts"
Cohesion: 0.08
Nodes (29): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_OK (+21 more)

### Community 68 - "tuya-tools.test.ts"
Cohesion: 0.18
Nodes (9): Preset, base, hidden, lamp, offline, ON, plug, preset (+1 more)

### Community 69 - "DeviceTab.test.tsx"
Cohesion: 0.18
Nodes (7): calls, frente, imported, info, ITEMS, recordings, write

### Community 70 - "instrumentFrontend.ts"
Cohesion: 0.18
Nodes (14): fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), RUM_SERVICE_NAME, APP_VERSION (+6 more)

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.11
Nodes (27): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions, elysiaOtel, appResource (+19 more)

### Community 72 - "cameras/service/devices.ts"
Cohesion: 0.13
Nodes (11): cameraDevices, camerasSchema, presetThumbnails, blockedUntil, CONFIG_ITEMS, inFlight, LOGIN_BLOCK_MS, redactSecrets() (+3 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "ErrorBoundary.test.tsx"
Cohesion: 0.10
Nodes (16): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+8 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.10
Nodes (24): buildTopology(), hexOnly(), join(), shortConnection(), Topology, TopologyDevice, TopologyEdge, TopologyKind (+16 more)

### Community 77 - "DeviceService"
Cohesion: 0.20
Nodes (3): DeviceCommand, getDevicesMacs(), DeviceService

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "crons/index.ts"
Cohesion: 0.28
Nodes (5): isEnabled(), jobRegistry, cronsRoutes, SCHEDULE_LABELS, CronSettingsService

### Community 81 - "TypedText.tsx"
Cohesion: 0.24
Nodes (7): MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter(), tick(), until()

### Community 83 - "CameraPage/index.test.tsx"
Cohesion: 0.11
Nodes (10): pick(), calls, dev(), history, iface(), d(), devices, order() (+2 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "network.ts"
Cohesion: 0.08
Nodes (32): tplinkDevices, discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE (+24 more)

### Community 87 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "service/collect.ts"
Cohesion: 0.08
Nodes (28): DiskUsage(), usageColor(), DiskSnapshot, serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), DiscoSchema, historyQuery (+20 more)

### Community 91 - "pulsar/index.ts"
Cohesion: 0.29
Nodes (7): PulsarMessage, log, recordError(), recordEvent(), REGIONS, startConnectionSpan(), tracer

### Community 92 - "google/index.ts"
Cohesion: 0.12
Nodes (20): googleapis, eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp (+12 more)

### Community 93 - "MessageMarkdown.tsx"
Cohesion: 0.33
Nodes (5): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, react-markdown, remark-gfm

### Community 95 - "cloud/client.ts"
Cohesion: 0.13
Nodes (14): DATA_CENTERS, getDeviceDetail(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice, TuyaCommand (+6 more)

### Community 96 - "cron.ts"
Cohesion: 0.12
Nodes (20): CronJobEntry, jobDefinitions, log, tracer, cacheRequests, cronDuration, cronRuns, httpClientDuration (+12 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, assistant:model, assistant:voices, build:web, db:studio, db:sync, dev, lint (+3 more)

### Community 99 - "ssh.test.ts"
Cohesion: 0.18
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 102 - "LampControls.test.tsx"
Cohesion: 0.33
Nodes (4): last(), Over, ring(), setup()

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "tuya-recharts.tsx"
Cohesion: 0.27
Nodes (6): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts()

### Community 105 - "voice-assistant/index.tsx"
Cohesion: 0.09
Nodes (30): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+22 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "router.test.ts"
Cohesion: 0.47
Nodes (5): baseHandlers(), fake, MAC(), queueDb(), wanRow

### Community 109 - "withSpan"
Cohesion: 0.11
Nodes (18): instrumentDb(), parseStatement(), runTraced(), traceQuery(), headerAttributes(), instrumentGaxios(), patch(), recordBody() (+10 more)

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

### Community 115 - "renderWithProviders"
Cohesion: 0.09
Nodes (18): renderWithProviders(), render(), calls, camera, interval, LIST, prepare(), show() (+10 more)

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

### Community 121 - "tuya/service/devices.ts"
Cohesion: 0.15
Nodes (17): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, DeviceState, Device (+9 more)

### Community 122 - "SensorCard/index.tsx"
Cohesion: 0.36
Nodes (6): batteryLabel(), formatHumidity(), formatTemperature(), SensorCard(), sensor(), r()

### Community 123 - "react"
Cohesion: 0.11
Nodes (23): Bar(), Content(), frigateDashboard, gb(), uptime(), Stats, useFrigateStats(), getFrigateEdenClient() (+15 more)

### Community 125 - "server/index.ts"
Cohesion: 0.07
Nodes (35): @elysia/static, @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, builtAssets(), registerCrons(), tracedCronJob(), DbSyncOutcome, log (+27 more)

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
Cohesion: 0.23
Nodes (8): authentikRoutes, loginFailedBody, generateMessage(), sendBirthdayMessage(), buildBirthdayMessage(), sendGotifyMessage(), gotify, sent

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "microphone.ts"
Cohesion: 0.09
Nodes (29): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, Microphone, openDevice() (+21 more)

### Community 133 - "Toast.tsx"
Cohesion: 0.08
Nodes (29): ensureCloudflareBypass(), ConfirmDialog(), ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmProvider(), ConfirmState, DEFAULT_STATE (+21 more)

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.14
Nodes (16): assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, AssistantUsage, addUsage(), Conversation (+8 more)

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

### Community 142 - "platforms.ts"
Cohesion: 0.10
Nodes (20): platforms, platformStatusChecks, platformStatusEnum, platformTypeEnum, statusPlatform, statusPlatformRoutes, checkPlatformsStatus(), historyQuery (+12 more)

## Knowledge Gaps
- **1085 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1080 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1388 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `nearby-bus/index.tsx`, `train-status/index.tsx`, `permissions/index.tsx`, `Toast.tsx`, `@testing-library/react`, `PresetForm/index.tsx`, `fail`, `tuya/index.tsx`, `provider.test.tsx`, `package.json`, `VoiceAssistantContext/index.tsx`, `useStickToBottom.test.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `HistoryDrawer.tsx`, `MeContext.tsx`, `useToast`, `status-platform/index.test.tsx`, `HistoryTab.tsx`, `PlatformFormModal/index.tsx`, `LiveVideo.test.tsx`, `train-status/index.test.tsx`, `voice-assistant/index.test.tsx`, `server-metrics/index.tsx`, `DeviceTab.test.tsx`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `nearby-bus/index.test.tsx`, `TypedText.tsx`, `CameraPage/index.test.tsx`, `tplink/index.test.tsx`, `service/collect.ts`, `MessageMarkdown.tsx`, `LampControls.test.tsx`, `tuya-recharts.tsx`, `voice-assistant/index.tsx`, `renderWithProviders`, `SensorCard/index.tsx`?**
  _High betweenness centrality (0.231) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `train-status/index.tsx`, `service/conversation.ts`, `cameras/service/devices.ts`, `accounts.ts`, `platforms.ts`, `package.json`, `cameras/service/settings.ts`, `service/index.ts`, `network.ts`, `authz.ts`, `tuya/service/devices.ts`, `service/collect.ts`, `server/index.ts`, `sensors.ts`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Why does `@testing-library/react` connect `@testing-library/react` to `nearby-bus/index.tsx`, `Toast.tsx`, `PresetForm/index.tsx`, `fail`, `tuya/index.tsx`, `provider.test.tsx`, `package.json`, `useStickToBottom.test.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `HistoryDrawer.tsx`, `MeContext.tsx`, `status-platform/index.test.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `train-status/index.test.tsx`, `voice-assistant/index.test.tsx`, `DeviceTab.test.tsx`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `nearby-bus/index.test.tsx`, `TypedText.tsx`, `CameraPage/index.test.tsx`, `tplink/index.test.tsx`, `LampControls.test.tsx`, `tuya-recharts.tsx`, `renderWithProviders`, `SensorCard/index.tsx`, `react`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1085 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09408033826638477 - nodes in this community are weakly interconnected._
- **Should `nearby-bus/index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05063291139240506 - nodes in this community are weakly interconnected._
- **Should `train-status/index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06198198198198198 - nodes in this community are weakly interconnected._