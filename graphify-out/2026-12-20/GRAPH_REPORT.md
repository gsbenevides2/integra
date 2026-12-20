# Graph Report - integra  (2026-12-20)

## Corpus Check
- 555 files · ~272,988 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3588 nodes · 8786 edges · 162 communities (144 shown, 18 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 202 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `af9fb92a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- eta.test.ts
- train-status/model.ts
- birthday.test.ts
- permissions/index.tsx
- sourceMaps.ts
- CameraPage/index.test.tsx
- tuya/component/DeviceDrawerContent/index.tsx
- fail
- tuya/client.ts
- deviceState.ts
- react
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
- SensorService
- authz.ts
- tuya-db.ts
- recordings.ts
- GmailService
- birthday/index.tsx
- StatusHistory/index.tsx
- assistant/index.ts
- Toast.tsx
- router.ts
- TuyaMessageSubscribeWebsocket
- voice-assistant/index.test.tsx
- jobs.test.ts
- agent.ts
- helpers.ts
- network.test.ts
- sw.test.ts
- withSpan
- openinference.ts
- audio.ts
- helpers/auth.ts
- TpLinkClient
- useToast
- motiva.ts
- voice-assistant/index.tsx
- service/calendar.ts
- HistoryTab.tsx
- openapi.ts
- devDependencies
- key
- cloudflarerules.ts
- PlatformFormModal/index.tsx
- LiveVideo.test.tsx
- train-status/index.test.tsx
- tuya/index.ts
- eta.ts
- safeEnvGet
- tplink/index.ts
- server-metrics/index.tsx
- nearby-bus/index.tsx
- sensors.ts
- pulsar/client.ts
- syncSettings
- conversation.test.ts
- dvrip.ts
- tuya-tools.test.ts
- @testing-library/react
- instrumentFrontend.ts
- server/index.ts
- cameras/service/devices.ts
- CameraDeviceService
- compilerOptions
- ErrorBoundary.test.tsx
- Topology/index.tsx
- tuyaRoutes
- nearby-bus/index.test.tsx
- Backend
- cron.ts
- TypedText.tsx
- status-platform/index.test.tsx
- tplink/service/devices.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- network.ts
- cron.test.ts
- Routes
- What You Must Do When Invoked
- ServerMetricsService
- pulsar/index.ts
- service/gmail.ts
- transcriber.ts
- TuyaEventBus
- tuya/service/devices.ts
- calendarReminders.ts
- Ciclo de uma rodada
- scripts
- train-status/index.tsx
- stacking.test.ts
- NowTab.tsx
- Triggers
- SensorHistoryChart.tsx
- service/client.ts
- Flow
- routerTelemetry.ts
- GlobalDrawerContext/index.tsx
- recordSpanError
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
- train-status.test.ts
- tuya/events.ts
- google/index.ts
- PresetPanel.test.tsx
- agent.test.ts
- instrumentLogger.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- gotify.ts
- Integra
- microphone.ts
- registerServiceWorker.test.ts
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- platforms.ts
- wakeWord.ts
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
- instrumentDb.ts
- speaker.ts
- chatStream.test.ts
- speechStream.ts
- FailureHistory.tsx
- TpLinkSettingsService
- TrainLineStatus

## God Nodes (most connected - your core abstractions)
1. `react` - 162 edges
2. `useToast()` - 94 edges
3. `@testing-library/react` - 67 edges
4. `withSpan()` - 45 edges
5. `safeEnvGet()` - 40 edges
6. `fail()` - 38 edges
7. `tuyaRoutes` - 34 edges
8. `zod` - 33 edges
9. `Button()` - 32 edges
10. `useConfirm()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `Probe()` --calls--> `useGlobalDrawer()`  [EXTRACTED]
  test/public/components/GlobalDrawerContext/index.test.tsx → public/components/GlobalDrawerContext/index.tsx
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

## Communities (162 total, 18 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.07
Nodes (49): getCamerasEdenClient(), CameraDescription, DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp() (+41 more)

### Community 1 - "eta.test.ts"
Cohesion: 0.18
Nodes (15): PortalVehicle, alongRoute(), decodePolyline(), findNearbyStops(), haversine(), rad(), SAT, SUN (+7 more)

### Community 2 - "train-status/model.ts"
Cohesion: 0.14
Nodes (27): MONITORED_LINE_CODES, ProcessedTrainLine, TRAIN_LINES, TrainCompany, TrainLineData, CCRResponse, fetchCCRLines(), processCCRLines() (+19 more)

### Community 3 - "birthday.test.ts"
Cohesion: 0.16
Nodes (11): birthday, birthdayEvents, birthdayRoutes, NOT_FOUND, sendBirthdayMessage(), EventBody, BirthdayService, buildBirthdayMessage() (+3 more)

### Community 4 - "permissions/index.tsx"
Cohesion: 0.07
Nodes (35): Content(), useGlobalDrawer(), initialsOf(), MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant (+27 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.15
Nodes (21): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+13 more)

### Community 6 - "CameraPage/index.test.tsx"
Cohesion: 0.05
Nodes (46): clip(), batteryLabel(), formatHumidity(), formatTemperature(), SensorCard(), Call, fail(), Handler (+38 more)

### Community 7 - "tuya/component/DeviceDrawerContent/index.tsx"
Cohesion: 0.09
Nodes (49): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), Props, Switch() (+41 more)

