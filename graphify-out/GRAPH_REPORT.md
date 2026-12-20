# Graph Report - integra  (2026-12-13)

## Corpus Check
- 527 files · ~256,888 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3432 nodes · 8287 edges · 154 communities (137 shown, 17 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 195 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9fae937f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- nearby-bus/index.tsx
- train-status/model.ts
- pulsar/client.ts
- openinference.ts
- sourceMaps.ts
- @testing-library/react
- PresetForm/index.tsx
- fail
- withSpan
- cron.ts
- SensorCard/index.tsx
- guard.ts
- accounts.ts
- schema.ts
- package.json
- status-platform/service/fetchers/index.ts
- VoiceAssistantOverlay.tsx
- service/index.ts
- service/alarm.ts
- dependencies
- VoiceAssistantContext/index.tsx
- voice.ts
- tuyaRoutes
- authz.ts
- tuya-db.ts
- cameras/index.ts
- GmailService
- assistant/index.ts
- StatusHistory/index.tsx
- microphone.ts
- birthday/index.tsx
- router.ts
- devLocal.test.ts
- MeContext.tsx
- jobs.test.ts
- agent.ts
- helpers.ts
- train-status.test.ts
- sw.test.ts
- service/images.ts
- describe.ts
- network.test.ts
- agent.test.ts
- audio.ts
- Toast.tsx
- tuya-tools.test.ts
- tuya/index.tsx
- service/calendar.ts
- HistoryTab.tsx
- openapi.ts
- devDependencies
- GlobalDrawerContext/index.tsx
- server-metrics/index.tsx
- status-platform/index.tsx
- LiveVideo.test.tsx
- cameras/service/settings.ts
- tuya/index.ts
- voice-assistant/index.test.tsx
- safeEnvGet
- tplink/index.ts
- service/client.ts
- status-platform/index.test.tsx
- provider.test.tsx
- renderWithProviders
- cloud/client.ts
- permissions/index.ts
- dvrip.ts
- server/index.ts
- logWarn
- train-status/index.tsx
- routerTelemetry.ts
- service/conversation.ts
- status-platform/model.ts
- compilerOptions
- ErrorBoundary.test.tsx
- CameraDeviceService
- alarms.ts
- server/index.test.ts
- Backend
- StatusPlatformService
- TypedText.tsx
- frigate/index.test.ts
- DeviceService
- tplink/index.test.tsx
- imageUpload.test.ts
- db/tuya.ts
- cameras/service/devices.ts
- Routes
- What You Must Do When Invoked
- handler.ts
- TuyaMessageSubscribeWebsocket
- nearby-bus/index.test.tsx
- instrumentFrontend.ts
- DeviceState
- birthday.test.ts
- motiva.ts
- Ciclo de uma rodada
- scripts
- ssh.test.ts
- PresetService
- RecordingsList.test.tsx
- Triggers
- status-platform/component/HistoryModal/index.tsx
- react
- Flow
- elysia
- key
- train-status/index.test.tsx
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- cloudflareBypass.test.ts
- transcriber.ts
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- google/index.ts
- sensors.ts
- service/gmail.ts
- tools/calendar.ts
- db/auth.ts
- cron.test.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- permissions/service.test.ts
- Integra
- gotify.ts
- useToast
- AGENTS.md
- speechStream.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- voice-assistant/index.tsx
- TrainLineStatus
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
1. `react` - 144 edges
2. `useToast()` - 83 edges
3. `@testing-library/react` - 58 edges
4. `withSpan()` - 45 edges
5. `safeEnvGet()` - 39 edges
6. `useGlobalDrawer()` - 33 edges
7. `tuyaRoutes` - 33 edges
8. `Button()` - 32 edges
9. `fail()` - 32 edges
10. `zod` - 31 edges

## Surprising Connections (you probably didn't know these)
- `Probe()` --calls--> `useMe()`  [EXTRACTED]
  test/public/components/me.test.tsx → public/components/MeContext.tsx
- `Bad()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `Trigger()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `make()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/client.test.ts → server/modules/cameras/service/recordings.ts
- `Ask()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx

## Import Cycles
- None detected.

## Communities (154 total, 17 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.10
Nodes (36): getCamerasEdenClient(), cameras(), DeviceTab(), Dialog, DIALOG_TITLES, ImportButton(), Sections(), Camera (+28 more)

### Community 1 - "nearby-bus/index.tsx"
Cohesion: 0.06
Nodes (60): getNearbyBusEdenClient(), etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), lineColor(), placeName(), streetName() (+52 more)

