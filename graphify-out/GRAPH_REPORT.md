# Graph Report - integra  (2026-12-20)

## Corpus Check
- 539 files · ~262,901 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3480 nodes · 8445 edges · 165 communities (150 shown, 15 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 199 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d303efd4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- nearby-bus/index.tsx
- train-status/model.ts
- birthday/index.tsx
- schema.ts
- sourceMaps.ts
- @testing-library/react
- PresetForm/index.tsx
- fail
- useToast
- permissions/index.ts
- provider.test.tsx
- guard.ts
- accounts.ts
- db/index.ts
- package.json
- platforms.ts
- cameras/service/settings.ts
- service/index.ts
- service/alarm.ts
- dependencies
- VoiceAssistantContext/index.tsx
- voice.ts
- handler.ts
- authz.ts
- tuya-db.ts
- recordings.ts
- GmailService
- GlobalDrawerContext/index.tsx
- StatusHistory/index.tsx
- transcriber.ts
- SensorHistoryChart.tsx
- router.ts
- instrumentLogger.ts
- MeContext.tsx
- google/index.test.ts
- farewell.ts
- helpers.ts
- passwordCrypto.ts
- sw.test.ts
- agent.ts
- openinference.ts
- server/index.test.ts
- agent.test.ts
- TpLinkClient
- tplink/index.tsx
- motiva.ts
- status-platform/index.test.tsx
- service/calendar.ts
- HistoryTab.tsx
- elysia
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
- deviceState.ts
- jobs.test.ts
- dvrip.ts
- frigate/index.test.ts
- service/client.ts
- instrumentFrontend.ts
- routerTelemetry.ts
- cameras/service/devices.ts
- renderWithProviders
- compilerOptions
- ErrorBoundary.test.tsx
- Topology/index.tsx
- tuyaRoutes
- nearby-bus/index.test.tsx
- Backend
- recordSpanError
- TypedText.tsx
- service/images.ts
- tuya-fixtures.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- network.ts
- cameras/service/settings.test.ts
- Routes
- What You Must Do When Invoked
- service/collect.ts
- tuya/types.ts
- google/index.ts
- cache.ts
- calendarReminders.ts
- tuya/service/devices.ts
- cron.ts
- Ciclo de uma rodada
- scripts
- ssh.test.ts
- tuya-tools.test.ts
- camerasRoutes
- Triggers
- tuya/index.test.tsx
- voice-assistant/index.tsx
- Flow
- instrumentDb.ts
- alarms.ts
- withSpan
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- train-status.test.ts
- PresetPanel.test.tsx
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- service/gmail.ts
- state.ts
- SensorCard/index.tsx
- react
- microphone.ts
- db/sync.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- gotify.ts
- Integra
- wakeWord.ts
- Toast.tsx
- AGENTS.md
- assistant/index.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- conversation.test.ts
- cloudflare/index.test.ts
- watch.sh
- TuyaEventBus
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts
- TrainLineStatus
- network.test.ts
- speaker.ts
- server/index.ts
- cron.test.ts
- speechStream.ts
- router.test.ts
- cloudflareBypass.test.ts
- chatStream.test.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 151 edges
2. `useToast()` - 86 edges
3. `@testing-library/react` - 61 edges
4. `withSpan()` - 45 edges
5. `safeEnvGet()` - 39 edges
6. `tuyaRoutes` - 34 edges
7. `fail()` - 34 edges
8. `useGlobalDrawer()` - 33 edges
9. `zod` - 32 edges
10. `Button()` - 32 edges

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

## Communities (165 total, 15 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.09
Nodes (37): getCamerasEdenClient(), CameraDescription, cameras(), DeviceTab(), Dialog, DIALOG_TITLES, ImportButton(), Sections() (+29 more)

### Community 1 - "nearby-bus/index.tsx"
Cohesion: 0.05
Nodes (60): getNearbyBusEdenClient(), etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), lineColor(), placeName(), streetName() (+52 more)

### Community 2 - "train-status/model.ts"
Cohesion: 0.17
Nodes (22): ProcessedTrainLine, TRAIN_LINES, TrainCompany, TrainLineData, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine (+14 more)

### Community 3 - "birthday/index.tsx"
Cohesion: 0.13
Nodes (17): getBirthdayEdenClient(), EventFormModal(), EventFormValues, birthdayDashboard, EventRow, MONTHS, WEEKDAYS, birthdayRoutes (+9 more)

