# Graph Report - integra  (2026-12-21)

## Corpus Check
- 563 files · ~282,945 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3666 nodes · 8949 edges · 162 communities (144 shown, 18 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 208 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a4c6a587`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- fixtures.ts
- train-status/model.ts
- MeContext.tsx
- permissions/index.tsx
- sourceMaps.ts
- @testing-library/react
- tuya/component/DeviceDrawerContent/index.tsx
- dash-api.ts
- deviceState.ts
- NowTab.tsx
- tuya/index.tsx
- guard.ts
- accounts.ts
- schema.ts
- package.json
- status-platform/service/fetchers/index.ts
- cameras/service/settings.ts
- tuyaRoutes
- service/alarm.ts
- dependencies
- VoiceAssistantContext/index.tsx
- voice.ts
- handler.ts
- authz.ts
- tuya-db.ts
- recordings.ts
- service/gmail.ts
- GlobalDrawerContext/index.tsx
- StatusHistory/index.tsx
- provider.test.tsx
- public-render.tsx
- router.ts
- TuyaMessageSubscribeWebsocket
- voice-assistant/index.test.tsx
- safeEnvGet
- assistant/index.ts
- helpers.ts
- network.ts
- sw.test.ts
- service/images.ts
- openinference.ts
- gotify.ts
- assistant/index.test.ts
- service/client.ts
- sensors.ts
- motiva.ts
- voice-assistant/index.tsx
- service/calendar.ts
- HistoryTab.tsx
- elysia
- devDependencies
- service/index.ts
- emtu.ts
- pulsar/client.test.ts
- LiveVideo.test.tsx
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- nearby-bus/model.ts
- alarms.ts
- tplink/index.ts
- server-metrics.test.ts
- NearbyBusMap.tsx
- PlatformFormModal/index.tsx
- pulsar/client.ts
- syncSettings
- ServerMetricsService
- withSpan
- server/index.ts
- DeviceTab.test.tsx
- instrumentFrontend.ts
- routerTelemetry.ts
- status-platform.test.ts
- tuya-tools.test.ts
- compilerOptions
- ErrorBoundary.test.tsx
- Topology/index.tsx
- NetworkMap.tsx
- nearby-bus/index.test.tsx
- Backend
- pulsar/index.ts
- MessageMarkdown.tsx
- conversation.test.ts
- tplink/index.test.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- status-platform/index.test.tsx
- cron.test.ts
- Routes
- What You Must Do When Invoked
- tools/calendar.ts
- cloudflareSpeedtest.ts
- google/index.test.ts
- transcriber.ts
- train-status/index.test.tsx
- tuya/service/devices.ts
- cron.ts
- Ciclo de uma rodada
- scripts
- transport/index.tsx
- stacking.test.ts
- FailureHistory.tsx
- Triggers
- SensorHistoryChart.tsx
- TuyaEventBus
- Flow
- ssh.test.ts
- StatusPlatformService
- HistoryService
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
- state.ts
- google/index.ts
- permissions/service.test.ts
- device
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- authentik/index.ts
- Integra
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- BirthdayService
- microphone.ts
- watch.sh
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts
- tplink/service/devices.ts
- useToast
- DatePicker.tsx
- agent.ts
- BusLines.tsx
- crons/index.ts
- BusLines.test.tsx
- NowTab.test.tsx
- react
- drizzle-kit

## God Nodes (most connected - your core abstractions)
1. `react` - 167 edges
2. `useToast()` - 92 edges
3. `@testing-library/react` - 69 edges
4. `withSpan()` - 45 edges
5. `safeEnvGet()` - 40 edges
6. `fail()` - 37 edges
7. `tuyaRoutes` - 34 edges
8. `zod` - 33 edges
9. `Button()` - 33 edges
10. `useConfirm()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `make()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/client.test.ts → server/modules/cameras/service/recordings.ts
- `Probe()` --calls--> `useMe()`  [EXTRACTED]
  test/public/components/me.test.tsx → public/components/MeContext.tsx
- `frame()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/client.test.ts → server/modules/cameras/service/recordings.ts
- `frame()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/index.test.ts → server/modules/cameras/service/recordings.ts
- `Ask()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx

## Import Cycles
- None detected.

## Communities (162 total, 18 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.06
Nodes (53): getCamerasEdenClient(), CameraDescription, DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp() (+45 more)

### Community 1 - "fixtures.ts"
Cohesion: 0.31
Nodes (7): PortalVehicle, encodePolyline(), encodeValue(), makeLine(), southbound, stop(), vehicle()

### Community 2 - "train-status/model.ts"
Cohesion: 0.14
Nodes (26): ProcessedTrainLine, TRAIN_LINES, TrainCompany, TrainLineData, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine (+18 more)

### Community 3 - "MeContext.tsx"
Cohesion: 0.10
Nodes (23): Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, isAccessDenied(), PERMISSION_DENIED_MESSAGE (+15 more)

### Community 4 - "permissions/index.tsx"
Cohesion: 0.10
Nodes (23): Content(), initialsOf(), useMe(), getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants (+15 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.16
Nodes (20): main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log, multipartBody() (+12 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.09
Nodes (32): @testing-library/react, Call, fail(), Handler, mockTuyaFetch(), btn(), field(), preset() (+24 more)

### Community 7 - "tuya/component/DeviceDrawerContent/index.tsx"
Cohesion: 0.09
Nodes (46): Props, RingPicker(), Props, Slider(), Props, Switch(), DeviceCard(), Props (+38 more)

### Community 8 - "dash-api.ts"
Cohesion: 0.05
Nodes (45): ApiCall, fail(), Handler, Reply, useApi(), renderWithProviders(), calls, rows (+37 more)

### Community 9 - "deviceState.ts"
Cohesion: 0.17
Nodes (19): clamp(), hsvToRgb(), rgbToHex(), rgbToHsv(), WorkMode, CloudCodes, CloudDeviceCommand, CloudHsv (+11 more)

### Community 10 - "NowTab.tsx"
Cohesion: 0.13
Nodes (27): getMotivaTrilhosEdenClient(), LegCard(), LINE_COLORS, getNearbyBusEdenClient(), etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch() (+19 more)

### Community 11 - "tuya/index.tsx"
Cohesion: 0.09
Nodes (39): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+31 more)

### Community 12 - "guard.ts"
Cohesion: 0.12
Nodes (38): zod, EmitStreamEvent, BirthdayRow, MONTHS, cronTools(), defaultAccount(), gmailTools(), requireScope() (+30 more)

### Community 13 - "accounts.ts"
Cohesion: 0.14
Nodes (18): google, googleAccounts, googleRoutes, AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary (+10 more)

### Community 14 - "schema.ts"
Cohesion: 0.07
Nodes (32): cloudflare, drizzle-orm, birthday, birthdayEvents, bypassToken, cloudflare, cronJobSettings, crons (+24 more)

### Community 15 - "package.json"
Cohesion: 0.07
Nodes (34): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+26 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "cameras/service/settings.ts"
Cohesion: 0.08
Nodes (36): cameraDevices, camerasSchema, presetThumbnails, cameraCall(), camerasRoutes, cameraBody, CameraInput, cameraSettingsBody (+28 more)

### Community 18 - "tuyaRoutes"
Cohesion: 0.15
Nodes (5): tuyaRoutes, DeviceCommand, getDevicesMacs(), DeviceService, PresetService

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (36): checkTrainLinesAlarm(), MONITORED_LINE_CODES, ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey() (+28 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+32 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.11
Nodes (29): AssistantImage, addUsage(), AssistantMessage, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE (+21 more)

### Community 22 - "voice.ts"
Cohesion: 0.08
Nodes (16): FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeVoskClient, FakeWorkletNode, installVoiceFakes(), Listener (+8 more)

### Community 23 - "handler.ts"
Cohesion: 0.10
Nodes (9): TuyaStatusEntry, fullStatusByDevice, handleDeviceReport(), handleOnlineChange(), handlePulsarMessage(), handleSensorReport(), tracer, TuyaDeviceEvent (+1 more)

### Community 24 - "authz.ts"
Cohesion: 0.07
Nodes (40): cloudflareRoutes, CloudflareRules, meRoutes, ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER (+32 more)

### Community 25 - "tuya-db.ts"
Cohesion: 0.17
Nodes (14): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, chain, fakeDbCalls, fakeDbResults, installFakeDb() (+6 more)

### Community 26 - "recordings.ts"
Cohesion: 0.11
Nodes (24): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, key(), prepareRecording(), prune() (+16 more)

### Community 27 - "service/gmail.ts"
Cohesion: 0.14
Nodes (12): RFC-2047, cleanAccessCodeEmails(), extractPayslips(), buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader() (+4 more)

### Community 28 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.06
Nodes (45): DASHBOARD_LIST, DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, GlobalDrawerProvider(), useGlobalDrawer(), getBirthdayEdenClient() (+37 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 31 - "public-render.tsx"
Cohesion: 0.14
Nodes (8): ensureCloudflareBypass(), ConfirmDialog(), ConfirmProvider(), ToastContainer(), ToastProvider(), root, NOT_LINKED, state

### Community 32 - "router.ts"
Cohesion: 0.09
Nodes (38): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached() (+30 more)

### Community 34 - "voice-assistant/index.test.tsx"
Cohesion: 0.09
Nodes (19): controlledStream(), holdChat(), ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER (+11 more)

### Community 35 - "safeEnvGet"
Cohesion: 0.05
Nodes (51): acquireElevenLabsSlot(), AudioService, DEFAULT_ELEVENLABS_MODEL, DEFAULT_TTS_MODEL, DEFAULT_VOICE, ELEVENLABS_API_URL, ELEVENLABS_OUTPUT_FORMAT, ELEVENLABS_RETRY_DELAYS_MS (+43 more)

### Community 36 - "assistant/index.ts"
Cohesion: 0.11
Nodes (23): ChatRequestBody, streamChat(), log, VOSK_MODEL_FILE, voskAssetRoutes, AssistantConfig, ChatBody, ChatReply (+15 more)

### Community 37 - "helpers.ts"
Cohesion: 0.07
Nodes (21): DEFAULT_IMAGE_MODEL, GeneratedImage, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, FakeRecognizer, trash(), row (+13 more)

### Community 38 - "network.ts"
Cohesion: 0.14
Nodes (22): tplinkDevices, tplinkInterfaces, discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply() (+14 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "service/images.ts"
Cohesion: 0.08
Nodes (20): StoredImage, assistantRoutes, toChatRequest(), toSummary(), ChatRequest, ConversationService, titleFrom(), ImageGenerationService (+12 more)

### Community 41 - "openinference.ts"
Cohesion: 0.06
Nodes (59): instrumentDb(), parseStatement(), runTraced(), traceQuery(), headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody() (+51 more)

### Community 42 - "gotify.ts"
Cohesion: 0.08
Nodes (26): node-ssh, sendBirthdayMessage(), buildBirthdayMessage(), Classification, classificationSchema, destinationFor(), PAYSLIP_SENDERS, summarySchema (+18 more)

### Community 43 - "assistant/index.test.ts"
Cohesion: 0.08
Nodes (21): authzTestOverride, installTestAuthz(), TEST_USER, call(), send(), spies, checkIfIsValid, cloudflareRoutes (+13 more)

### Community 44 - "service/client.ts"
Cohesion: 0.09
Nodes (23): registerServiceWorker(), COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClient, TpLinkClientOptions, tracer, withSpan() (+15 more)

### Community 45 - "sensors.ts"
Cohesion: 0.13
Nodes (14): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+6 more)

### Community 46 - "motiva.ts"
Cohesion: 0.15
Nodes (21): motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse, COMMUTE_LEGS, CommuteLeg, LineDepartures, MotivaAlert (+13 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.06
Nodes (47): Drawer(), Props, IconButton(), ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props (+39 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.15
Nodes (14): BRAZILIAN_HOLIDAYS_CALENDAR_ID, Calendar, CalendarEvent, CalendarService, clampResults(), EventInput, EventQuery, formatEvent() (+6 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (19): dayLabel(), dayRange(), DaySummary, FrigateEvent, getJson(), HistoryTab(), hourOf(), unix() (+11 more)

### Community 50 - "elysia"
Cohesion: 0.12
Nodes (20): author, email, name, url, description, displayName, license, name (+12 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "service/index.ts"
Cohesion: 0.05
Nodes (65): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers, MANAGER_ROUTE_KEY, LAST_MANAGER (+57 more)

### Community 53 - "emtu.ts"
Cohesion: 0.26
Nodes (9): nearbyBusRoutes, CATALOG_URL, NEARBY_BUS_LINES, cache, fetchAllLines(), fetchLineCatalog(), fetchPortalLine(), nearbyStopsAt() (+1 more)

### Community 54 - "pulsar/client.test.ts"
Cohesion: 0.17
Nodes (8): ws, encrypt(), FakeWebSocket, installFakeWs(), frame(), make(), frame(), restores

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.12
Nodes (22): DEVICE_AS_SENSOR, grantCreatorOrRollback(), SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery (+14 more)

### Community 58 - "nearby-bus/model.ts"
Cohesion: 0.13
Nodes (28): Arrival, DEFAULT_SPEED_KMH, LineOverview, MAX_ARRIVALS, PortalLine, PortalRoute, PortalStop, PREFERRED_STOP (+20 more)

### Community 59 - "alarms.ts"
Cohesion: 0.19
Nodes (12): ALARM_CONFIGS, ALARM_SERVER_PORT, EVENT_LABELS, extractMessages(), forwardAlarm(), handleAlarm(), ipToHex(), log (+4 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.10
Nodes (11): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+3 more)

### Community 61 - "server-metrics.test.ts"
Cohesion: 0.21
Nodes (10): DiscoSchema, historyQuery, MemoriaSchema, RedeSchema, SistemaStatus, SistemaStatusSchema, fake, realSsh (+2 more)

### Community 62 - "NearbyBusMap.tsx"
Cohesion: 0.23
Nodes (15): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+7 more)

### Community 63 - "PlatformFormModal/index.tsx"
Cohesion: 0.21
Nodes (17): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HistoryModal(), isValidPlatform(), PlatformFields(), PlatformFormModal() (+9 more)

### Community 64 - "pulsar/client.ts"
Cohesion: 0.16
Nodes (20): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+12 more)

### Community 65 - "syncSettings"
Cohesion: 0.15
Nodes (14): cacheRequests, cronDuration, cronRuns, meter, pulsarEvents, CircuitBreakerState, CONFIG, errorStates (+6 more)

### Community 66 - "ServerMetricsService"
Cohesion: 0.26
Nodes (4): serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), ServerMetricsService

### Community 67 - "withSpan"
Cohesion: 0.08
Nodes (34): withSpan(), blockedUntil, cameraReplied(), CONFIG_ITEMS, configPatcher(), connect(), inFlight, LOGIN_BLOCK_MS (+26 more)

### Community 68 - "server/index.ts"
Cohesion: 0.10
Nodes (23): @elysia/static, builtAssets(), DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), app (+15 more)

### Community 69 - "DeviceTab.test.tsx"
Cohesion: 0.06
Nodes (22): pick(), tick(), until(), calls, dev(), history, iface(), d() (+14 more)

### Community 70 - "instrumentFrontend.ts"
Cohesion: 0.17
Nodes (15): fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), RUM_SERVICE_NAME, APP_VERSION (+7 more)

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.10
Nodes (29): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-logs, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions (+21 more)

### Community 72 - "status-platform.test.ts"
Cohesion: 0.20
Nodes (7): buildSegments(), StatusCheck, StatusSegment, latestChecksSubquery(), newestFirst(), fake, platform

### Community 73 - "tuya-tools.test.ts"
Cohesion: 0.18
Nodes (9): Preset, base, hidden, lamp, offline, ON, plug, preset (+1 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "ErrorBoundary.test.tsx"
Cohesion: 0.10
Nodes (16): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+8 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.10
Nodes (24): buildTopology(), hexOnly(), join(), shortConnection(), Topology, TopologyDevice, TopologyEdge, TopologyKind (+16 more)

### Community 77 - "NetworkMap.tsx"
Cohesion: 0.13
Nodes (21): along(), dist(), Entry, LaidOutLine, layOut, onFlat(), Point, Stop (+13 more)

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "pulsar/index.ts"
Cohesion: 0.29
Nodes (7): PulsarMessage, log, recordError(), recordEvent(), REGIONS, startConnectionSpan(), tracer

### Community 81 - "MessageMarkdown.tsx"
Cohesion: 0.33
Nodes (5): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, react-markdown, remark-gfm

### Community 82 - "conversation.test.ts"
Cohesion: 0.28
Nodes (3): makeFakeDb(), fake, fake

### Community 83 - "tplink/index.test.ts"
Cohesion: 0.07
Nodes (25): createFakeDb(), fake, sent, CABO, fake, found, registry, sent (+17 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "status-platform/index.test.tsx"
Cohesion: 0.11
Nodes (14): malformed(), calls, Cfg, resourceOptions, routeOptions, users, calls, history() (+6 more)

### Community 87 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "tools/calendar.ts"
Cohesion: 0.54
Nodes (7): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy()

### Community 91 - "cloudflareSpeedtest.ts"
Cohesion: 0.48
Nodes (6): CloudflareSpeedtestResult, measureDownloadMbps(), measureLatencyMs(), measureUploadMbps(), median(), runCloudflareSpeedtest()

### Community 92 - "google/index.test.ts"
Cohesion: 0.14
Nodes (12): googleapis, chain, installDb(), real, restoreDb(), state, saved, url() (+4 more)

### Community 93 - "transcriber.ts"
Cohesion: 0.24
Nodes (10): Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript(), downsample() (+2 more)

### Community 94 - "train-status/index.test.tsx"
Cohesion: 0.16
Nodes (11): fakeRecharts(), history, realRecharts, speedtest, calls, history(), historyFn(), iso() (+3 more)

### Community 95 - "tuya/service/devices.ts"
Cohesion: 0.11
Nodes (19): @tuya/tuya-connector-nodejs, DATA_CENTERS, getDeviceDetail(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice (+11 more)

### Community 96 - "cron.ts"
Cohesion: 0.17
Nodes (17): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, endOfTodayISO() (+9 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, assistant:model, assistant:voices, build:web, db:studio, db:sync, dev, lint (+3 more)

### Community 99 - "transport/index.tsx"
Cohesion: 0.10
Nodes (28): eta(), LineDiagram(), shortName(), STATUS_STYLE, EmtuTab(), getTrainStatusEdenClient(), Card(), Props (+20 more)

### Community 102 - "FailureHistory.tsx"
Cohesion: 0.47
Nodes (5): cellStyle(), Heatmap(), HeatmapProps, percent(), PERIODS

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

### Community 108 - "StatusPlatformService"
Cohesion: 0.27
Nodes (5): statusPlatformRoutes, checkPlatformsStatus(), historyQuery, PlatformBody, StatusPlatformService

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
Cohesion: 0.18
Nodes (11): DiskUsage(), usageColor(), DiskSnapshot, serverMetrics, serverMetricsSnapshots, serverMetricsSpeedtestSnapshots, Page, parseUnitValue() (+3 more)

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
Nodes (15): trainStatusRoutes, checkTrainLinesStatus(), FailureSummary, TrainLineStatus, newestFirst(), TrainStatusService, buildSegments(), StatusCheck (+7 more)

### Community 121 - "state.ts"
Cohesion: 0.18
Nodes (14): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, DeviceState, statesEqual() (+6 more)

### Community 122 - "google/index.ts"
Cohesion: 0.29
Nodes (10): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+2 more)

### Community 125 - "device"
Cohesion: 0.21
Nodes (8): device(), state(), r(), last(), Over, ring(), setup(), r()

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

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.08
Nodes (21): assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, AssistantUsage, addUsage(), Conversation (+13 more)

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

### Community 142 - "BirthdayService"
Cohesion: 0.36
Nodes (4): birthdayTools(), toView(), birthdayRoutes, BirthdayService

### Community 143 - "microphone.ts"
Cohesion: 0.12
Nodes (21): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, Microphone, openDevice() (+13 more)

### Community 156 - "tplink/service/devices.ts"
Cohesion: 0.15
Nodes (16): DeviceInput, DeviceInterfaceInput, DeviceType, arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer() (+8 more)

### Community 159 - "useToast"
Cohesion: 0.06
Nodes (49): ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmState, DEFAULT_STATE, useConfirm(), useConfirmState(), Option (+41 more)

### Community 160 - "DatePicker.tsx"
Cohesion: 0.33
Nodes (9): DatePicker(), iso(), MONTHS, pad(), parse(), Props, show(), WEEKDAYS (+1 more)

### Community 162 - "agent.ts"
Cohesion: 0.09
Nodes (24): @openrouter/agent, AssistantSettings, AssistantAgent, buildInput(), buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage (+16 more)

### Community 163 - "BusLines.tsx"
Cohesion: 0.13
Nodes (17): BusLines(), DAY_OPTIONS, EXTRA_LINES_KEY, LineCard(), money(), savedExtraLines(), detail(), LineSearch() (+9 more)

### Community 167 - "crons/index.ts"
Cohesion: 0.32
Nodes (4): jobRegistry, cronsRoutes, SCHEDULE_LABELS, CronSettingsService

### Community 168 - "BusLines.test.tsx"
Cohesion: 0.52
Nodes (6): calls, catalog, defaults(), lookup(), overview(), reply

### Community 169 - "NowTab.test.tsx"
Cohesion: 0.38
Nodes (6): base(), calls, legs, line(), r, stop()

### Community 172 - "react"
Cohesion: 0.10
Nodes (25): Props, SegmentedControl(), typeClasses, typeIcons, Toast, ToastAction, ToastContext, ToastContextValue (+17 more)

## Knowledge Gaps
- **1143 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1138 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1452 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `MeContext.tsx`, `permissions/index.tsx`, `@testing-library/react`, `tuya/component/DeviceDrawerContent/index.tsx`, `dash-api.ts`, `NowTab.tsx`, `tuya/index.tsx`, `package.json`, `VoiceAssistantContext/index.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `provider.test.tsx`, `public-render.tsx`, `DatePicker.tsx`, `useToast`, `voice-assistant/index.test.tsx`, `BusLines.tsx`, `BusLines.test.tsx`, `NowTab.test.tsx`, `useStickToBottom.test.tsx`, `voice-assistant/index.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `nearby-bus/model.ts`, `NearbyBusMap.tsx`, `PlatformFormModal/index.tsx`, `DeviceTab.test.tsx`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `NetworkMap.tsx`, `nearby-bus/index.test.tsx`, `MessageMarkdown.tsx`, `tplink/index.test.tsx`, `status-platform/index.test.tsx`, `train-status/index.test.tsx`, `transport/index.tsx`, `FailureHistory.tsx`, `SensorHistoryChart.tsx`, `service/collect.ts`, `NearbyBusMap.test.tsx`, `device`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `authentik/index.ts`, `package.json`, `cameras/service/settings.ts`, `authz.ts`, `GlobalDrawerContext/index.tsx`, `agent.ts`, `safeEnvGet`, `assistant/index.ts`, `crons/index.ts`, `service/images.ts`, `gotify.ts`, `motiva.ts`, `service/index.ts`, `emtu.ts`, `tuya/index.ts`, `tplink/index.ts`, `server-metrics.test.ts`, `PlatformFormModal/index.tsx`, `tools/calendar.ts`, `google/index.test.ts`, `train-status.test.ts`, `google/index.ts`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Why does `@testing-library/react` connect `@testing-library/react` to `MeContext.tsx`, `tuya/component/DeviceDrawerContent/index.tsx`, `dash-api.ts`, `tuya/index.tsx`, `package.json`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `provider.test.tsx`, `useToast`, `public-render.tsx`, `voice-assistant/index.test.tsx`, `BusLines.tsx`, `BusLines.test.tsx`, `NowTab.test.tsx`, `react`, `useStickToBottom.test.tsx`, `voice-assistant/index.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `DeviceTab.test.tsx`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `nearby-bus/index.test.tsx`, `tplink/index.test.tsx`, `status-platform/index.test.tsx`, `train-status/index.test.tsx`, `NearbyBusMap.test.tsx`, `device`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1143 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0625 - nodes in this community are weakly interconnected._
- **Should `train-status/model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14444444444444443 - nodes in this community are weakly interconnected._
- **Should `MeContext.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0989247311827957 - nodes in this community are weakly interconnected._