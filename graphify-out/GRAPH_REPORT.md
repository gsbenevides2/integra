# Graph Report - integra  (2026-12-20)

## Corpus Check
- 538 files · ~263,727 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3489 nodes · 8447 edges · 157 communities (142 shown, 15 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 198 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `909f44d0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- nearby-bus/index.tsx
- train-status/model.ts
- tools/birthday.ts
- audio.ts
- sourceMaps.ts
- @testing-library/react
- tuya/component/DeviceDrawerContent/index.tsx
- fail
- react
- train-status.test.ts
- provider.test.tsx
- guard.ts
- accounts.ts
- schema.ts
- package.json
- platforms.ts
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
- GmailService
- GlobalDrawerContext/index.tsx
- StatusHistory/index.tsx
- microphone.ts
- Toast.tsx
- router.ts
- devLocal.test.ts
- MeContext.tsx
- google-services.test.ts
- agent.ts
- tuya-tools.test.ts
- passwordCrypto.ts
- sw.test.ts
- assistantRoutes
- openinference.ts
- permissions/index.tsx
- helpers/auth.ts
- TpLinkClient
- tplink/index.tsx
- motiva.ts
- status-platform/index.test.tsx
- service/calendar.ts
- HistoryTab.tsx
- openapi.ts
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
- TuyaMessageSubscribeWebsocket
- deviceState.ts
- jobs.test.ts
- cameras/service/devices.ts
- frigate/index.test.ts
- service/client.ts
- instrumentFrontend.ts
- routerTelemetry.ts
- service/conversation.ts
- DeviceTab.test.tsx
- compilerOptions
- ErrorBoundary.test.tsx
- Topology/index.tsx
- DeviceService
- nearby-bus/index.test.tsx
- Backend
- withSpan
- TypedText.tsx
- service/images.ts
- CameraPage/index.test.tsx
- tplink/index.test.tsx
- imageUpload.test.ts
- network.ts
- tplink/index.test.ts
- Routes
- What You Must Do When Invoked
- server-metrics.test.ts
- key
- google/index.ts
- cache.ts
- calendarReminders.ts
- handler.ts
- cron.ts
- Ciclo de uma rodada
- scripts
- ssh.test.ts
- pulsar/index.ts
- camerasRoutes
- Triggers
- tuya-recharts.tsx
- voice-assistant/index.tsx
- Flow
- metrics.ts
- pulsar/client.ts
- imageGeneration.ts
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- train-status/service/checks.ts
- PresetPanel.test.tsx
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- service/gmail.ts
- state.ts
- SensorCard/index.tsx
- useToast
- instrumentGaxios.test.ts
- instrumentLogger.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- server/index.ts
- Integra
- EventsTab.tsx
- public-render.tsx
- AGENTS.md
- assistant/index.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- instrumentFetch.ts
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

## Communities (157 total, 15 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.11
Nodes (33): getCamerasEdenClient(), CameraDescription, cameras(), DeviceTab(), Dialog, DIALOG_TITLES, ImportButton(), Sections() (+25 more)

### Community 1 - "nearby-bus/index.tsx"
Cohesion: 0.05
Nodes (60): getNearbyBusEdenClient(), etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), lineColor(), placeName(), streetName() (+52 more)

### Community 2 - "train-status/model.ts"
Cohesion: 0.17
Nodes (22): ProcessedTrainLine, TRAIN_LINES, TrainCompany, TrainLineData, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine (+14 more)

### Community 3 - "tools/birthday.ts"
Cohesion: 0.23
Nodes (8): BirthdayRow, birthdayTools(), MONTHS, toView(), birthdayRoutes, NOT_FOUND, EventBody, BirthdayService

### Community 4 - "audio.ts"
Cohesion: 0.10
Nodes (24): acquireElevenLabsSlot(), AudioService, DEFAULT_ELEVENLABS_MODEL, DEFAULT_TTS_MODEL, DEFAULT_VOICE, ELEVENLABS_API_URL, ELEVENLABS_OUTPUT_FORMAT, ELEVENLABS_RETRY_DELAYS_MS (+16 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.15
Nodes (21): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+13 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.10
Nodes (30): @testing-library/react, Call, fail(), Handler, mockTuyaFetch(), btn(), device(), field() (+22 more)

### Community 7 - "tuya/component/DeviceDrawerContent/index.tsx"
Cohesion: 0.10
Nodes (45): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), Props, Switch() (+37 more)

### Community 8 - "fail"
Cohesion: 0.06
Nodes (35): ApiCall, fail(), Handler, Reply, useApi(), renderWithProviders(), calls, rows (+27 more)

### Community 9 - "react"
Cohesion: 0.14
Nodes (24): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+16 more)

### Community 10 - "train-status.test.ts"
Cohesion: 0.25
Nodes (5): ccrBody, cptmBody, fake, liaBody, ticBody

### Community 11 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 12 - "guard.ts"
Cohesion: 0.12
Nodes (37): zod, EmitStreamEvent, allDayNextDay(), resolveDay(), resolveRange(), saoPauloDate(), cronTools(), defaultAccount() (+29 more)

### Community 13 - "accounts.ts"
Cohesion: 0.15
Nodes (17): google, googleAccounts, AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary, oauthCredentials() (+9 more)

### Community 14 - "schema.ts"
Cohesion: 0.07
Nodes (37): cloudflare, drizzle-orm, birthday, birthdayEvents, bypassToken, cloudflare, cronJobSettings, crons (+29 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (35): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+27 more)

### Community 16 - "platforms.ts"
Cohesion: 0.06
Nodes (51): platforms, platformStatusChecks, platformStatusEnum, platformTypeEnum, statusPlatform, statusPlatformRoutes, checkPlatformsStatus(), FIXED_URL_PLATFORMS (+43 more)

### Community 17 - "cameras/service/settings.ts"
Cohesion: 0.11
Nodes (21): cameraDevices, camerasSchema, presetThumbnails, CameraSettingsInput, DvripError, captureThumbnail(), changePreset(), Config (+13 more)

### Community 18 - "service/index.ts"
Cohesion: 0.05
Nodes (63): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers, MANAGER_ROUTE_KEY, LAST_MANAGER (+55 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (35): ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey(), buildAlarmMessage(), getAlarmWindow() (+27 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+32 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.09
Nodes (31): streamChat(), addUsage(), CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE, readWakePreference() (+23 more)

### Community 22 - "voice.ts"
Cohesion: 0.06
Nodes (17): FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeRecognizer, FakeVoskClient, FakeWorkletNode, installVoiceFakes() (+9 more)

### Community 23 - "tuyaRoutes"
Cohesion: 0.10
Nodes (6): grantCreatorOrRollback(), tuyaRoutes, PresetService, handleSensorReport(), SensorService, revokeResourceGrants()

### Community 24 - "authz.ts"
Cohesion: 0.06
Nodes (44): jobRegistry, cronsRoutes, SCHEDULE_LABELS, meRoutes, ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER (+36 more)

### Community 25 - "tuya-db.ts"
Cohesion: 0.14
Nodes (16): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, chain, fakeDbCalls, fakeDbResults, installFakeDb() (+8 more)

### Community 26 - "recordings.ts"
Cohesion: 0.12
Nodes (22): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+14 more)

### Community 27 - "GmailService"
Cohesion: 0.19
Nodes (5): googleRoutes, cleanAccessCodeEmails(), extractPayslips(), watchSupportTickets(), GmailService

### Community 28 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.08
Nodes (35): Props, DASHBOARD_LIST, DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, GlobalDrawerProvider(), useGlobalDrawer() (+27 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "microphone.ts"
Cohesion: 0.09
Nodes (29): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, Microphone, openDevice() (+21 more)

### Community 31 - "Toast.tsx"
Cohesion: 0.10
Nodes (24): ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmState, DEFAULT_STATE, useConfirm(), typeClasses, typeIcons (+16 more)

### Community 32 - "router.ts"
Cohesion: 0.07
Nodes (48): mac-oui-lookup, CircuitBreakerState, CONFIG, errorStates, getCircuitBreakerState(), log, recordError(), recordSuccess() (+40 more)

### Community 33 - "devLocal.test.ts"
Cohesion: 0.15
Nodes (4): cleanups, FakeSocketConstructor, FakeWebSocket, FetchCall

### Community 34 - "MeContext.tsx"
Cohesion: 0.09
Nodes (26): Content(), initialsOf(), Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant (+18 more)

### Community 35 - "google-services.test.ts"
Cohesion: 0.21
Nodes (9): googleapis, chain, installDb(), real, restoreDb(), state, env, auth (+1 more)

### Community 36 - "agent.ts"
Cohesion: 0.09
Nodes (22): @openrouter/agent, AssistantSettings, AssistantAgent, buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage, loadExtraInstructions() (+14 more)

### Community 37 - "tuya-tools.test.ts"
Cohesion: 0.07
Nodes (24): Preset, row, spies, cal, spies, spies, items, spies (+16 more)

### Community 38 - "passwordCrypto.ts"
Cohesion: 0.18
Nodes (13): arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer(), uint8ArrayToHex(), fake, okClient (+5 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "assistantRoutes"
Cohesion: 0.12
Nodes (12): StoredImage, assistantRoutes, toChatRequest(), toSummary(), ChatRequest, ConversationService, titleFrom(), ImageStorage (+4 more)

### Community 41 - "openinference.ts"
Cohesion: 0.15
Nodes (34): asArray(), asNumber(), asObject(), asString(), chatMessage(), contentText(), fromStream(), invocationParameters() (+26 more)

### Community 42 - "permissions/index.tsx"
Cohesion: 0.11
Nodes (20): getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants, isResourceFullyGranted(), KIND_LABELS, matchesSearch() (+12 more)

### Community 43 - "helpers/auth.ts"
Cohesion: 0.12
Nodes (10): authzTestOverride, installTestAuthz(), TEST_USER, seen, envKeys, prev, settings, realService (+2 more)

### Community 44 - "TpLinkClient"
Cohesion: 0.24
Nodes (4): TpLinkClient, withSpan(), getRouterClient(), getStatus()

### Community 45 - "tplink/index.tsx"
Cohesion: 0.07
Nodes (34): getTplinkEdenClient(), Device, DeviceDrawerContent(), EditDeviceForm(), Interface, InterfaceRow(), NewInterfaceForm(), DeviceGrid() (+26 more)

### Community 46 - "motiva.ts"
Cohesion: 0.23
Nodes (10): motivaTrilhosRoutes, APIM_HOST, COMMUTE_LEGS, CommuteLeg, LegStatus, NextTrainEntry, cache, commuteStatus() (+2 more)

### Community 47 - "status-platform/index.test.tsx"
Cohesion: 0.11
Nodes (14): malformed(), calls, Cfg, resourceOptions, routeOptions, users, calls, history() (+6 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.14
Nodes (16): calendarTools(), toView(), uniqueBy(), BRAZILIAN_HOLIDAYS_CALENDAR_ID, Calendar, CalendarService, clampResults(), EventInput (+8 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (18): dayLabel(), dayRange(), DaySummary, FrigateEvent, getJson(), HistoryTab(), hourOf(), unix() (+10 more)

### Community 50 - "openapi.ts"
Cohesion: 0.13
Nodes (19): author, email, name, url, description, displayName, license, name (+11 more)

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
Nodes (14): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HistoryModal(), isValidPlatform(), PlatformFields(), PlatformFormModal() (+6 more)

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
Cohesion: 0.23
Nodes (17): cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), frigateFetch(), frigateLiveStream() (+9 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.11
Nodes (11): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+3 more)

### Community 61 - "server-metrics/index.tsx"
Cohesion: 0.08
Nodes (34): getServerMetricsEdenClient(), DiskUsage(), usageColor(), formatTime(), MemoryChart(), Point, formatTime(), NetworkChart() (+26 more)

### Community 62 - "cameras/index.ts"
Cohesion: 0.33
Nodes (9): cameraCall(), cameraBody, cameraSettingsBody, formatBody, networkSettingsBody, presetBody, recordingFileQuery, recordingPrepareBody (+1 more)

### Community 63 - "sensors.ts"
Cohesion: 0.13
Nodes (14): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+6 more)

### Community 65 - "deviceState.ts"
Cohesion: 0.16
Nodes (21): clamp(), hexToRgb(), hsvToRgb(), rgbToHex(), rgbToHsv(), MAX_SWITCH_CHANNELS, WORK_MODES, WorkMode (+13 more)

### Community 66 - "jobs.test.ts"
Cohesion: 0.11
Nodes (16): Classification, classificationSchema, destinationFor(), PAYSLIP_SENDERS, summarySchema, SUPPORT_SENDERS, ChatCompletionResponse, chatJson() (+8 more)

### Community 67 - "cameras/service/devices.ts"
Cohesion: 0.08
Nodes (31): NetworkSettingsInput, blockedUntil, CONFIG_ITEMS, inFlight, LOGIN_BLOCK_MS, redactSecrets(), tracer, DOWNLOAD_IDLE_MS (+23 more)

### Community 68 - "frigate/index.test.ts"
Cohesion: 0.14
Nodes (7): saved, url(), env, FakeWebSocket, get(), login, sent

### Community 69 - "service/client.ts"
Cohesion: 0.18
Nodes (16): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClientOptions, tracer, aesDecrypt(), aesEncrypt(), md5Hex() (+8 more)

### Community 70 - "instrumentFrontend.ts"
Cohesion: 0.17
Nodes (15): fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), APP_VERSION, @openobserve/browser-logs (+7 more)

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.12
Nodes (25): @opentelemetry/api-logs, @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-logs, @opentelemetry/semantic-conventions, appResource, SERVICE_NAME, buildSnapshotAttributes() (+17 more)

### Community 72 - "service/conversation.ts"
Cohesion: 0.08
Nodes (23): VoiceAssistantValue, assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, AssistantAction, AssistantUsage (+15 more)

### Community 73 - "DeviceTab.test.tsx"
Cohesion: 0.18
Nodes (7): calls, frente, imported, info, ITEMS, recordings, write

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "ErrorBoundary.test.tsx"
Cohesion: 0.11
Nodes (15): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+7 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.11
Nodes (21): buildTopology(), hexOnly(), join(), shortConnection(), Topology, TopologyDevice, TopologyEdge, TopologyKind (+13 more)

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "withSpan"
Cohesion: 0.21
Nodes (11): node-ssh, headerAttributes(), instrumentGaxios(), patch(), recordBody(), serializeBody(), recordSpanError(), withSpan() (+3 more)

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "service/images.ts"
Cohesion: 0.14
Nodes (14): buildInput(), ImageGenerationService, IMAGE_ROUTE, IMAGE_URL_TTL_SECONDS, ORPHAN_GRACE_MS, S3_ATTRS, sweepOrphanImages(), toDataUrl() (+6 more)

### Community 83 - "CameraPage/index.test.tsx"
Cohesion: 0.13
Nodes (7): clip(), NOT_LINKED, state, last(), Over, ring(), setup()

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "network.ts"
Cohesion: 0.10
Nodes (22): tplinkDevices, discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE (+14 more)

### Community 87 - "tplink/index.test.ts"
Cohesion: 0.10
Nodes (18): createFakeDb(), fake, sent, fake, restartNetwork, seen, syncSettings, fake (+10 more)

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "server-metrics.test.ts"
Cohesion: 0.07
Nodes (25): first(), serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), DiscoSchema, historyQuery, MemoriaSchema, RedeSchema (+17 more)

### Community 91 - "key"
Cohesion: 0.18
Nodes (9): ws, key(), encrypt(), FakeWebSocket, installFakeWs(), frame(), make(), frame() (+1 more)

### Community 92 - "google/index.ts"
Cohesion: 0.23
Nodes (11): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+3 more)

### Community 93 - "cache.ts"
Cohesion: 0.27
Nodes (8): checkCameraInterfaces(), decodeJwtExpiry(), getCachedToken(), tracer, redisGet(), redisSet(), tracer, withReconnect()

### Community 94 - "calendarReminders.ts"
Cohesion: 0.26
Nodes (12): endOfTodayISO(), formatEventMessage(), formatSaoPaulo(), getPending(), NON_EVENTS, PendingReminder, scheduleCalendarMessages(), sendScheduledMessages() (+4 more)

### Community 95 - "handler.ts"
Cohesion: 0.09
Nodes (25): @tuya/tuya-connector-nodejs, DATA_CENTERS, getDeviceDetail(), getDevicesMacs(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands(), tuya (+17 more)

### Community 96 - "cron.ts"
Cohesion: 0.07
Nodes (23): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, sendBirthdayMessage() (+15 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, assistant:model, assistant:voices, build:web, db:studio, db:sync, dev, lint (+3 more)

### Community 99 - "ssh.test.ts"
Cohesion: 0.18
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 100 - "pulsar/index.ts"
Cohesion: 0.18
Nodes (11): TuyaRegionConfigEnum, CN, EU, IN, US, log, recordError(), recordEvent() (+3 more)

### Community 102 - "camerasRoutes"
Cohesion: 0.20
Nodes (8): camerasRoutes, CameraInput, CameraDeviceService, cameraReplied(), configPatcher(), connect(), DvripClient, applyCameraSettings()

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "tuya-recharts.tsx"
Cohesion: 0.27
Nodes (6): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts()

### Community 105 - "voice-assistant/index.tsx"
Cohesion: 0.09
Nodes (31): AssistantImage, ASSISTANT_PAGE_ID, AssistantMessage, AssistantState, Orb(), Props, STATE_CLASSES, STATE_LABELS (+23 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "metrics.ts"
Cohesion: 0.15
Nodes (13): instrumentDb(), parseStatement(), runTraced(), traceQuery(), cacheRequests, cronDuration, cronRuns, dbDuration (+5 more)

### Community 108 - "pulsar/client.ts"
Cohesion: 0.21
Nodes (15): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+7 more)

### Community 109 - "imageGeneration.ts"
Cohesion: 0.28
Nodes (6): DEFAULT_IMAGE_MODEL, GeneratedImage, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, bodies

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

### Community 114 - "train-status/service/checks.ts"
Cohesion: 0.31
Nodes (5): trainStatusRoutes, checkTrainLinesStatus(), newestFirst(), TrainStatusService, buildSegments()

### Community 115 - "PresetPanel.test.tsx"
Cohesion: 0.17
Nodes (8): calls, linked, LIST, restart, saved, send, thumb, write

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
Cohesion: 0.25
Nodes (9): RFC-2047, buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader(), findHeader(), SendInput (+1 more)

### Community 121 - "state.ts"
Cohesion: 0.15
Nodes (16): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, DeviceState, statesEqual() (+8 more)

### Community 122 - "SensorCard/index.tsx"
Cohesion: 0.53
Nodes (4): batteryLabel(), formatHumidity(), formatTemperature(), SensorCard()

### Community 123 - "useToast"
Cohesion: 0.09
Nodes (40): useToast(), getFrigateEdenClient(), getTuyaEdenClient(), ApplyPresetModal(), Props, CameraCard(), ControlsTab(), LABELS (+32 more)

### Community 124 - "instrumentGaxios.test.ts"
Cohesion: 0.29
Nodes (4): cjs, classes, originals, seen

### Community 125 - "instrumentLogger.ts"
Cohesion: 0.09
Nodes (30): DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), getLogger(), LogAttrs, logError() (+22 more)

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

### Community 130 - "server/index.ts"
Cohesion: 0.13
Nodes (16): elysia, @elysia/opentelemetry, @elysia/static, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/sdk-metrics, app, devOverrideWarning, server (+8 more)

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "EventsTab.tsx"
Cohesion: 0.24
Nodes (7): Drawer(), EventsTab(), FrigateEvent, when(), swipe(), touch(), window()

### Community 133 - "public-render.tsx"
Cohesion: 0.11
Nodes (15): ensureCloudflareBypass(), ConfirmDialog(), ConfirmProvider(), useConfirmState(), ToastContainer(), ToastProvider(), root, registerServiceWorker() (+7 more)

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "assistant/index.ts"
Cohesion: 0.14
Nodes (20): ChatRequestBody, log, VOSK_MODEL_FILE, voskAssetRoutes, AssistantConfig, ChatBody, ChatReply, ConversationDetail (+12 more)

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

### Community 142 - "instrumentFetch.ts"
Cohesion: 0.27
Nodes (7): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, calls, preconnected

### Community 143 - "cloudflare/index.test.ts"
Cohesion: 0.20
Nodes (8): checkIfIsValid, cloudflareRoutes, createToken, FakeRules, inativateToken, Jar, realService, restoreAuthz

### Community 156 - "TrainLineStatus"
Cohesion: 0.83
Nodes (3): TrainLineStatus, StatusCheck, StatusSegment

## Knowledge Gaps
- **1084 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1079 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1395 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `nearby-bus/index.tsx`, `EventsTab.tsx`, `public-render.tsx`, `@testing-library/react`, `tuya/component/DeviceDrawerContent/index.tsx`, `fail`, `provider.test.tsx`, `package.json`, `VoiceAssistantContext/index.tsx`, `useStickToBottom.test.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `Toast.tsx`, `MeContext.tsx`, `permissions/index.tsx`, `tplink/index.tsx`, `status-platform/index.test.tsx`, `HistoryTab.tsx`, `train-status/index.tsx`, `status-platform/index.tsx`, `LiveVideo.test.tsx`, `train-status/index.test.tsx`, `voice-assistant/index.test.tsx`, `server-metrics/index.tsx`, `instrumentFrontend.ts`, `DeviceTab.test.tsx`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `nearby-bus/index.test.tsx`, `TypedText.tsx`, `CameraPage/index.test.tsx`, `tplink/index.test.tsx`, `tuya-recharts.tsx`, `voice-assistant/index.tsx`, `PresetPanel.test.tsx`, `SensorCard/index.tsx`, `useToast`?**
  _High betweenness centrality (0.210) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `cameras/service/devices.ts`, `service/conversation.ts`, `accounts.ts`, `package.json`, `platforms.ts`, `cameras/service/settings.ts`, `service/index.ts`, `train-status/service/checks.ts`, `network.ts`, `authz.ts`, `state.ts`, `instrumentLogger.ts`, `sensors.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `nearby-bus/index.tsx`, `server/index.ts`, `tools/birthday.ts`, `assistant/index.ts`, `package.json`, `platforms.ts`, `service/index.ts`, `authz.ts`, `GlobalDrawerContext/index.tsx`, `google-services.test.ts`, `agent.ts`, `tuya-tools.test.ts`, `tuya/index.ts`, `safeEnvGet`, `tplink/index.ts`, `cameras/index.ts`, `jobs.test.ts`, `service/images.ts`, `server-metrics.test.ts`, `google/index.ts`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1084 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `nearby-bus/index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05405405405405406 - nodes in this community are weakly interconnected._
- **Should `audio.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10160427807486631 - nodes in this community are weakly interconnected._