### Community 8 - "fail"
Cohesion: 0.07
Nodes (35): ApiCall, fail(), Handler, Reply, useApi(), Providers(), renderWithProviders(), calls (+27 more)

### Community 9 - "tuya/client.ts"
Cohesion: 0.11
Nodes (23): Bar(), Content(), frigateDashboard, gb(), uptime(), Stats, useFrigateStats(), getFrigateEdenClient() (+15 more)

### Community 10 - "deviceState.ts"
Cohesion: 0.17
Nodes (20): clamp(), hexToRgb(), hsvToRgb(), rgbToHex(), rgbToHsv(), percentToRaw(), WorkMode, CloudCodes (+12 more)

### Community 11 - "react"
Cohesion: 0.09
Nodes (43): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+35 more)

### Community 12 - "guard.ts"
Cohesion: 0.14
Nodes (35): zod, BirthdayRow, birthdayTools(), MONTHS, toView(), cronTools(), defaultAccount(), gmailTools() (+27 more)

### Community 13 - "accounts.ts"
Cohesion: 0.14
Nodes (17): google, googleAccounts, AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary, oauthCredentials() (+9 more)

### Community 14 - "schema.ts"
Cohesion: 0.10
Nodes (24): drizzle-orm, cronJobSettings, crons, db, tplink, tplinkDevices, tplinkDeviceType, tplinkInterfaces (+16 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (36): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+28 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "cameras/service/settings.ts"
Cohesion: 0.13
Nodes (24): camerasRoutes, cameraReplied(), configPatcher(), connect(), DvripClient, DvripError, applyCameraSettings(), captureThumbnail() (+16 more)

### Community 18 - "service/index.ts"
Cohesion: 0.05
Nodes (64): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers, MANAGER_ROUTE_KEY, LAST_MANAGER (+56 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (34): checkTrainLinesAlarm(), ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey(), buildAlarmMessage() (+26 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+32 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.14
Nodes (19): streamChat(), AssistantImage, addUsage(), AssistantMessage, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS (+11 more)

### Community 22 - "voice.ts"
Cohesion: 0.06
Nodes (17): FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeRecognizer, FakeVoskClient, FakeWorkletNode, installVoiceFakes() (+9 more)

### Community 24 - "authz.ts"
Cohesion: 0.07
Nodes (39): meRoutes, ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER, AUTH_USERNAME_HEADER, authz (+31 more)

### Community 25 - "tuya-db.ts"
Cohesion: 0.14
Nodes (16): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, chain, fakeDbCalls, fakeDbResults, installFakeDb() (+8 more)

### Community 26 - "recordings.ts"
Cohesion: 0.11
Nodes (23): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+15 more)

### Community 27 - "GmailService"
Cohesion: 0.18
Nodes (7): googleRoutes, cleanAccessCodeEmails(), extractPayslips(), watchSupportTickets(), findHeader(), GmailService, summarize()

### Community 28 - "birthday/index.tsx"
Cohesion: 0.16
Nodes (15): DashboardData, getBirthdayEdenClient(), EventFormModal(), EventFormValues, Props, birthdayDashboard, EventRow, MONTHS (+7 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "assistant/index.ts"
Cohesion: 0.13
Nodes (22): ChatRequestBody, log, VOSK_MODEL_FILE, voskAssetRoutes, AssistantAction, AssistantConfig, ChatBody, ChatReply (+14 more)

### Community 31 - "Toast.tsx"
Cohesion: 0.08
Nodes (31): ensureCloudflareBypass(), ConfirmDialog(), ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmProvider(), ConfirmState, DEFAULT_STATE (+23 more)

### Community 32 - "router.ts"
Cohesion: 0.09
Nodes (39): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached() (+31 more)

### Community 34 - "voice-assistant/index.test.tsx"
Cohesion: 0.04
Nodes (52): Me, sse(), ME_FIXTURE, renderWithMe(), controlledStream(), replyEvents(), replyStreamBody(), ALLOWED (+44 more)

### Community 35 - "jobs.test.ts"
Cohesion: 0.11
Nodes (16): Classification, classificationSchema, destinationFor(), PAYSLIP_SENDERS, summarySchema, SUPPORT_SENDERS, ChatCompletionResponse, chatJson() (+8 more)

### Community 36 - "agent.ts"
Cohesion: 0.06
Nodes (32): @openrouter/agent, StoredImage, assistantRoutes, toSummary(), AssistantSettings, AssistantUsage, AssistantAgent, buildInput() (+24 more)

### Community 37 - "helpers.ts"
Cohesion: 0.10
Nodes (18): row, spies, cal, spies, spies, items, spies, makeContext() (+10 more)

### Community 38 - "network.test.ts"
Cohesion: 0.09
Nodes (21): createFakeDb(), fake, sent, CABO, fake, found, registry, sent (+13 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "withSpan"
Cohesion: 0.13
Nodes (11): withSpan(), toChatRequest(), IMAGE_ROUTE, IMAGE_URL_TTL_SECONDS, ImageStorage, ORPHAN_GRACE_MS, prefixOf(), S3_ATTRS (+3 more)

### Community 41 - "openinference.ts"
Cohesion: 0.11
Nodes (41): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, asArray(), asNumber(), asObject() (+33 more)

### Community 42 - "audio.ts"
Cohesion: 0.10
Nodes (24): acquireElevenLabsSlot(), AudioService, DEFAULT_ELEVENLABS_MODEL, DEFAULT_TTS_MODEL, DEFAULT_VOICE, ELEVENLABS_API_URL, ELEVENLABS_OUTPUT_FORMAT, ELEVENLABS_RETRY_DELAYS_MS (+16 more)

### Community 43 - "helpers/auth.ts"
Cohesion: 0.08
Nodes (18): authzTestOverride, installTestAuthz(), TEST_USER, checkIfIsValid, cloudflareRoutes, createToken, FakeRules, inativateToken (+10 more)

### Community 44 - "TpLinkClient"
Cohesion: 0.24
Nodes (4): TpLinkClient, withSpan(), getRouterClient(), getStatus()

### Community 45 - "useToast"
Cohesion: 0.08
Nodes (35): Drawer(), Props, IconButton(), useToast(), getTplinkEdenClient(), Device, DeviceDrawerContent(), EditDeviceForm() (+27 more)

### Community 46 - "motiva.ts"
Cohesion: 0.15
Nodes (19): COMMUTE_STATIONS, motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse, COMMUTE_LEGS, CommuteLeg, MotivaLine (+11 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.07
Nodes (35): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+27 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.13
Nodes (21): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy(), BRAZILIAN_HOLIDAYS_CALENDAR_ID (+13 more)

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

### Community 53 - "cloudflarerules.ts"
Cohesion: 0.32
Nodes (5): cloudflare, bypassToken, cloudflare, cloudflareRoutes, CloudflareRules

### Community 54 - "PlatformFormModal/index.tsx"
Cohesion: 0.21
Nodes (17): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HistoryModal(), isValidPlatform(), PlatformFields(), PlatformFormModal() (+9 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "train-status/index.test.tsx"
Cohesion: 0.16
Nodes (11): fakeRecharts(), history, realRecharts, speedtest, calls, history(), historyFn(), iso() (+3 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.12
Nodes (22): DEVICE_AS_SENSOR, grantCreatorOrRollback(), SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery (+14 more)

### Community 58 - "eta.ts"
Cohesion: 0.13
Nodes (27): nearbyBusRoutes, Arrival, DayType, DEFAULT_SPEED_KMH, MAX_ARRIVALS, NEARBY_BUS_LINES, PortalLine, PortalRoute (+19 more)

### Community 59 - "safeEnvGet"
Cohesion: 0.06
Nodes (41): node-ssh, cacheRequests, cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig() (+33 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.10
Nodes (13): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+5 more)

### Community 61 - "server-metrics/index.tsx"
Cohesion: 0.13
Nodes (16): getServerMetricsEdenClient(), formatTime(), MemoryChart(), Point, formatTime(), NetworkChart(), Point, formatTime() (+8 more)

### Community 62 - "nearby-bus/index.tsx"
Cohesion: 0.13
Nodes (28): DAY_OPTIONS, LineCard(), etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), lineColor(), placeName() (+20 more)

### Community 63 - "sensors.ts"
Cohesion: 0.14
Nodes (13): tuya, tuyaDeviceKind, tuyaDevices, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors, KIND_BY_CATEGORY (+5 more)

### Community 64 - "pulsar/client.ts"
Cohesion: 0.16
Nodes (20): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+12 more)

### Community 65 - "syncSettings"
Cohesion: 0.15
Nodes (14): cronDuration, cronRuns, httpClientDuration, meter, pulsarEvents, CircuitBreakerState, CONFIG, errorStates (+6 more)

### Community 66 - "conversation.test.ts"
Cohesion: 0.28
Nodes (3): makeFakeDb(), fake, fake

### Community 67 - "dvrip.ts"
Cohesion: 0.11
Nodes (23): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_OK (+15 more)

### Community 68 - "tuya-tools.test.ts"
Cohesion: 0.18
Nodes (9): Preset, base, hidden, lamp, offline, ON, plug, preset (+1 more)

### Community 69 - "@testing-library/react"
Cohesion: 0.08
Nodes (19): @testing-library/react, pick(), calls, linesReply, nextReply(), d(), devices, order() (+11 more)

### Community 70 - "instrumentFrontend.ts"
Cohesion: 0.18
Nodes (15): fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), APP_VERSION, @openobserve/browser-logs (+7 more)

### Community 71 - "server/index.ts"
Cohesion: 0.09
Nodes (25): elysia, @elysia/opentelemetry, @elysia/static, @opentelemetry/api-logs, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions (+17 more)

### Community 72 - "cameras/service/devices.ts"
Cohesion: 0.10
Nodes (23): cameraDevices, camerasSchema, presetThumbnails, cameraCall(), cameraBody, cameraSettingsBody, CameraSettingsInput, formatBody (+15 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "ErrorBoundary.test.tsx"
Cohesion: 0.11
Nodes (15): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+7 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.10
Nodes (22): buildTopology(), hexOnly(), join(), shortConnection(), Topology, TopologyDevice, TopologyEdge, TopologyKind (+14 more)

### Community 77 - "tuyaRoutes"
Cohesion: 0.16
Nodes (5): tuyaRoutes, DeviceCommand, getDevicesMacs(), DeviceService, PresetService

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "cron.ts"
Cohesion: 0.12
Nodes (14): CronJobEntry, isEnabled(), jobDefinitions, jobRegistry, log, registerCrons(), tracedCronJob(), tracer (+6 more)

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "status-platform/index.test.tsx"
Cohesion: 0.10
Nodes (17): malformed(), swipe(), touch(), calls, Cfg, resourceOptions, routeOptions, users (+9 more)

### Community 83 - "tplink/service/devices.ts"
Cohesion: 0.15
Nodes (16): DeviceInput, DeviceInterfaceInput, DeviceType, arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer() (+8 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "network.ts"
Cohesion: 0.21
Nodes (13): discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer (+5 more)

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

### Community 92 - "service/gmail.ts"
Cohesion: 0.13
Nodes (17): RFC-2047, googleapis, buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader(), SendInput (+9 more)

### Community 93 - "transcriber.ts"
Cohesion: 0.22
Nodes (11): Microphone, Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript() (+3 more)

### Community 95 - "tuya/service/devices.ts"
Cohesion: 0.09
Nodes (26): DATA_CENTERS, getDeviceDetail(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice, TuyaCommand (+18 more)

### Community 96 - "calendarReminders.ts"
Cohesion: 0.31
Nodes (10): endOfTodayISO(), formatEventMessage(), formatSaoPaulo(), getPending(), NON_EVENTS, PendingReminder, scheduleCalendarMessages(), sendScheduledMessages() (+2 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, assistant:model, assistant:voices, build:web, db:studio, db:sync, dev, lint (+3 more)

### Community 99 - "train-status/index.tsx"
Cohesion: 0.17
Nodes (15): getTrainStatusEdenClient(), Card(), Props, STATUS_DOT, STATUS_LABEL, CardSkeleton(), HEALTHY_STATUSES, HistoryModal() (+7 more)

### Community 102 - "NowTab.tsx"
Cohesion: 0.11
Nodes (25): getMotivaTrilhosEdenClient(), LegCard(), LINE_COLORS, MotivaTrilhosDashboard(), StationLookup(), BusLines(), getNearbyBusEdenClient(), NearbyBusDashboard() (+17 more)

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "SensorHistoryChart.tsx"
Cohesion: 0.25
Nodes (15): formatTime(), isConnected(), Point, RouterStatusChart(), bucketCount(), downsample(), evenTicks(), formatTime() (+7 more)

### Community 105 - "service/client.ts"
Cohesion: 0.18
Nodes (16): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClientOptions, tracer, aesDecrypt(), aesEncrypt(), md5Hex() (+8 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "routerTelemetry.ts"
Cohesion: 0.21
Nodes (13): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, buildSnapshotAttributes(), countDevicesByInterface(), getRouterTelemetryPipeline(), reportRouterSnapshot(), ROUTER_OTLP_ENDPOINT_ENV, ROUTER_OTLP_HEADERS_ENV (+5 more)

### Community 108 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.16
Nodes (12): DASHBOARD_LIST, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, GlobalDrawerProvider(), Probe(), base(), calls (+4 more)

### Community 109 - "recordSpanError"
Cohesion: 0.21
Nodes (10): headerAttributes(), instrumentGaxios(), patch(), recordBody(), serializeBody(), recordSpanError(), cjs, classes (+2 more)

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
Cohesion: 0.10
Nodes (25): DiskUsage(), usageColor(), DiskSnapshot, serverMetrics, serverMetricsSnapshots, serverMetricsSpeedtestSnapshots, DiscoSchema, historyQuery (+17 more)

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

### Community 120 - "train-status.test.ts"
Cohesion: 0.12
Nodes (12): trainStatusRoutes, checkTrainLinesStatus(), FailureSummary, newestFirst(), TrainStatusService, buildSegments(), ccrBody, cptmBody (+4 more)

### Community 121 - "tuya/events.ts"
Cohesion: 0.19
Nodes (11): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, DeviceState, Device (+3 more)

### Community 122 - "google/index.ts"
Cohesion: 0.29
Nodes (10): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+2 more)

### Community 123 - "PresetPanel.test.tsx"
Cohesion: 0.15
Nodes (9): calls, linked, LIST, render(), restart, saved, send, thumb (+1 more)

### Community 124 - "agent.test.ts"
Cohesion: 0.09
Nodes (14): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, FakeOpenRouter, Message (+6 more)

### Community 125 - "instrumentLogger.ts"
Cohesion: 0.08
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

### Community 130 - "gotify.ts"
Cohesion: 0.29
Nodes (7): authentikRoutes, loginFailedBody, generateMessage(), notifyGotify(), sendGotifyMessage(), gotify, sent

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "microphone.ts"
Cohesion: 0.24
Nodes (10): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, openDevice(), openMicrophone() (+2 more)

### Community 133 - "registerServiceWorker.test.ts"
Cohesion: 0.40
Nodes (3): registerServiceWorker(), nav, original

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.17
Nodes (13): assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, Conversation, LIST_LIMIT, MAX_HISTORY_MESSAGES (+5 more)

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

### Community 143 - "wakeWord.ts"
Cohesion: 0.22
Nodes (10): isWakePhrase(), loadModel(), MODEL_URL, startWakeWord(), WAKE_COOLDOWN_MS, WAKE_PHRASES, WakeWordEngine, WASM_URL (+2 more)

### Community 145 - "DatePicker.tsx"
Cohesion: 0.39
Nodes (8): DatePicker(), iso(), MONTHS, pad(), parse(), Props, show(), WEEKDAYS

### Community 155 - "instrumentDb.ts"
Cohesion: 0.29
Nodes (7): instrumentDb(), parseStatement(), runTraced(), traceQuery(), dbDuration, makeClient(), makeQuery()

### Community 156 - "speaker.ts"
Cohesion: 0.42
Nodes (8): createSpeech(), loadSpeech(), outputContext(), playChime(), playWaiting(), speak(), Speaking, Speech

### Community 158 - "speechStream.ts"
Cohesion: 0.43
Nodes (4): createSentencer(), ACTION_CLAIM, WRITE_TOOLS, run()

### Community 159 - "FailureHistory.tsx"
Cohesion: 0.38
Nodes (6): cellStyle(), FailureHistory(), Heatmap(), HeatmapProps, percent(), PERIODS

### Community 161 - "TrainLineStatus"
Cohesion: 0.83
Nodes (3): TrainLineStatus, StatusCheck, StatusSegment

## Knowledge Gaps
- **1111 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1106 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1417 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `permissions/index.tsx`, `CameraPage/index.test.tsx`, `tuya/component/DeviceDrawerContent/index.tsx`, `fail`, `tuya/client.ts`, `package.json`, `DatePicker.tsx`, `VoiceAssistantContext/index.tsx`, `birthday/index.tsx`, `StatusHistory/index.tsx`, `Toast.tsx`, `FailureHistory.tsx`, `voice-assistant/index.test.tsx`, `useToast`, `motiva.ts`, `voice-assistant/index.tsx`, `HistoryTab.tsx`, `PlatformFormModal/index.tsx`, `LiveVideo.test.tsx`, `train-status/index.test.tsx`, `server-metrics/index.tsx`, `nearby-bus/index.tsx`, `@testing-library/react`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `nearby-bus/index.test.tsx`, `TypedText.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `train-status/index.tsx`, `NowTab.tsx`, `SensorHistoryChart.tsx`, `GlobalDrawerContext/index.tsx`, `service/collect.ts`, `NearbyBusMap.test.tsx`, `PresetPanel.test.tsx`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `gotify.ts`, `birthday.test.ts`, `package.json`, `service/index.ts`, `assistant/index.ts`, `jobs.test.ts`, `agent.ts`, `helpers.ts`, `motiva.ts`, `service/calendar.ts`, `cloudflarerules.ts`, `PlatformFormModal/index.tsx`, `tuya/index.ts`, `eta.ts`, `safeEnvGet`, `tplink/index.ts`, `cameras/service/devices.ts`, `cron.ts`, `service/gmail.ts`, `service/collect.ts`, `train-status.test.ts`, `google/index.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `birthday.test.ts`, `service/conversation.ts`, `cameras/service/devices.ts`, `routerTelemetry.ts`, `accounts.ts`, `platforms.ts`, `package.json`, `cameras/service/settings.ts`, `service/index.ts`, `service/collect.ts`, `tplink/service/devices.ts`, `cloudflarerules.ts`, `network.ts`, `sensors.ts`, `authz.ts`, `instrumentLogger.ts`, `tuya/service/devices.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1111 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06721215663354763 - nodes in this community are weakly interconnected._
- **Should `train-status/model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13813813813813813 - nodes in this community are weakly interconnected._
- **Should `permissions/index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07419712070874862 - nodes in this community are weakly interconnected._