### Community 4 - "schema.ts"
Cohesion: 0.10
Nodes (15): DiskUsage(), usageColor(), birthday, birthdayEvents, cronJobSettings, crons, google, googleAccounts (+7 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.15
Nodes (21): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+13 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.12
Nodes (23): clip(), @testing-library/react, Call, fail(), Handler, mockTuyaFetch(), btn(), field() (+15 more)

### Community 7 - "PresetForm/index.tsx"
Cohesion: 0.12
Nodes (32): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), DeviceCard(), LampControls() (+24 more)

### Community 8 - "fail"
Cohesion: 0.08
Nodes (21): ApiCall, fail(), Handler, Reply, useApi(), calls, rows, submit() (+13 more)

### Community 9 - "useToast"
Cohesion: 0.16
Nodes (28): Button(), Props, Variant, variantClasses, Modal(), Props, useToast(), Props (+20 more)

### Community 10 - "permissions/index.ts"
Cohesion: 0.16
Nodes (20): LAST_MANAGER, meRoutes, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, createResourceGrant(), deleteResourceGrant() (+12 more)

### Community 11 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 12 - "guard.ts"
Cohesion: 0.12
Nodes (39): zod, EmitStreamEvent, toDataUrl(), BirthdayRow, birthdayTools(), MONTHS, toView(), cronTools() (+31 more)

### Community 13 - "accounts.ts"
Cohesion: 0.17
Nodes (16): requireScope(), AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary, oauthCredentials(), redirectUri() (+8 more)

### Community 14 - "db/index.ts"
Cohesion: 0.13
Nodes (17): drizzle-orm, db, tplink, tplinkDevices, tplinkDeviceType, tplinkInterfaces, tplinkOnlineChecks, tplinkOnlineDeviceChecks (+9 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (36): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+28 more)

### Community 16 - "platforms.ts"
Cohesion: 0.06
Nodes (49): platforms, platformStatusChecks, platformStatusEnum, platformTypeEnum, statusPlatform, statusPlatformRoutes, checkPlatformsStatus(), historyQuery (+41 more)

### Community 17 - "cameras/service/settings.ts"
Cohesion: 0.12
Nodes (23): CameraSettingsInput, cameraReplied(), configPatcher(), connect(), DvripClient, DvripError, applyCameraSettings(), captureThumbnail() (+15 more)

