# Graph Report - integra  (2026-12-20)

## Corpus Check
- 543 files · ~267,149 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3512 nodes · 8529 edges · 162 communities (143 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 201 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `85f84bc8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- eta.test.ts
- train-status.test.ts
- birthday/index.tsx
- permissions/index.tsx
- sourceMaps.ts
- @testing-library/react
- tuya/component/DeviceDrawerContent/index.tsx
- fail
- tuya/index.tsx
- deviceState.ts
- Button.tsx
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
- provider.test.tsx
- tuyaRoutes
- authz.ts
- tuya-db.ts
- cameras/index.ts
- service/gmail.ts
- GlobalDrawerContext/index.tsx
- StatusHistory/index.tsx
- assistant/index.ts
- Toast.tsx
- router.ts
- TuyaMessageSubscribeWebsocket
- voice-assistant/index.test.tsx
- jobs.test.ts
- agent.ts
- helpers.ts
- cameras/service/devices.test.ts
- sw.test.ts
- assistantRoutes
- openinference.ts
- frigate/index.test.ts
- helpers/auth.ts
- service/client.ts
- useToast
- motiva.ts
- VoiceAssistantOverlay.tsx
- service/calendar.ts
- HistoryTab.tsx
- openapi.ts
- devDependencies
- key
- cloudflare/index.test.ts
- PlatformFormModal/index.tsx
- react
- status-platform/index.test.tsx
- tuya/index.ts
- eta.ts
- safeEnvGet
- tplink/index.ts
- server-metrics/index.tsx
- nearby-bus/index.tsx
- sensors.ts
- pulsar/client.ts
- syncSettings
- status-platform.test.ts
- withSpan
- tuya-tools.test.ts
- DeviceTab.test.tsx
- instrumentFrontend.ts
- routerTelemetry.ts
- cameras/service/devices.ts
- camerasRoutes
- compilerOptions
- ErrorBoundary.test.tsx
- Topology/index.tsx
- DeviceService
- nearby-bus/index.test.tsx
- Backend
- cron.ts
- TypedText.tsx
- drizzle-kit
- cache.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- network.test.ts
- cron.test.ts
- Routes
- What You Must Do When Invoked
- ServerMetricsService
- pulsar/index.ts
- google/index.test.ts
- transcriber.ts
- TuyaEventBus
- tuya/service/devices.ts
- gotify.ts
- Ciclo de uma rodada
- scripts
- ssh.test.ts
- stacking.test.ts
- NearbyBusMap.tsx
- Triggers
- SensorHistoryChart.tsx
- voice-assistant/index.tsx
- Flow
- router.test.ts
- HistoryService
- withSpan.ts
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- server-metrics.test.ts
- NearbyBusMap.test.tsx
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- server/index.ts
- state.ts
- google/index.ts
- googleRoutes
- agent.test.ts
- instrumentLogger.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- authentik/index.ts
- Integra
- microphone.ts
- public/index.tsx
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- StatusPlatformService
- platforms.ts
- watch.sh
- DatePicker.tsx
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts
- cloudflareSpeedtest.ts
- chatStream.test.ts
- SpeedtestLatest/index.tsx
- RouterStatusChart/index.tsx
- nearby-bus/index.ts
- db/birthday.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 152 edges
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

## Communities (162 total, 19 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.06
Nodes (53): getCamerasEdenClient(), CameraDescription, DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp() (+45 more)

### Community 1 - "eta.test.ts"
Cohesion: 0.18
Nodes (17): PortalVehicle, alongRoute(), decodePolyline(), findNearbyStops(), haversine(), localClock(), nextDepartures(), rad() (+9 more)

### Community 2 - "train-status.test.ts"
Cohesion: 0.06
Nodes (53): getTrainStatusEdenClient(), Card(), Props, STATUS_DOT, STATUS_LABEL, CardSkeleton(), HEALTHY_STATUSES, HistoryModal() (+45 more)

### Community 3 - "birthday/index.tsx"
Cohesion: 0.14
Nodes (16): getBirthdayEdenClient(), EventFormModal(), EventFormValues, Props, birthdayDashboard, EventRow, MONTHS, WEEKDAYS (+8 more)

### Community 4 - "permissions/index.tsx"
Cohesion: 0.10
Nodes (21): getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants, isResourceFullyGranted(), KIND_LABELS, matchesSearch() (+13 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.14
Nodes (21): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+13 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.07
Nodes (38): ToastProvider(), @testing-library/react, pick(), Call, fail(), Handler, mockTuyaFetch(), btn() (+30 more)

### Community 7 - "tuya/component/DeviceDrawerContent/index.tsx"
Cohesion: 0.09
Nodes (50): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), Props, Switch() (+42 more)

### Community 8 - "fail"
Cohesion: 0.04
Nodes (56): ConfirmDialog(), ConfirmProvider(), ApiCall, fail(), Handler, malformed(), Reply, useApi() (+48 more)

### Community 9 - "tuya/index.tsx"
Cohesion: 0.09
Nodes (38): useFrigateStats(), getFrigateEdenClient(), getTuyaEdenClient(), ApplyPresetModal(), Props, ControlsTab(), LABELS, sameFeatures() (+30 more)

### Community 10 - "deviceState.ts"
Cohesion: 0.12
Nodes (24): MAX_SWITCH_CHANNELS, WORK_MODES, WorkMode, TuyaStatusEntry, CloudCodes, CloudDeviceCommand, CloudHsv, cloudStatusToDeviceState() (+16 more)

### Community 11 - "Button.tsx"
Cohesion: 0.13
Nodes (21): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+13 more)

### Community 12 - "guard.ts"
Cohesion: 0.13
Nodes (36): zod, EmitStreamEvent, BirthdayRow, birthdayTools(), MONTHS, toView(), cronTools(), detailValue() (+28 more)

### Community 13 - "accounts.ts"
Cohesion: 0.21
Nodes (15): google, googleAccounts, AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountSummary, oauthCredentials(), ALL_SCOPES (+7 more)

### Community 14 - "schema.ts"
Cohesion: 0.07
Nodes (36): drizzle-orm, cronJobSettings, crons, db, DiskSnapshot, serverMetrics, serverMetricsSnapshots, serverMetricsSpeedtestSnapshots (+28 more)

### Community 15 - "package.json"
Cohesion: 0.07
Nodes (34): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+26 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "cameras/service/settings.ts"
Cohesion: 0.11
Nodes (25): CameraSettingsInput, ipToHex(), cameraReplied(), configPatcher(), connect(), DvripClient, DvripError, applyCameraSettings() (+17 more)

### Community 18 - "service/index.ts"
Cohesion: 0.06
Nodes (59): MANAGER_ROUTE_KEY, LAST_MANAGER, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, Catalog, createResourceGrant() (+51 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.08
Nodes (36): CalendarEvent, checkTrainLinesAlarm(), ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey() (+28 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+32 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.13
Nodes (24): addUsage(), CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE, readWakePreference(), RESUME_WINDOW_MS (+16 more)

### Community 22 - "provider.test.tsx"
Cohesion: 0.04
Nodes (36): sse(), controlledStream(), FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeRecognizer, FakeVoskClient (+28 more)

### Community 23 - "tuyaRoutes"
Cohesion: 0.11
Nodes (4): tuyaRoutes, PresetService, handleSensorReport(), SensorService

### Community 24 - "authz.ts"
Cohesion: 0.07
Nodes (41): jobRegistry, SCHEDULE_LABELS, meRoutes, ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER (+33 more)

### Community 25 - "tuya-db.ts"
Cohesion: 0.14
Nodes (16): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, chain, fakeDbCalls, fakeDbResults, installFakeDb() (+8 more)

### Community 26 - "cameras/index.ts"
Cohesion: 0.09
Nodes (32): cameraBody, cameraSettingsBody, formatBody, networkSettingsBody, presetBody, RECORDING_FILE, recordingFileQuery, recordingPrepareBody (+24 more)

### Community 27 - "service/gmail.ts"
Cohesion: 0.12
Nodes (15): RFC-2047, defaultAccount(), gmailTools(), requireScope(), resolveLabel(), cleanAccessCodeEmails(), buildRawMessage(), EmailContent (+7 more)

### Community 28 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.10
Nodes (25): DASHBOARD_LIST, DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, GlobalDrawerProvider(), useGlobalDrawer(), getCronsEdenClient() (+17 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "assistant/index.ts"
Cohesion: 0.09
Nodes (29): ChatRequestBody, log, VOSK_MODEL_FILE, voskAssetRoutes, log, sweepAssistantImages(), AssistantConfig, ChatBody (+21 more)

### Community 31 - "Toast.tsx"
Cohesion: 0.10
Nodes (23): Drawer(), Props, IconButton(), typeClasses, typeIcons, Toast, ToastAction, ToastContext (+15 more)

### Community 32 - "router.ts"
Cohesion: 0.09
Nodes (38): normalizeMac(), addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices() (+30 more)

### Community 34 - "voice-assistant/index.test.tsx"
Cohesion: 0.06
Nodes (39): Me, MeContext, MeContextValue, MeStatus, ResourceGrant, useMe(), isAccessDenied(), PERMISSION_DENIED_MESSAGE (+31 more)

### Community 35 - "jobs.test.ts"
Cohesion: 0.10
Nodes (22): node-ssh, Classification, classificationSchema, destinationFor(), extractPayslips(), PAYSLIP_SENDERS, summarySchema, SUPPORT_SENDERS (+14 more)

### Community 36 - "agent.ts"
Cohesion: 0.09
Nodes (23): @openrouter/agent, AssistantSettings, AssistantAgent, buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage, loadExtraInstructions() (+15 more)

### Community 37 - "helpers.ts"
Cohesion: 0.08
Nodes (19): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, row, spies (+11 more)

### Community 38 - "cameras/service/devices.test.ts"
Cohesion: 0.11
Nodes (16): createFakeDb(), fake, sent, fake, okClient, row, seenCreds, creds() (+8 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "assistantRoutes"
Cohesion: 0.10
Nodes (15): StoredImage, assistantRoutes, toChatRequest(), toSummary(), buildInput(), ChatRequest, ConversationService, titleFrom() (+7 more)

### Community 41 - "openinference.ts"
Cohesion: 0.05
Nodes (66): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, httpClientDuration, asArray(), asNumber() (+58 more)

### Community 42 - "frigate/index.test.ts"
Cohesion: 0.14
Nodes (7): saved, url(), env, FakeWebSocket, get(), login, sent

### Community 43 - "helpers/auth.ts"
Cohesion: 0.14
Nodes (10): authzTestOverride, installTestAuthz(), TEST_USER, envKeys, prev, realSettings, settings, realService (+2 more)

### Community 44 - "service/client.ts"
Cohesion: 0.11
Nodes (20): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClient, TpLinkClientOptions, tracer, withSpan(), aesDecrypt() (+12 more)

### Community 45 - "useToast"
Cohesion: 0.08
Nodes (36): ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmState, DEFAULT_STATE, useConfirm(), useConfirmState(), useToast() (+28 more)

### Community 46 - "motiva.ts"
Cohesion: 0.18
Nodes (10): motivaTrilhosRoutes, APIM_HOST, COMMUTE_LEGS, CommuteLeg, LegStatus, NextTrainEntry, cache, commuteStatus() (+2 more)

### Community 47 - "VoiceAssistantOverlay.tsx"
Cohesion: 0.17
Nodes (14): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+6 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.13
Nodes (20): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy(), BRAZILIAN_HOLIDAYS_CALENDAR_ID (+12 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (19): dayLabel(), dayRange(), DaySummary, FrigateEvent, getJson(), HistoryTab(), hourOf(), unix() (+11 more)

### Community 50 - "openapi.ts"
Cohesion: 0.13
Nodes (19): author, email, name, url, description, displayName, license, name (+11 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "key"
Cohesion: 0.18
Nodes (9): ws, key(), encrypt(), FakeWebSocket, installFakeWs(), frame(), make(), frame() (+1 more)

### Community 53 - "cloudflare/index.test.ts"
Cohesion: 0.13
Nodes (13): cloudflare, bypassToken, cloudflare, cloudflareRoutes, CloudflareRules, checkIfIsValid, cloudflareRoutes, createToken (+5 more)

### Community 54 - "PlatformFormModal/index.tsx"
Cohesion: 0.21
Nodes (17): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HistoryModal(), isValidPlatform(), PlatformFields(), PlatformFormModal() (+9 more)

### Community 55 - "react"
Cohesion: 0.10
Nodes (12): CameraCard(), LiveVideo(), react, Box(), calls(), chart(), mockRecharts(), real (+4 more)

### Community 56 - "status-platform/index.test.tsx"
Cohesion: 0.09
Nodes (18): fakeRecharts(), history, realRecharts, speedtest, history(), historyFn(), iso(), now (+10 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.13
Nodes (20): DEVICE_AS_SENSOR, grantCreatorOrRollback(), SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery (+12 more)

### Community 58 - "eta.ts"
Cohesion: 0.20
Nodes (14): Arrival, DEFAULT_SPEED_KMH, MAX_ARRIVALS, NEARBY_BUS_LINES, PortalLine, PortalRoute, PortalStop, PREFERRED_STOP (+6 more)

### Community 59 - "safeEnvGet"
Cohesion: 0.21
Nodes (19): cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), cameraSnapshot(), frigateFetch() (+11 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.08
Nodes (15): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+7 more)

### Community 61 - "server-metrics/index.tsx"
Cohesion: 0.14
Nodes (16): getServerMetricsEdenClient(), DiskUsage(), usageColor(), formatTime(), MemoryChart(), Point, formatTime(), NetworkChart() (+8 more)

### Community 62 - "nearby-bus/index.tsx"
Cohesion: 0.21
Nodes (15): getNearbyBusEdenClient(), etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), lineColor(), placeName(), streetName() (+7 more)

### Community 63 - "sensors.ts"
Cohesion: 0.13
Nodes (14): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+6 more)

### Community 64 - "pulsar/client.ts"
Cohesion: 0.16
Nodes (20): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+12 more)

### Community 65 - "syncSettings"
Cohesion: 0.19
Nodes (12): syncTpLinkData(), CircuitBreakerState, CONFIG, errorStates, getCircuitBreakerState(), log, recordError(), recordSuccess() (+4 more)

### Community 66 - "status-platform.test.ts"
Cohesion: 0.15
Nodes (8): buildSegments(), StatusCheck, StatusSegment, makeFakeDb(), fake, fake, fake, platform

### Community 67 - "withSpan"
Cohesion: 0.11
Nodes (25): withSpan(), DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply (+17 more)

### Community 68 - "tuya-tools.test.ts"
Cohesion: 0.18
Nodes (9): Preset, base, hidden, lamp, offline, ON, plug, preset (+1 more)

### Community 69 - "DeviceTab.test.tsx"
Cohesion: 0.14
Nodes (10): swipe(), touch(), calls, frente, imported, info, ITEMS, recordings (+2 more)

### Community 70 - "instrumentFrontend.ts"
Cohesion: 0.19
Nodes (15): Content(), initialsOf(), fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError() (+7 more)

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.10
Nodes (29): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-logs, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions (+21 more)

### Community 72 - "cameras/service/devices.ts"
Cohesion: 0.14
Nodes (17): cameraDevices, camerasSchema, presetThumbnails, ALARM_CONFIGS, ALARM_SERVER_PORT, blockedUntil, CONFIG_ITEMS, inFlight (+9 more)

### Community 73 - "camerasRoutes"
Cohesion: 0.30
Nodes (5): cameraCall(), camerasRoutes, CameraInput, NetworkSettingsInput, CameraDeviceService

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "ErrorBoundary.test.tsx"
Cohesion: 0.10
Nodes (16): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+8 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.07
Nodes (34): DeviceGrid(), Filter, FILTERS, GridDevice, kindLabel(), rank(), buildTopology(), hexOnly() (+26 more)

### Community 77 - "DeviceService"
Cohesion: 0.21
Nodes (4): DeviceCommand, getDeviceStatus(), DeviceService, mergedStatus()

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "cron.ts"
Cohesion: 0.14
Nodes (13): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, cronDuration (+5 more)

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 83 - "cache.ts"
Cohesion: 0.20
Nodes (10): cacheRequests, checkCameraInterfaces(), writeState(), decodeJwtExpiry(), getCachedToken(), tracer, redisGet(), redisSet() (+2 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "network.test.ts"
Cohesion: 0.12
Nodes (15): discoverCameras(), DiscoveredCamera, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer, scanCameras() (+7 more)

### Community 87 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "ServerMetricsService"
Cohesion: 0.23
Nodes (5): serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), parseUnitValue(), ServerMetricsService

### Community 91 - "pulsar/index.ts"
Cohesion: 0.29
Nodes (7): PulsarMessage, log, recordError(), recordEvent(), REGIONS, startConnectionSpan(), tracer

### Community 92 - "google/index.test.ts"
Cohesion: 0.19
Nodes (10): googleapis, chain, installDb(), real, restoreDb(), state, spies, env (+2 more)

### Community 93 - "transcriber.ts"
Cohesion: 0.22
Nodes (11): Microphone, Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript() (+3 more)

### Community 95 - "tuya/service/devices.ts"
Cohesion: 0.11
Nodes (18): @tuya/tuya-connector-nodejs, DATA_CENTERS, getDeviceDetail(), getDevicesMacs(), getDevicesStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice (+10 more)

### Community 96 - "gotify.ts"
Cohesion: 0.19
Nodes (15): getLogger(), sendBirthdayMessage(), buildBirthdayMessage(), endOfTodayISO(), formatEventMessage(), formatSaoPaulo(), getPending(), NON_EVENTS (+7 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, assistant:model, assistant:voices, build:web, db:studio, db:sync, dev, lint (+3 more)

### Community 99 - "ssh.test.ts"
Cohesion: 0.20
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 102 - "NearbyBusMap.tsx"
Cohesion: 0.25
Nodes (13): dot(), easeInOut(), htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap(), overlayClass() (+5 more)

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "SensorHistoryChart.tsx"
Cohesion: 0.42
Nodes (10): bucketCount(), downsample(), evenTicks(), formatTime(), makeTickFormatter(), tooltipStyle, DeviceHistoryChart(), Props (+2 more)

### Community 105 - "voice-assistant/index.tsx"
Cohesion: 0.13
Nodes (19): AssistantImage, AssistantMessage, VoiceAssistantValue, ActionDetails(), ConversationMetrics(), DetailBlock(), formatCost(), formatDuration() (+11 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "router.test.ts"
Cohesion: 0.47
Nodes (5): baseHandlers(), fake, MAC(), queueDb(), wanRow

### Community 109 - "withSpan.ts"
Cohesion: 0.11
Nodes (17): instrumentDb(), parseStatement(), runTraced(), traceQuery(), headerAttributes(), instrumentGaxios(), patch(), recordBody() (+9 more)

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

### Community 114 - "server-metrics.test.ts"
Cohesion: 0.21
Nodes (10): DiscoSchema, historyQuery, MemoriaSchema, RedeSchema, SistemaStatus, SistemaStatusSchema, fake, realSsh (+2 more)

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

### Community 120 - "server/index.ts"
Cohesion: 0.27
Nodes (7): elysia, @elysia/static, builtAssets(), app, devOverrideWarning, server, trainStatusRoutes

### Community 121 - "state.ts"
Cohesion: 0.18
Nodes (14): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, DeviceState, statesEqual() (+6 more)

### Community 122 - "google/index.ts"
Cohesion: 0.29
Nodes (10): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+2 more)

### Community 123 - "googleRoutes"
Cohesion: 0.27
Nodes (3): googleRoutes, GoogleAccountService, redirectUri()

### Community 124 - "agent.test.ts"
Cohesion: 0.18
Nodes (5): FakeOpenRouter, Message, requests, RunnableTool, spies

### Community 125 - "instrumentLogger.ts"
Cohesion: 0.11
Nodes (23): DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), LogAttrs, logError(), logInfo() (+15 more)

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

### Community 132 - "microphone.ts"
Cohesion: 0.12
Nodes (20): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, openDevice(), openMicrophone() (+12 more)

### Community 133 - "public/index.tsx"
Cohesion: 0.16
Nodes (7): ensureCloudflareBypass(), MeProvider(), ToastContainer(), root, registerServiceWorker(), nav, original

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.09
Nodes (23): assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, auth, authResourceAction, authResourceGrants (+15 more)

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

### Community 142 - "StatusPlatformService"
Cohesion: 0.22
Nodes (7): statusPlatformRoutes, checkPlatformsStatus(), historyQuery, PlatformBody, latestChecksSubquery(), newestFirst(), StatusPlatformService

### Community 143 - "platforms.ts"
Cohesion: 0.22
Nodes (8): platforms, platformStatusChecks, platformStatusEnum, platformTypeEnum, statusPlatform, NewCheck, PlatformRow, tracer

### Community 145 - "DatePicker.tsx"
Cohesion: 0.39
Nodes (8): DatePicker(), iso(), MONTHS, pad(), parse(), Props, show(), WEEKDAYS

### Community 156 - "cloudflareSpeedtest.ts"
Cohesion: 0.48
Nodes (6): CloudflareSpeedtestResult, measureDownloadMbps(), measureLatencyMs(), measureUploadMbps(), median(), runCloudflareSpeedtest()

### Community 157 - "chatStream.test.ts"
Cohesion: 0.33
Nodes (3): streamChat(), REPLY, sent

### Community 158 - "SpeedtestLatest/index.tsx"
Cohesion: 0.50
Nodes (3): formatTime(), Latest, SpeedtestLatest()

### Community 159 - "RouterStatusChart/index.tsx"
Cohesion: 0.60
Nodes (4): formatTime(), isConnected(), Point, RouterStatusChart()

## Knowledge Gaps
- **1093 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1088 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1397 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `train-status.test.ts`, `birthday/index.tsx`, `permissions/index.tsx`, `public/index.tsx`, `@testing-library/react`, `tuya/component/DeviceDrawerContent/index.tsx`, `fail`, `tuya/index.tsx`, `Button.tsx`, `package.json`, `DatePicker.tsx`, `VoiceAssistantContext/index.tsx`, `provider.test.tsx`, `useStickToBottom.test.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `SpeedtestLatest/index.tsx`, `Toast.tsx`, `RouterStatusChart/index.tsx`, `voice-assistant/index.test.tsx`, `useToast`, `VoiceAssistantOverlay.tsx`, `HistoryTab.tsx`, `PlatformFormModal/index.tsx`, `status-platform/index.test.tsx`, `server-metrics/index.tsx`, `nearby-bus/index.tsx`, `DeviceTab.test.tsx`, `instrumentFrontend.ts`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `nearby-bus/index.test.tsx`, `TypedText.tsx`, `tplink/index.test.tsx`, `NearbyBusMap.tsx`, `SensorHistoryChart.tsx`, `voice-assistant/index.tsx`, `NearbyBusMap.test.tsx`?**
  _High betweenness centrality (0.217) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `birthday/index.tsx`, `service/conversation.ts`, `cameras/service/devices.ts`, `accounts.ts`, `package.json`, `platforms.ts`, `cameras/service/settings.ts`, `service/index.ts`, `sensors.ts`, `cloudflare/index.test.ts`, `authz.ts`, `state.ts`, `instrumentLogger.ts`, `tuya/service/devices.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `authentik/index.ts`, `birthday/index.tsx`, `package.json`, `service/index.ts`, `authz.ts`, `cameras/index.ts`, `service/gmail.ts`, `assistant/index.ts`, `nearby-bus/index.ts`, `jobs.test.ts`, `agent.ts`, `service/calendar.ts`, `cloudflare/index.test.ts`, `PlatformFormModal/index.tsx`, `tuya/index.ts`, `safeEnvGet`, `tplink/index.ts`, `google/index.test.ts`, `server-metrics.test.ts`, `server/index.ts`, `google/index.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1093 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0625 - nodes in this community are weakly interconnected._
- **Should `train-status.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05673274094326726 - nodes in this community are weakly interconnected._
- **Should `birthday/index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._