### Community 2 - "train-status/model.ts"
Cohesion: 0.16
Nodes (21): ProcessedTrainLine, TRAIN_LINES, TrainCompany, TrainLineData, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine (+13 more)

### Community 3 - "pulsar/client.ts"
Cohesion: 0.16
Nodes (20): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+12 more)

### Community 4 - "openinference.ts"
Cohesion: 0.06
Nodes (58): instrumentDb(), parseStatement(), runTraced(), traceQuery(), headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody() (+50 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.16
Nodes (21): main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log, multipartBody() (+13 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.06
Nodes (43): EMPTY_PRESET_DRAFT, @testing-library/react, Call, fail(), Handler, mockTuyaFetch(), btn(), device() (+35 more)

### Community 7 - "PresetForm/index.tsx"
Cohesion: 0.05
Nodes (80): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), Props, Switch() (+72 more)

### Community 8 - "fail"
Cohesion: 0.09
Nodes (19): ApiCall, fail(), Handler, Reply, useApi(), calls, rows, submit() (+11 more)

### Community 9 - "withSpan"
Cohesion: 0.10
Nodes (28): withSpan(), discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE (+20 more)

### Community 10 - "cron.ts"
Cohesion: 0.06
Nodes (35): CronJobEntry, jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, DbSyncOutcome, log (+27 more)

### Community 11 - "SensorCard/index.tsx"
Cohesion: 0.53
Nodes (4): batteryLabel(), formatHumidity(), formatTemperature(), SensorCard()

### Community 12 - "guard.ts"
Cohesion: 0.11
Nodes (40): zod, EmitStreamEvent, toDataUrl(), BirthdayRow, MONTHS, cronTools(), defaultAccount(), gmailTools() (+32 more)

### Community 13 - "accounts.ts"
Cohesion: 0.14
Nodes (17): google, googleAccounts, AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary, oauthCredentials() (+9 more)

### Community 14 - "schema.ts"
Cohesion: 0.07
Nodes (38): drizzle-orm, birthday, birthdayEvents, db, DiskSnapshot, serverMetrics, serverMetricsSnapshots, serverMetricsSpeedtestSnapshots (+30 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (37): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+29 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "VoiceAssistantOverlay.tsx"
Cohesion: 0.17
Nodes (14): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+6 more)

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
Cohesion: 0.15
Nodes (22): addUsage(), CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE, readWakePreference(), RESUME_WINDOW_MS (+14 more)

### Community 22 - "voice.ts"
Cohesion: 0.08
Nodes (16): FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeVoskClient, FakeWorkletNode, installVoiceFakes(), Listener (+8 more)

### Community 23 - "tuyaRoutes"
Cohesion: 0.13
Nodes (5): grantCreatorOrRollback(), tuyaRoutes, handleSensorReport(), SensorService, revokeResourceGrants()

### Community 24 - "authz.ts"
Cohesion: 0.08
Nodes (34): ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER, AUTH_USERNAME_HEADER, authz, AUTHZ_PLUGIN_NAME (+26 more)

### Community 25 - "tuya-db.ts"
Cohesion: 0.17
Nodes (14): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, chain, fakeDbCalls, fakeDbResults, installFakeDb() (+6 more)

### Community 26 - "cameras/index.ts"
Cohesion: 0.08
Nodes (33): cameraCall(), cameraBody, cameraSettingsBody, formatBody, networkSettingsBody, presetBody, RECORDING_FILE, recordingFileQuery (+25 more)

### Community 27 - "GmailService"
Cohesion: 0.19
Nodes (6): googleRoutes, cleanAccessCodeEmails(), extractPayslips(), findHeader(), GmailService, summarize()

### Community 28 - "assistant/index.ts"
Cohesion: 0.11
Nodes (22): ChatRequestBody, streamChat(), log, VOSK_MODEL_FILE, AssistantConfig, ChatBody, ChatReply, ConversationDetail (+14 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.14
Nodes (23): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+15 more)

### Community 30 - "microphone.ts"
Cohesion: 0.12
Nodes (20): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, openDevice(), openMicrophone() (+12 more)

### Community 31 - "birthday/index.tsx"
Cohesion: 0.31
Nodes (9): getBirthdayEdenClient(), EventFormModal(), EventFormValues, Props, birthdayDashboard, EventRow, MONTHS, WEEKDAYS (+1 more)

### Community 32 - "router.ts"
Cohesion: 0.09
Nodes (38): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached() (+30 more)

### Community 33 - "devLocal.test.ts"
Cohesion: 0.10
Nodes (18): { proxyUrl }, BunOptions, createLocalProxy(), DevLocalHandle, ENV_KEYS, installDevLocal(), InstallOptions, isLocalHost() (+10 more)

### Community 34 - "MeContext.tsx"
Cohesion: 0.09
Nodes (24): Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, isAccessDenied(), PERMISSION_DENIED_MESSAGE (+16 more)

### Community 35 - "jobs.test.ts"
Cohesion: 0.10
Nodes (19): googleapis, ChatCompletionResponse, MessageContent, chain, installDb(), real, restoreDb(), state (+11 more)

### Community 36 - "agent.ts"
Cohesion: 0.09
Nodes (23): @openrouter/agent, AssistantSettings, AssistantAgent, buildInput(), buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage (+15 more)

### Community 37 - "helpers.ts"
Cohesion: 0.07
Nodes (21): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, FakeRecognizer, trash() (+13 more)

### Community 38 - "train-status.test.ts"
Cohesion: 0.15
Nodes (11): trainStatusRoutes, checkTrainLinesStatus(), newestFirst(), TrainStatusService, getTrainLinesStatus(), buildSegments(), ccrBody, cptmBody (+3 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "service/images.ts"
Cohesion: 0.10
Nodes (16): StoredImage, assistantRoutes, toChatRequest(), toSummary(), ChatRequest, ConversationService, titleFrom(), IMAGE_ROUTE (+8 more)

### Community 41 - "describe.ts"
Cohesion: 0.13
Nodes (17): CameraDescription, DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items (+9 more)

### Community 42 - "network.test.ts"
Cohesion: 0.07
Nodes (25): createFakeDb(), writes(), fake, okClient, row, seenCreds, CABO, fake (+17 more)

### Community 43 - "agent.test.ts"
Cohesion: 0.08
Nodes (17): authzTestOverride, installTestAuthz(), TEST_USER, FakeOpenRouter, Message, requests, RunnableTool, spies (+9 more)

### Community 44 - "audio.ts"
Cohesion: 0.10
Nodes (24): acquireElevenLabsSlot(), AudioService, DEFAULT_ELEVENLABS_MODEL, DEFAULT_TTS_MODEL, DEFAULT_VOICE, ELEVENLABS_API_URL, ELEVENLABS_OUTPUT_FORMAT, ELEVENLABS_RETRY_DELAYS_MS (+16 more)

### Community 45 - "Toast.tsx"
Cohesion: 0.09
Nodes (31): ConfirmDialog(), ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmProvider(), ConfirmState, DEFAULT_STATE, useConfirm() (+23 more)

### Community 46 - "tuya-tools.test.ts"
Cohesion: 0.18
Nodes (9): Preset, base, hidden, lamp, offline, ON, plug, preset (+1 more)

### Community 47 - "tuya/index.tsx"
Cohesion: 0.11
Nodes (34): Button(), Props, Variant, variantClasses, Modal(), Props, Option, Props (+26 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.15
Nodes (14): BRAZILIAN_HOLIDAYS_CALENDAR_ID, Calendar, CalendarEvent, CalendarService, clampResults(), EventInput, EventQuery, formatEvent() (+6 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.16
Nodes (16): dayLabel(), dayRange(), DaySummary, FrigateEvent, getJson(), HistoryTab(), hourOf(), unix() (+8 more)

### Community 50 - "openapi.ts"
Cohesion: 0.13
Nodes (19): author, email, name, url, description, displayName, license, name (+11 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.05
Nodes (49): Content(), DASHBOARD_LIST, DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, useGlobalDrawer(), initialsOf() (+41 more)

### Community 53 - "server-metrics/index.tsx"
Cohesion: 0.11
Nodes (18): getServerMetricsEdenClient(), DiskUsage(), usageColor(), formatTime(), MemoryChart(), Point, formatTime(), NetworkChart() (+10 more)

### Community 54 - "status-platform/index.tsx"
Cohesion: 0.23
Nodes (15): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HistoryModal(), isValidPlatform(), PlatformFields(), PlatformFormModal() (+7 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "cameras/service/settings.ts"
Cohesion: 0.12
Nodes (27): camerasRoutes, CameraSettingsInput, cameraReplied(), configPatcher(), connect(), DvripClient, DvripError, session() (+19 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.12
Nodes (21): DEVICE_AS_SENSOR, SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery, includeHiddenQuery (+13 more)

### Community 58 - "voice-assistant/index.test.tsx"
Cohesion: 0.09
Nodes (19): controlledStream(), holdChat(), ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER (+11 more)

### Community 59 - "safeEnvGet"
Cohesion: 0.19
Nodes (18): cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), cameraSnapshot(), frigateFetch() (+10 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.08
Nodes (15): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+7 more)

### Community 61 - "service/client.ts"
Cohesion: 0.09
Nodes (23): registerServiceWorker(), COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClient, TpLinkClientOptions, tracer, withSpan() (+15 more)

### Community 62 - "status-platform/index.test.tsx"
Cohesion: 0.11
Nodes (14): malformed(), calls, Cfg, resourceOptions, routeOptions, users, calls, history() (+6 more)

### Community 63 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 64 - "renderWithProviders"
Cohesion: 0.08
Nodes (19): renderWithProviders(), calls, frente, imported, info, ITEMS, recordings, render() (+11 more)

### Community 65 - "cloud/client.ts"
Cohesion: 0.14
Nodes (13): @tuya/tuya-connector-nodejs, DATA_CENTERS, getDeviceDetail(), getDevicesStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice, TuyaCommand (+5 more)

### Community 66 - "permissions/index.ts"
Cohesion: 0.15
Nodes (20): LAST_MANAGER, meRoutes, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, createResourceGrant(), deleteResourceGrant() (+12 more)

### Community 67 - "dvrip.ts"
Cohesion: 0.12
Nodes (21): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_OK (+13 more)

### Community 68 - "server/index.ts"
Cohesion: 0.21
Nodes (9): @elysia/static, jobRegistry, app, devOverrideWarning, server, voskAssetRoutes, cronsRoutes, SCHEDULE_LABELS (+1 more)

### Community 69 - "logWarn"
Cohesion: 0.13
Nodes (17): logWarn(), meter, syncTpLinkData(), CircuitBreakerState, CONFIG, errorStates, getCircuitBreakerState(), log (+9 more)

### Community 70 - "train-status/index.tsx"
Cohesion: 0.19
Nodes (14): getTrainStatusEdenClient(), Card(), Props, STATUS_DOT, STATUS_LABEL, CardSkeleton(), HEALTHY_STATUSES, HistoryModal() (+6 more)

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.10
Nodes (27): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-logs, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions (+19 more)

### Community 72 - "service/conversation.ts"
Cohesion: 0.14
Nodes (16): assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, AssistantUsage, addUsage(), Conversation (+8 more)

### Community 73 - "status-platform/model.ts"
Cohesion: 0.14
Nodes (13): platforms, platformStatusEnum, platformTypeEnum, statusPlatform, FIXED_URL_PLATFORMS, historyQuery, PlatformBody, PLATFORMS (+5 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "ErrorBoundary.test.tsx"
Cohesion: 0.11
Nodes (15): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+7 more)

### Community 77 - "alarms.ts"
Cohesion: 0.21
Nodes (11): ALARM_CONFIGS, ALARM_SERVER_PORT, EVENT_LABELS, extractMessages(), forwardAlarm(), handleAlarm(), log, MAX_BUFFER (+3 more)

### Community 78 - "server/index.test.ts"
Cohesion: 0.12
Nodes (15): MANAGER_ROUTE_KEY, alarmServer, envKeys, gaxios, log, once, pulsar, realAlarms (+7 more)

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "StatusPlatformService"
Cohesion: 0.26
Nodes (5): statusPlatformRoutes, checkPlatformsStatus(), latestChecksSubquery(), newestFirst(), StatusPlatformService

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "frigate/index.test.ts"
Cohesion: 0.19
Nodes (5): env, FakeWebSocket, get(), login, sent

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.14
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "db/tuya.ts"
Cohesion: 0.22
Nodes (8): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors

### Community 87 - "cameras/service/devices.ts"
Cohesion: 0.14
Nodes (17): cameraDevices, camerasSchema, presetThumbnails, NetworkSettingsInput, ipToHex(), blockedUntil, CONFIG_ITEMS, inFlight (+9 more)

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "handler.ts"
Cohesion: 0.25
Nodes (10): getDeviceStatus(), TuyaStatusEntry, cloudStatusToSwitchState(), fullStatusByDevice, handleDeviceReport(), handleOnlineChange(), handlePulsarMessage(), mergedStatus() (+2 more)

### Community 92 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 93 - "instrumentFrontend.ts"
Cohesion: 0.15
Nodes (14): fetchRumConfig(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), RUM_SERVICE_NAME, APP_VERSION, @openobserve/browser-logs (+6 more)

### Community 94 - "DeviceState"
Cohesion: 0.29
Nodes (7): DeviceChangeEvent, DeviceState, Device, DeviceWithState, PublicDevice, rowToState(), StateService

### Community 95 - "birthday.test.ts"
Cohesion: 0.05
Nodes (35): birthdayTools(), toView(), birthdayRoutes, NOT_FOUND, sendBirthdayMessage(), EventBody, BirthdayService, buildBirthdayMessage() (+27 more)

### Community 96 - "motiva.ts"
Cohesion: 0.17
Nodes (11): motivaTrilhosRoutes, APIM_HOST, COMMUTE_LEGS, CommuteLeg, LegStatus, NextTrainEntry, cache, commuteStatus() (+3 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, assistant:model, assistant:voices, build:web, db:studio, db:sync, dev, dev:local (+4 more)

### Community 99 - "ssh.test.ts"
Cohesion: 0.18
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 102 - "RecordingsList.test.tsx"
Cohesion: 0.22
Nodes (6): calls, camera, interval, LIST, prepare(), states

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "status-platform/component/HistoryModal/index.tsx"
Cohesion: 0.29
Nodes (6): StatusVisual, HEALTHY_STATUSES, Props, StatusCheck, StatusSegment, VISUALS

### Community 105 - "react"
Cohesion: 0.07
Nodes (33): Drawer(), Props, IconButton(), CameraCard(), ControlsTab(), LABELS, sameFeatures(), EventsTab() (+25 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "elysia"
Cohesion: 0.11
Nodes (15): cloudflare, elysia, bypassToken, cloudflare, cloudflareRoutes, CloudflareRules, saved, checkIfIsValid (+7 more)

### Community 108 - "key"
Cohesion: 0.18
Nodes (9): ws, key(), encrypt(), FakeWebSocket, installFakeWs(), frame(), make(), frame() (+1 more)

### Community 109 - "train-status/index.test.tsx"
Cohesion: 0.16
Nodes (11): fakeRecharts(), history, realRecharts, speedtest, calls, history(), historyFn(), iso() (+3 more)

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

### Community 115 - "transcriber.ts"
Cohesion: 0.22
Nodes (11): Microphone, Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript() (+3 more)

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

### Community 120 - "google/index.ts"
Cohesion: 0.29
Nodes (10): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+2 more)

### Community 121 - "sensors.ts"
Cohesion: 0.11
Nodes (13): DEVICE_FIELDS, DeviceField, diffDeviceState(), SensorChangeEvent, TuyaEventBus, tuyaEvents, KIND_BY_CATEGORY, ReadingHistoryPage (+5 more)

### Community 122 - "service/gmail.ts"
Cohesion: 0.32
Nodes (7): RFC-2047, buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader(), SendInput

### Community 123 - "tools/calendar.ts"
Cohesion: 0.54
Nodes (7): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy()

### Community 124 - "db/auth.ts"
Cohesion: 0.29
Nodes (6): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers

### Community 125 - "cron.test.ts"
Cohesion: 0.29
Nodes (6): fns, mods, prevEnv, prevTuya, prune, real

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

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "gotify.ts"
Cohesion: 0.12
Nodes (21): authentikRoutes, loginFailedBody, generateMessage(), endOfTodayISO(), formatEventMessage(), formatSaoPaulo(), getPending(), NON_EVENTS (+13 more)

### Community 133 - "useToast"
Cohesion: 0.10
Nodes (27): Input(), Props, useToast(), getTplinkEdenClient(), Device, DeviceDrawerContent(), Interface, InterfaceRow() (+19 more)

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "speechStream.ts"
Cohesion: 0.43
Nodes (4): createSentencer(), ACTION_CLAIM, WRITE_TOOLS, run()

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

### Community 142 - "voice-assistant/index.tsx"
Cohesion: 0.10
Nodes (20): AssistantImage, AssistantMessage, VoiceAssistantValue, ActionDetails(), ConversationMetrics(), DetailBlock(), formatCost(), formatDuration() (+12 more)

### Community 143 - "TrainLineStatus"
Cohesion: 0.83
Nodes (3): TrainLineStatus, StatusCheck, StatusSegment

## Knowledge Gaps
- **1067 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1062 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1369 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `nearby-bus/index.tsx`, `useToast`, `@testing-library/react`, `PresetForm/index.tsx`, `fail`, `SensorCard/index.tsx`, `voice-assistant/index.tsx`, `package.json`, `VoiceAssistantOverlay.tsx`, `VoiceAssistantContext/index.tsx`, `StatusHistory/index.tsx`, `birthday/index.tsx`, `MeContext.tsx`, `Toast.tsx`, `tuya/index.tsx`, `HistoryTab.tsx`, `GlobalDrawerContext/index.tsx`, `server-metrics/index.tsx`, `status-platform/index.tsx`, `LiveVideo.test.tsx`, `voice-assistant/index.test.tsx`, `status-platform/index.test.tsx`, `provider.test.tsx`, `renderWithProviders`, `train-status/index.tsx`, `ErrorBoundary.test.tsx`, `TypedText.tsx`, `tplink/index.test.tsx`, `nearby-bus/index.test.tsx`, `RecordingsList.test.tsx`, `status-platform/component/HistoryModal/index.tsx`, `train-status/index.test.tsx`?**
  _High betweenness centrality (0.181) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `nearby-bus/index.tsx`, `gotify.ts`, `withSpan`, `package.json`, `cameras/index.ts`, `assistant/index.ts`, `birthday/index.tsx`, `jobs.test.ts`, `agent.ts`, `train-status.test.ts`, `tuya/index.ts`, `safeEnvGet`, `tplink/index.ts`, `permissions/index.ts`, `status-platform/model.ts`, `birthday.test.ts`, `elysia`, `google/index.ts`, `tools/calendar.ts`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `train-status.test.ts`, `service/conversation.ts`, `withSpan`, `elysia`, `alarms.ts`, `accounts.ts`, `package.json`, `service/index.ts`, `cameras/service/devices.ts`, `cameras/service/settings.ts`, `sensors.ts`, `authz.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1067 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `nearby-bus/index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05517503805175038 - nodes in this community are weakly interconnected._
- **Should `openinference.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.060455486542443065 - nodes in this community are weakly interconnected._