### Community 18 - "service/index.ts"
Cohesion: 0.12
Nodes (27): Catalog, createRouteGrant(), GrantStatus, listResourceGrantRows(), listRouteGrantRows(), listUserGrants(), log, managerUserIds() (+19 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (36): checkTrainLinesAlarm(), ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey(), buildAlarmMessage() (+28 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+32 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.14
Nodes (19): streamChat(), AssistantImage, addUsage(), AssistantMessage, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS (+11 more)

### Community 22 - "voice.ts"
Cohesion: 0.08
Nodes (16): FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeVoskClient, FakeWorkletNode, installVoiceFakes(), Listener (+8 more)

### Community 23 - "handler.ts"
Cohesion: 0.08
Nodes (11): TuyaStatusEntry, HistoryService, fullStatusByDevice, handleDeviceReport(), handleOnlineChange(), handlePulsarMessage(), handleSensorReport(), PulsarMessage (+3 more)

### Community 24 - "authz.ts"
Cohesion: 0.06
Nodes (42): jobRegistry, auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers, SCHEDULE_LABELS (+34 more)

### Community 25 - "tuya-db.ts"
Cohesion: 0.13
Nodes (17): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, chain, fakeDbCalls, fakeDbResults, installFakeDb() (+9 more)

### Community 26 - "recordings.ts"
Cohesion: 0.12
Nodes (22): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+14 more)

### Community 27 - "GmailService"
Cohesion: 0.17
Nodes (8): defaultAccount(), gmailTools(), resolveLabel(), googleRoutes, cleanAccessCodeEmails(), findHeader(), GmailService, summarize()

### Community 28 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.06
Nodes (46): Content(), DASHBOARD_LIST, DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, useGlobalDrawer(), initialsOf() (+38 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.14
Nodes (23): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+15 more)

### Community 30 - "transcriber.ts"
Cohesion: 0.22
Nodes (11): Microphone, Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript() (+3 more)

### Community 31 - "SensorHistoryChart.tsx"
Cohesion: 0.23
Nodes (16): formatTime(), isConnected(), Point, RouterStatusChart(), bucketCount(), downsample(), evenTicks(), formatTime() (+8 more)

### Community 32 - "router.ts"
Cohesion: 0.09
Nodes (37): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached() (+29 more)

### Community 33 - "instrumentLogger.ts"
Cohesion: 0.14
Nodes (16): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, getLogger(), LogAttrs, logError(), setupLoggerProvider(), CircuitBreakerState, CONFIG (+8 more)

### Community 34 - "MeContext.tsx"
Cohesion: 0.10
Nodes (23): Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, isAccessDenied(), PERMISSION_DENIED_MESSAGE (+15 more)

### Community 35 - "google/index.test.ts"
Cohesion: 0.14
Nodes (12): googleapis, chain, installDb(), real, restoreDb(), state, saved, url() (+4 more)

### Community 36 - "farewell.ts"
Cohesion: 0.33
Nodes (5): FAREWELL, FAREWELL_OR_FILLER, FAREWELL_PHRASES, FILLERS, isFarewell()

### Community 37 - "helpers.ts"
Cohesion: 0.08
Nodes (18): FakeRecognizer, trash(), row, spies, cal, spies, spies, makeContext() (+10 more)

### Community 38 - "passwordCrypto.ts"
Cohesion: 0.18
Nodes (13): arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer(), uint8ArrayToHex(), fake, okClient (+5 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "agent.ts"
Cohesion: 0.08
Nodes (25): @openrouter/agent, StoredImage, logWarn(), assistantRoutes, toChatRequest(), toSummary(), AssistantAgent, buildInput() (+17 more)

### Community 41 - "openinference.ts"
Cohesion: 0.05
Nodes (66): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, httpClientDuration, asArray(), asNumber() (+58 more)

### Community 42 - "server/index.test.ts"
Cohesion: 0.12
Nodes (15): MANAGER_ROUTE_KEY, alarmServer, envKeys, gaxios, log, once, pulsar, realAlarms (+7 more)

### Community 43 - "agent.test.ts"
Cohesion: 0.08
Nodes (15): authzTestOverride, installTestAuthz(), TEST_USER, FakeOpenRouter, Message, requests, RunnableTool, spies (+7 more)

### Community 44 - "TpLinkClient"
Cohesion: 0.24
Nodes (4): TpLinkClient, withSpan(), getRouterClient(), getStatus()

### Community 45 - "tplink/index.tsx"
Cohesion: 0.07
Nodes (40): Input(), Props, Option, Props, Select(), Props, Switch(), getTplinkEdenClient() (+32 more)

### Community 46 - "motiva.ts"
Cohesion: 0.24
Nodes (10): motivaTrilhosRoutes, APIM_HOST, COMMUTE_LEGS, CommuteLeg, LegStatus, NextTrainEntry, cache, commuteStatus() (+2 more)

### Community 47 - "status-platform/index.test.tsx"
Cohesion: 0.11
Nodes (14): malformed(), calls, Cfg, resourceOptions, routeOptions, users, calls, history() (+6 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.13
Nodes (20): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy(), BRAZILIAN_HOLIDAYS_CALENDAR_ID (+12 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (19): dayLabel(), dayRange(), DaySummary, FrigateEvent, getJson(), HistoryTab(), hourOf(), unix() (+11 more)

### Community 50 - "elysia"
Cohesion: 0.12
Nodes (20): author, email, name, url, description, displayName, license, name (+12 more)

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
Cohesion: 0.14
Nodes (23): StatusVisual, getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HEALTHY_STATUSES, HistoryModal(), Props (+15 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "train-status/index.test.tsx"
Cohesion: 0.16
Nodes (11): fakeRecharts(), history, realRecharts, speedtest, calls, history(), historyFn(), iso() (+3 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.12
Nodes (22): DEVICE_AS_SENSOR, grantCreatorOrRollback(), SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery (+14 more)

### Community 58 - "voice-assistant/index.test.tsx"
Cohesion: 0.09
Nodes (19): controlledStream(), holdChat(), ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER (+11 more)

### Community 59 - "safeEnvGet"
Cohesion: 0.17
Nodes (22): node-ssh, cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), cameraSnapshot() (+14 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.08
Nodes (15): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+7 more)

### Community 61 - "server-metrics/index.tsx"
Cohesion: 0.13
Nodes (16): getServerMetricsEdenClient(), formatTime(), MemoryChart(), Point, formatTime(), NetworkChart(), Point, formatTime() (+8 more)

### Community 62 - "cameras/index.ts"
Cohesion: 0.33
Nodes (9): cameraCall(), cameraBody, cameraSettingsBody, formatBody, networkSettingsBody, presetBody, recordingFileQuery, recordingPrepareBody (+1 more)

### Community 63 - "sensors.ts"
Cohesion: 0.14
Nodes (13): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaSensorKind, tuyaSensorReadings, tuyaSensors, KIND_BY_CATEGORY (+5 more)

### Community 64 - "pulsar/index.ts"
Cohesion: 0.06
Nodes (36): crypto-js, ws, key(), IConfig, LoggerLevel, TuyaMessageSubscribeWebsocket, getTuyaEnvConfig(), IEnvConfig (+28 more)

### Community 65 - "deviceState.ts"
Cohesion: 0.17
Nodes (20): clamp(), hexToRgb(), hsvToRgb(), rgbToHex(), rgbToHsv(), WorkMode, CloudCodes, CloudDeviceCommand (+12 more)

### Community 66 - "jobs.test.ts"
Cohesion: 0.12
Nodes (14): Classification, classificationSchema, destinationFor(), extractPayslips(), PAYSLIP_SENDERS, ChatCompletionResponse, MessageContent, chatCalls (+6 more)

### Community 67 - "dvrip.ts"
Cohesion: 0.15
Nodes (19): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG_NAMES, Reply, RET_OK, RET_WRONG_PASSWORD (+11 more)

### Community 68 - "frigate/index.test.ts"
Cohesion: 0.19
Nodes (5): env, FakeWebSocket, get(), login, sent

### Community 69 - "service/client.ts"
Cohesion: 0.18
Nodes (16): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClientOptions, tracer, aesDecrypt(), aesEncrypt(), md5Hex() (+8 more)

### Community 70 - "instrumentFrontend.ts"
Cohesion: 0.18
Nodes (15): fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), APP_VERSION, @openobserve/browser-logs (+7 more)

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.10
Nodes (28): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions, elysiaOtel, appResource (+20 more)

### Community 72 - "cameras/service/devices.ts"
Cohesion: 0.12
Nodes (12): cameraDevices, camerasSchema, presetThumbnails, NetworkSettingsInput, blockedUntil, CONFIG_ITEMS, inFlight, LOGIN_BLOCK_MS (+4 more)

### Community 73 - "renderWithProviders"
Cohesion: 0.09
Nodes (16): renderWithProviders(), calls, frente, imported, info, ITEMS, recordings, render() (+8 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "ErrorBoundary.test.tsx"
Cohesion: 0.11
Nodes (15): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+7 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.09
Nodes (25): buildTopology(), hexOnly(), join(), shortConnection(), Topology, TopologyDevice, TopologyEdge, TopologyKind (+17 more)

### Community 77 - "tuyaRoutes"
Cohesion: 0.15
Nodes (5): tuyaRoutes, DeviceCommand, getDevicesMacs(), DeviceService, PresetService

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "recordSpanError"
Cohesion: 0.21
Nodes (10): headerAttributes(), instrumentGaxios(), patch(), recordBody(), serializeBody(), recordSpanError(), cjs, classes (+2 more)

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "service/images.ts"
Cohesion: 0.15
Nodes (13): logInfo(), log, sweepAssistantImages(), IMAGE_EXTENSIONS, IMAGE_ROUTE, IMAGE_URL_TTL_SECONDS, MAX_IMAGE_BYTES, ORPHAN_GRACE_MS (+5 more)

### Community 83 - "tuya-fixtures.ts"
Cohesion: 0.19
Nodes (10): SwitchControls(), device(), state(), r(), devices, last(), Over, ring() (+2 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "network.ts"
Cohesion: 0.23
Nodes (12): discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer (+4 more)

### Community 87 - "cameras/service/settings.test.ts"
Cohesion: 0.16
Nodes (10): MSG, createFakeDb(), fake, sent, client, fake, session, snapshot (+2 more)

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "service/collect.ts"
Cohesion: 0.09
Nodes (25): serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), DiscoSchema, historyQuery, MemoriaSchema, RedeSchema, SistemaStatus (+17 more)

### Community 91 - "tuya/types.ts"
Cohesion: 0.21
Nodes (13): Props, Props, Props, Props, Props, Props, Props, Device (+5 more)

### Community 92 - "google/index.ts"
Cohesion: 0.29
Nodes (10): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+2 more)

### Community 93 - "cache.ts"
Cohesion: 0.13
Nodes (18): summarySchema, SUPPORT_SENDERS, watchSupportTickets(), chatJson(), syncTpLinkData(), checkMissingReservations(), MISSING_AFTER_MS, decodeJwtExpiry() (+10 more)

### Community 94 - "calendarReminders.ts"
Cohesion: 0.24
Nodes (11): endOfTodayISO(), formatEventMessage(), formatSaoPaulo(), getPending(), NON_EVENTS, PendingReminder, scheduleCalendarMessages(), sendScheduledMessages() (+3 more)

### Community 95 - "tuya/service/devices.ts"
Cohesion: 0.11
Nodes (19): @tuya/tuya-connector-nodejs, DATA_CENTERS, getDeviceDetail(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice (+11 more)

### Community 96 - "cron.ts"
Cohesion: 0.13
Nodes (14): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, cacheRequests (+6 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, assistant:model, assistant:voices, build:web, db:studio, db:sync, dev, lint (+3 more)

### Community 99 - "ssh.test.ts"
Cohesion: 0.18
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 100 - "tuya-tools.test.ts"
Cohesion: 0.15
Nodes (11): tuyaPresets, Preset, PresetInput, base, hidden, lamp, offline, ON (+3 more)

### Community 102 - "camerasRoutes"
Cohesion: 0.38
Nodes (3): camerasRoutes, CameraInput, CameraDeviceService

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "tuya/index.test.tsx"
Cohesion: 0.15
Nodes (10): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts(), Data, full (+2 more)

### Community 105 - "voice-assistant/index.tsx"
Cohesion: 0.07
Nodes (38): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+30 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "instrumentDb.ts"
Cohesion: 0.29
Nodes (7): instrumentDb(), parseStatement(), runTraced(), traceQuery(), dbDuration, makeClient(), makeQuery()

### Community 108 - "alarms.ts"
Cohesion: 0.19
Nodes (12): ALARM_CONFIGS, ALARM_SERVER_PORT, EVENT_LABELS, extractMessages(), forwardAlarm(), handleAlarm(), ipToHex(), log (+4 more)

### Community 109 - "withSpan"
Cohesion: 0.13
Nodes (10): withSpan(), DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, ModelTool (+2 more)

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

### Community 114 - "train-status.test.ts"
Cohesion: 0.16
Nodes (10): trainStatusRoutes, checkTrainLinesStatus(), newestFirst(), TrainStatusService, buildSegments(), ccrBody, cptmBody, fake (+2 more)

### Community 115 - "PresetPanel.test.tsx"
Cohesion: 0.15
Nodes (9): calls, linked, LIST, render(), restart, saved, send, thumb (+1 more)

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

### Community 120 - "service/gmail.ts"
Cohesion: 0.32
Nodes (7): RFC-2047, buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader(), SendInput

### Community 121 - "state.ts"
Cohesion: 0.18
Nodes (14): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, DeviceState, statesEqual() (+6 more)

### Community 122 - "SensorCard/index.tsx"
Cohesion: 0.36
Nodes (6): batteryLabel(), formatHumidity(), formatTemperature(), SensorCard(), sensor(), r()

### Community 123 - "react"
Cohesion: 0.08
Nodes (31): Drawer(), Props, IconButton(), Bar(), Content(), frigateDashboard, gb(), uptime() (+23 more)

### Community 124 - "microphone.ts"
Cohesion: 0.24
Nodes (10): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, openDevice(), openMicrophone() (+2 more)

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

### Community 132 - "wakeWord.ts"
Cohesion: 0.22
Nodes (10): isWakePhrase(), loadModel(), MODEL_URL, startWakeWord(), WAKE_COOLDOWN_MS, WAKE_PHRASES, WakeWordEngine, WASM_URL (+2 more)

### Community 133 - "Toast.tsx"
Cohesion: 0.08
Nodes (29): ConfirmDialog(), ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmProvider(), ConfirmState, DEFAULT_STATE, useConfirm() (+21 more)

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "assistant/index.ts"
Cohesion: 0.08
Nodes (35): ChatRequestBody, assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, log, VOSK_MODEL_FILE (+27 more)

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

### Community 142 - "conversation.test.ts"
Cohesion: 0.24
Nodes (4): first(), makeFakeDb(), fake, fake

### Community 143 - "cloudflare/index.test.ts"
Cohesion: 0.13
Nodes (13): cloudflare, bypassToken, cloudflare, cloudflareRoutes, CloudflareRules, checkIfIsValid, cloudflareRoutes, createToken (+5 more)

### Community 156 - "TrainLineStatus"
Cohesion: 0.83
Nodes (3): TrainLineStatus, StatusCheck, StatusSegment

### Community 157 - "network.test.ts"
Cohesion: 0.20
Nodes (7): CABO, fake, found, registry, sent, store, WIFI

### Community 158 - "speaker.ts"
Cohesion: 0.42
Nodes (8): createSpeech(), loadSpeech(), outputContext(), playChime(), playWaiting(), speak(), Speaking, Speech

### Community 159 - "server/index.ts"
Cohesion: 0.31
Nodes (6): @elysia/static, builtAssets(), app, devOverrideWarning, server, voskAssetRoutes

### Community 160 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 161 - "speechStream.ts"
Cohesion: 0.43
Nodes (4): createSentencer(), ACTION_CLAIM, WRITE_TOOLS, run()

### Community 162 - "router.test.ts"
Cohesion: 0.47
Nodes (5): baseHandlers(), fake, MAC(), queueDb(), wanRow

## Knowledge Gaps
- **1082 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1077 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1384 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `nearby-bus/index.tsx`, `birthday/index.tsx`, `schema.ts`, `Toast.tsx`, `@testing-library/react`, `PresetForm/index.tsx`, `fail`, `useToast`, `provider.test.tsx`, `package.json`, `VoiceAssistantContext/index.tsx`, `useStickToBottom.test.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `SensorHistoryChart.tsx`, `MeContext.tsx`, `tplink/index.tsx`, `status-platform/index.test.tsx`, `HistoryTab.tsx`, `train-status/index.tsx`, `status-platform/index.tsx`, `LiveVideo.test.tsx`, `train-status/index.test.tsx`, `voice-assistant/index.test.tsx`, `server-metrics/index.tsx`, `renderWithProviders`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `nearby-bus/index.test.tsx`, `TypedText.tsx`, `tuya-fixtures.ts`, `tplink/index.test.tsx`, `tuya/types.ts`, `tuya/index.test.tsx`, `voice-assistant/index.tsx`, `PresetPanel.test.tsx`, `SensorCard/index.tsx`?**
  _High betweenness centrality (0.197) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `db/index.ts` to `birthday/index.tsx`, `assistant/index.ts`, `accounts.ts`, `package.json`, `cloudflare/index.test.ts`, `cameras/service/settings.ts`, `service/index.ts`, `platforms.ts`, `authz.ts`, `router.ts`, `sensors.ts`, `routerTelemetry.ts`, `cameras/service/devices.ts`, `network.ts`, `service/collect.ts`, `cache.ts`, `tuya/service/devices.ts`, `tuya-tools.test.ts`, `alarms.ts`, `train-status.test.ts`, `state.ts`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Why does `@testing-library/react` connect `@testing-library/react` to `nearby-bus/index.tsx`, `Toast.tsx`, `PresetForm/index.tsx`, `fail`, `provider.test.tsx`, `package.json`, `useStickToBottom.test.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `MeContext.tsx`, `tplink/index.tsx`, `status-platform/index.test.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `train-status/index.test.tsx`, `voice-assistant/index.test.tsx`, `renderWithProviders`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `nearby-bus/index.test.tsx`, `TypedText.tsx`, `tuya-fixtures.ts`, `tplink/index.test.tsx`, `tuya/index.test.tsx`, `PresetPanel.test.tsx`, `SensorCard/index.tsx`, `react`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1082 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09408033826638477 - nodes in this community are weakly interconnected._
- **Should `nearby-bus/index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05405405405405406 - nodes in this community are weakly interconnected._
- **Should `birthday/index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13118279569892474 - nodes in this community are weakly interconnected._