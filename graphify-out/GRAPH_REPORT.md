# Graph Report - integra  (2026-12-26)

## Corpus Check
- 582 files · ~300,151 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3831 nodes · 9327 edges · 163 communities (147 shown, 16 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 216 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ed362f63`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- google/index.ts
- train-status/model.ts
- tuya/service/devices.ts
- permissions/index.tsx
- sourceMaps.ts
- @testing-library/react
- PresetForm/index.tsx
- GlobalDrawerContext/index.tsx
- instrumentLogger.ts
- train-status/index.tsx
- tplink/index.tsx
- guard.ts
- accounts.ts
- cameras/service/devices.ts
- package.json
- status-platform/service/fetchers/index.ts
- camerasRoutes
- safeEnvGet
- service/alarm.ts
- dependencies
- VoiceAssistantContext/index.tsx
- MeContext.tsx
- handler.ts
- authz.ts
- tuya/index.test.ts
- recordings.ts
- GmailService
- Toast.tsx
- StatusHistory/index.tsx
- voice-assistant/index.test.tsx
- ErrorBoundary.test.tsx
- router.ts
- withSpan
- sensors.ts
- agent.ts
- assistant/index.ts
- helpers.ts
- networkLayout.ts
- sw.test.ts
- assistantRoutes
- openinference.ts
- server-metrics.test.ts
- assistant/index.test.ts
- service/client.ts
- users.ts
- motiva.ts
- voice-assistant/index.tsx
- service/calendar.ts
- react
- openapi.ts
- devDependencies
- service/index.ts
- cameras/index.ts
- ServerMetricsService
- LiveVideo.test.tsx
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- emtu.ts
- birthday.test.ts
- tplink/index.ts
- TrainStatusService
- NearbyBusMap.tsx
- PlatformFormModal/index.tsx
- pulsar/index.ts
- logWarn
- speaker.ts
- dvrip.ts
- server/index.ts
- service/collect.ts
- frigate/index.test.ts
- routerTelemetry.ts
- NowTab.tsx
- useToast
- compilerOptions
- jobs.test.ts
- Topology/index.tsx
- NetworkMap.tsx
- nearby-bus/index.test.tsx
- Backend
- cloudflare/index.test.ts
- TypedText.tsx
- status-platform/index.test.tsx
- eta.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- tuya-recharts.tsx
- transport/index.tsx
- Routes
- What You Must Do When Invoked
- instrumentFrontend.ts
- conversation.test.ts
- payslipExtractor.ts
- transcriber.ts
- NearbyBusMap.test.tsx
- tuyaRoutes
- cron.ts
- Ciclo de uma rodada
- scripts
- cron.test.ts
- stacking.test.ts
- public/index.tsx
- Triggers
- SensorHistoryChart.tsx
- cloudflareSpeedtest.ts
- Flow
- ssh.test.ts
- SensorCard/index.tsx
- DatePicker.tsx
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- server/index.test.ts
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- network.test.ts
- tuya-tools.test.ts
- agent.test.ts
- EventsTab.tsx
- wakeWord.ts
- db/sync.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- eta.test.ts
- Integra
- cameras/service/settings.ts
- ToastContext.tsx
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- BusLines.test.tsx
- google.ts
- watch.sh
- live.ts
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts
- passwordCrypto.ts
- train-status.test.ts
- DeviceTab.test.tsx
- chatStream.test.ts
- LineSearch.test.tsx
- microphone.ts
- speechStream.ts
- TuyaEventBus

## God Nodes (most connected - your core abstractions)
1. `react` - 172 edges
2. `useToast()` - 91 edges
3. `@testing-library/react` - 72 edges
4. `withSpan()` - 51 edges
5. `camerasRoutes` - 42 edges
6. `safeEnvGet()` - 40 edges
7. `fail()` - 37 edges
8. `tuyaRoutes` - 34 edges
9. `zod` - 33 edges
10. `Button()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `Ask()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx
- `Bad1()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx
- `Probe()` --calls--> `useGlobalDrawer()`  [EXTRACTED]
  test/public/components/GlobalDrawerContext/index.test.tsx → public/components/GlobalDrawerContext/context.tsx
- `Bad()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `Trigger()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx

## Import Cycles
- None detected.

## Communities (163 total, 16 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.04
Nodes (74): ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmState, DEFAULT_STATE, useConfirm(), CameraCard(), ControlsTab() (+66 more)

### Community 1 - "google/index.ts"
Cohesion: 0.21
Nodes (12): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+4 more)

### Community 2 - "train-status/model.ts"
Cohesion: 0.13
Nodes (28): happy-dom, MONITORED_LINE_CODES, ProcessedTrainLine, TRAIN_LINES, TrainCompany, TrainLineData, CCRResponse, fetchCCRLines() (+20 more)

### Community 3 - "tuya/service/devices.ts"
Cohesion: 0.08
Nodes (39): @tuya/tuya-connector-nodejs, clamp(), hexToRgb(), hsvToRgb(), rgbToHex(), rgbToHsv(), WorkMode, DATA_CENTERS (+31 more)

### Community 4 - "permissions/index.tsx"
Cohesion: 0.11
Nodes (20): getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants, isResourceFullyGranted(), KIND_LABELS, matchesSearch() (+12 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.14
Nodes (21): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+13 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.06
Nodes (42): @testing-library/react, pick(), Call, fail(), Handler, mockTuyaFetch(), btn(), device() (+34 more)

### Community 7 - "PresetForm/index.tsx"
Cohesion: 0.12
Nodes (33): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), DeviceCard(), LampControls() (+25 more)

### Community 8 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.04
Nodes (59): GlobalDrawerContext, DASHBOARD_LIST, ApiCall, fail(), Handler, Reply, useApi(), renderWithProviders() (+51 more)

### Community 9 - "instrumentLogger.ts"
Cohesion: 0.07
Nodes (34): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, LogAttrs, logError(), logInfo(), setupLoggerProvider(), log, sweepAssistantImages() (+26 more)

### Community 10 - "train-status/index.tsx"
Cohesion: 0.13
Nodes (20): getMotivaTrilhosEdenClient(), eta(), LineDiagram(), shortName(), STATUS_STYLE, getTrainStatusEdenClient(), Card(), Props (+12 more)

### Community 11 - "tplink/index.tsx"
Cohesion: 0.07
Nodes (41): Input(), Props, Modal(), Props, Option, Props, Select(), getTplinkEdenClient() (+33 more)

### Community 12 - "guard.ts"
Cohesion: 0.13
Nodes (37): zod, BirthdayRow, birthdayTools(), MONTHS, toView(), cronTools(), detailValue(), findByName() (+29 more)

### Community 13 - "accounts.ts"
Cohesion: 0.19
Nodes (15): AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary, oauthCredentials(), redirectUri(), ALL_SCOPES (+7 more)

### Community 14 - "cameras/service/devices.ts"
Cohesion: 0.07
Nodes (40): drizzle-orm, cronJobSettings, crons, db, tplink, tplinkDevices, tplinkDeviceType, tplinkInterfaces (+32 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (34): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+26 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "camerasRoutes"
Cohesion: 0.15
Nodes (13): camerasRoutes, CameraInput, CameraDeviceService, cameraReplied(), configPatcher(), connect(), DvripClient, captureThumbnail() (+5 more)

### Community 18 - "safeEnvGet"
Cohesion: 0.19
Nodes (19): cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), cameraSnapshot(), frigateFetch() (+11 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (34): CalendarEvent, checkTrainLinesAlarm(), ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey() (+26 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+33 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.14
Nodes (20): streamChat(), AssistantImage, addUsage(), AssistantMessage, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS (+12 more)

### Community 22 - "MeContext.tsx"
Cohesion: 0.09
Nodes (27): Content(), GlobalDrawerProvider(), initialsOf(), Me, MeContext, MeContextValue, MeProvider(), MeStatus (+19 more)

### Community 23 - "handler.ts"
Cohesion: 0.26
Nodes (9): TuyaStatusEntry, fullStatusByDevice, handleDeviceReport(), handleOnlineChange(), handlePulsarMessage(), mergedStatus(), PulsarMessage, tracer (+1 more)

### Community 24 - "authz.ts"
Cohesion: 0.07
Nodes (38): grantCreatorOrRollback(), ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER, AUTH_USERNAME_HEADER, authz (+30 more)

### Community 25 - "tuya/index.test.ts"
Cohesion: 0.07
Nodes (29): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, createTuyaDb(), installFakeDb(), resetFakeDb(), grant() (+21 more)

### Community 26 - "recordings.ts"
Cohesion: 0.11
Nodes (24): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+16 more)

### Community 27 - "GmailService"
Cohesion: 0.15
Nodes (11): defaultAccount(), gmailTools(), requireScope(), resolveLabel(), googleRoutes, cleanAccessCodeEmails(), buildRawMessage(), encodeHeader() (+3 more)

### Community 28 - "Toast.tsx"
Cohesion: 0.06
Nodes (44): Props, DashboardData, DEFAULT_STATE, GlobalDrawerContextValue, useGlobalDrawer(), IconButton(), typeClasses, typeIcons (+36 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "voice-assistant/index.test.tsx"
Cohesion: 0.03
Nodes (57): sse(), controlledStream(), FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeVoskClient, FakeWorkletNode (+49 more)

### Community 31 - "ErrorBoundary.test.tsx"
Cohesion: 0.10
Nodes (16): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+8 more)

### Community 32 - "router.ts"
Cohesion: 0.08
Nodes (40): normalizeMac(), addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices() (+32 more)

### Community 33 - "withSpan"
Cohesion: 0.08
Nodes (26): openvino-node, instrumentDb(), parseStatement(), runTraced(), traceQuery(), headerAttributes(), instrumentGaxios(), patch() (+18 more)

### Community 34 - "sensors.ts"
Cohesion: 0.13
Nodes (14): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+6 more)

### Community 35 - "agent.ts"
Cohesion: 0.08
Nodes (24): @openrouter/agent, AssistantSettings, EmitStreamEvent, AssistantAgent, buildInput(), buildInstructions(), DEFAULT_MODEL, guardActionClaims() (+16 more)

### Community 36 - "assistant/index.ts"
Cohesion: 0.10
Nodes (26): ChatRequestBody, log, VOSK_MODEL_FILE, voskAssetRoutes, AssistantConfig, ChatBody, ChatReply, ConversationDetail (+18 more)

### Community 37 - "helpers.ts"
Cohesion: 0.09
Nodes (13): FakeRecognizer, row, spies, cal, spies, spies, makeContext(), RunnableTool (+5 more)

### Community 38 - "networkLayout.ts"
Cohesion: 0.16
Nodes (16): along(), Dir, dist(), DOT_R, Entry, Label, labelFor(), LABELS (+8 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "assistantRoutes"
Cohesion: 0.14
Nodes (9): StoredImage, assistantRoutes, toChatRequest(), toSummary(), ChatRequest, ConversationService, titleFrom(), ImageStorage (+1 more)

### Community 41 - "openinference.ts"
Cohesion: 0.05
Nodes (66): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, httpClientDuration, asArray(), asNumber() (+58 more)

### Community 42 - "server-metrics.test.ts"
Cohesion: 0.21
Nodes (10): DiscoSchema, historyQuery, MemoriaSchema, RedeSchema, SistemaStatus, SistemaStatusSchema, fake, realSsh (+2 more)

### Community 43 - "assistant/index.test.ts"
Cohesion: 0.12
Nodes (13): authzTestOverride, installTestAuthz(), TEST_USER, call(), send(), spies, envKeys, prev (+5 more)

### Community 44 - "service/client.ts"
Cohesion: 0.11
Nodes (20): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClient, TpLinkClientOptions, tracer, withSpan(), aesDecrypt() (+12 more)

### Community 45 - "users.ts"
Cohesion: 0.20
Nodes (17): CameraPasswordInput, CameraUserInput, CameraUserUpdateInput, redactSecrets(), DvripError, sofiaHash(), addUser(), CameraGroup (+9 more)

### Community 46 - "motiva.ts"
Cohesion: 0.13
Nodes (21): motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse, COMMUTE_LEGS, CommuteLeg, LineDepartures, MotivaAlert (+13 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.07
Nodes (38): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+30 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.13
Nodes (20): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy(), BRAZILIAN_HOLIDAYS_CALENDAR_ID (+12 more)

### Community 49 - "react"
Cohesion: 0.08
Nodes (23): CatalogEvent, Clip, dayLabel(), dayRange(), DaySummary, getJson(), HistoryTab(), hourOf() (+15 more)

### Community 50 - "openapi.ts"
Cohesion: 0.13
Nodes (19): author, email, name, url, description, displayName, license, name (+11 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "service/index.ts"
Cohesion: 0.09
Nodes (44): LAST_MANAGER, meRoutes, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, Catalog, createResourceGrant() (+36 more)

### Community 53 - "cameras/index.ts"
Cohesion: 0.12
Nodes (30): cameraCall(), cameraBody, cameraPasswordBody, cameraSettingsBody, cameraUserBody, cameraUserUpdateBody, catalogFileQuery, eventsQuery (+22 more)

### Community 54 - "ServerMetricsService"
Cohesion: 0.26
Nodes (4): serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), ServerMetricsService

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.18
Nodes (18): DEVICE_AS_SENSOR, SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery, includeHiddenQuery (+10 more)

### Community 58 - "emtu.ts"
Cohesion: 0.18
Nodes (16): nearbyBusRoutes, CATALOG_URL, LINE_CODE, NEARBY_BUS_LINES, cache, fetchAllLines(), fetchLineCatalog(), fetchPortalLine() (+8 more)

### Community 59 - "birthday.test.ts"
Cohesion: 0.16
Nodes (11): birthday, birthdayEvents, birthdayRoutes, NOT_FOUND, sendBirthdayMessage(), EventBody, BirthdayService, buildBirthdayMessage() (+3 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.08
Nodes (15): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+7 more)

### Community 61 - "TrainStatusService"
Cohesion: 0.22
Nodes (5): checkTrainLinesStatus(), FailureSummary, newestFirst(), TrainStatusService, buildSegments()

### Community 62 - "NearbyBusMap.tsx"
Cohesion: 0.20
Nodes (17): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+9 more)

### Community 63 - "PlatformFormModal/index.tsx"
Cohesion: 0.07
Nodes (37): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HistoryModal(), isValidPlatform(), PlatformFields(), PlatformFormModal() (+29 more)

### Community 64 - "pulsar/index.ts"
Cohesion: 0.06
Nodes (36): crypto-js, ws, key(), IConfig, LoggerLevel, TuyaMessageSubscribeWebsocket, getTuyaEnvConfig(), IEnvConfig (+28 more)

### Community 65 - "logWarn"
Cohesion: 0.15
Nodes (15): logWarn(), cacheRequests, cronDuration, cronRuns, meter, pulsarEvents, CircuitBreakerState, CONFIG (+7 more)

### Community 66 - "speaker.ts"
Cohesion: 0.42
Nodes (8): createSpeech(), loadSpeech(), outputContext(), playChime(), playWaiting(), speak(), Speaking, Speech

### Community 67 - "dvrip.ts"
Cohesion: 0.12
Nodes (22): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_NO_FILE (+14 more)

### Community 68 - "server/index.ts"
Cohesion: 0.12
Nodes (16): elysia, @elysia/static, builtAssets(), jobRegistry, app, devOverrideWarning, server, authentikRoutes (+8 more)

### Community 69 - "service/collect.ts"
Cohesion: 0.15
Nodes (13): DiskUsage(), usageColor(), node-ssh, DiskSnapshot, serverMetrics, serverMetricsSnapshots, serverMetricsSpeedtestSnapshots, Page (+5 more)

### Community 70 - "frigate/index.test.ts"
Cohesion: 0.14
Nodes (7): saved, url(), env, FakeWebSocket, get(), login, sent

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.11
Nodes (26): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions, elysiaOtel, appResource (+18 more)

### Community 72 - "NowTab.tsx"
Cohesion: 0.11
Nodes (33): LegCard(), LINE_COLORS, LineCard(), money(), getNearbyBusEdenClient(), etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS (+25 more)

### Community 73 - "useToast"
Cohesion: 0.10
Nodes (44): Button(), Props, Variant, variantClasses, Props, Switch(), useToast(), BusLines() (+36 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "jobs.test.ts"
Cohesion: 0.09
Nodes (22): RFC-2047, googleapis, EmailContent, EmailLabel, EmailSummary, SendInput, createGoogleDb(), real (+14 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.10
Nodes (24): buildTopology(), hexOnly(), join(), shortConnection(), Topology, TopologyDevice, TopologyEdge, TopologyKind (+16 more)

### Community 77 - "NetworkMap.tsx"
Cohesion: 0.15
Nodes (17): ends(), all, color(), LineBadge(), lineCodes, lineName(), lines, [minX, minY] (+9 more)

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "cloudflare/index.test.ts"
Cohesion: 0.13
Nodes (13): cloudflare, bypassToken, cloudflare, cloudflareRoutes, CloudflareRules, checkIfIsValid, cloudflareRoutes, createToken (+5 more)

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "status-platform/index.test.tsx"
Cohesion: 0.11
Nodes (15): malformed(), calls, Cfg, renderLoaded(), resourceOptions, routeOptions, users, calls (+7 more)

### Community 83 - "eta.ts"
Cohesion: 0.18
Nodes (22): Arrival, DayType, DEFAULT_SPEED_KMH, MAX_ARRIVALS, NearbyStop, PortalLine, PortalRoute, PortalStop (+14 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.07
Nodes (19): fakeRecharts(), history, realRecharts, speedtest, calls, devices(), iface(), online (+11 more)

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "tuya-recharts.tsx"
Cohesion: 0.27
Nodes (6): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts()

### Community 87 - "transport/index.tsx"
Cohesion: 0.17
Nodes (13): EmtuTab(), cellStyle(), FailureHistory(), Heatmap(), HeatmapProps, percent(), PERIODS, CONTENT (+5 more)

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "instrumentFrontend.ts"
Cohesion: 0.24
Nodes (13): fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), @openobserve/browser-logs, @openobserve/browser-rum (+5 more)

### Community 91 - "conversation.test.ts"
Cohesion: 0.28
Nodes (3): makeFakeDb(), fake, fake

### Community 92 - "payslipExtractor.ts"
Cohesion: 0.23
Nodes (9): Classification, classificationSchema, destinationFor(), extractPayslips(), PAYSLIP_SENDERS, ChatCompletionResponse, chatJson(), MessageContent (+1 more)

### Community 93 - "transcriber.ts"
Cohesion: 0.24
Nodes (10): Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript(), downsample() (+2 more)

### Community 94 - "NearbyBusMap.test.tsx"
Cohesion: 0.18
Nodes (10): appended, created, fakeGoogle(), idleCallbacks, imported, markers, paths, point() (+2 more)

### Community 95 - "tuyaRoutes"
Cohesion: 0.08
Nodes (6): tuyaRoutes, DeviceCommand, DeviceService, PresetService, handleSensorReport(), SensorService

### Community 96 - "cron.ts"
Cohesion: 0.10
Nodes (33): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, getLogger() (+25 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, assistant:model, assistant:voices, build:web, camera:model, db:studio, db:sync, dev (+4 more)

### Community 99 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 102 - "public/index.tsx"
Cohesion: 0.10
Nodes (18): ensureCloudflareBypass(), ConfirmDialog(), ConfirmProvider(), useConfirmState(), ToastContainer(), ToastProvider(), root, registerServiceWorker() (+10 more)

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "SensorHistoryChart.tsx"
Cohesion: 0.12
Nodes (24): formatTime(), MemoryChart(), Point, formatTime(), NetworkChart(), Point, formatTime(), Point (+16 more)

### Community 105 - "cloudflareSpeedtest.ts"
Cohesion: 0.48
Nodes (6): CloudflareSpeedtestResult, measureDownloadMbps(), measureLatencyMs(), measureUploadMbps(), median(), runCloudflareSpeedtest()

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "ssh.test.ts"
Cohesion: 0.18
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 108 - "SensorCard/index.tsx"
Cohesion: 0.53
Nodes (4): batteryLabel(), formatHumidity(), formatTemperature(), SensorCard()

### Community 109 - "DatePicker.tsx"
Cohesion: 0.39
Nodes (8): DatePicker(), iso(), MONTHS, pad(), parse(), Props, show(), WEEKDAYS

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
Nodes (16): MANAGER_ROUTE_KEY, guardedRoutes(), alarmServer, envKeys, gaxios, log, once, pulsar (+8 more)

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

### Community 120 - "network.test.ts"
Cohesion: 0.12
Nodes (15): discoverCameras(), DiscoveredCamera, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer, scanCameras() (+7 more)

### Community 121 - "tuya-tools.test.ts"
Cohesion: 0.11
Nodes (22): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, DeviceState, Device (+14 more)

### Community 122 - "agent.test.ts"
Cohesion: 0.07
Nodes (17): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, FakeOpenRouter, Message (+9 more)

### Community 123 - "EventsTab.tsx"
Cohesion: 0.40
Nodes (4): Drawer(), CatalogEvent, EventsTab(), when()

### Community 124 - "wakeWord.ts"
Cohesion: 0.20
Nodes (11): Microphone, isWakePhrase(), loadModel(), MODEL_URL, startWakeWord(), WAKE_COOLDOWN_MS, WAKE_PHRASES, WakeWordEngine (+3 more)

### Community 125 - "db/sync.ts"
Cohesion: 0.19
Nodes (9): DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), database, error, log (+1 more)

### Community 126 - "Cameras (Xiongmai / iCSee)"
Cohesion: 0.17
Nodes (11): Authenticated reads (DVRIP, TCP 34567), Camera alarms (TCP 15002), Cameras (Xiongmai / iCSee), Discovery (no password), Image, motion, recording, presets and SD card (writes), Network requirement for discovery: the container must be on the cameras' LAN, Network settings (writes), Reboot (write, not exercised against a real camera yet) (+3 more)

### Community 127 - "Configuration"
Cohesion: 0.33
Nodes (6): Authentication (Authentik forwardAuth), Configuration, Core, Frontend source maps (startup / deploy only), Per-module, Runtime flags

### Community 128 - "Environment"
Cohesion: 0.40
Nodes (5): Code Quality, Environment, Project Conventions, Quick Start, Requirements

### Community 129 - "graphify reference: query, path, explain"
Cohesion: 0.33
Nodes (5): For /graphify explain, For /graphify path, graphify reference: query, path, explain, Step 0 — Constrained query expansion (REQUIRED before traversal), Step 1 — Traversal

### Community 130 - "eta.test.ts"
Cohesion: 0.18
Nodes (17): PortalVehicle, alongRoute(), decodePolyline(), findNearbyStops(), haversine(), rad(), SAT, SUN (+9 more)

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "cameras/service/settings.ts"
Cohesion: 0.09
Nodes (27): cameraDevices, cameraRecordings, camerasSchema, presetThumbnails, CameraSettingsInput, applyCameraSettings(), Config, continuousPtz() (+19 more)

### Community 133 - "ToastContext.tsx"
Cohesion: 0.33
Nodes (5): Toast, ToastAction, ToastContext, ToastContextValue, ToastType

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.10
Nodes (22): assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, auth, authResourceAction, authResourceGrants (+14 more)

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

### Community 142 - "BusLines.test.tsx"
Cohesion: 0.52
Nodes (6): calls, catalog, defaults(), lookup(), overview(), reply

### Community 145 - "live.ts"
Cohesion: 0.16
Nodes (10): cameraLiveStream(), cameraSnapshot(), ensureGo2rtc(), RTSP_PORT, tracer, waitUntilReady(), writeConfig(), job() (+2 more)

### Community 156 - "passwordCrypto.ts"
Cohesion: 0.06
Nodes (33): arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer(), uint8ArrayToHex(), createFakeDb(), fake (+25 more)

### Community 157 - "train-status.test.ts"
Cohesion: 0.18
Nodes (9): TrainLineStatus, StatusCheck, StatusSegment, ccrBody, cptmBody, fake, liaBody, ticBody (+1 more)

### Community 158 - "DeviceTab.test.tsx"
Cohesion: 0.12
Nodes (12): calls, frente, groups, imported, info, ITEMS, rebootReply, recordings (+4 more)

### Community 163 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

### Community 164 - "microphone.ts"
Cohesion: 0.24
Nodes (10): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, openDevice(), openMicrophone() (+2 more)

### Community 168 - "speechStream.ts"
Cohesion: 0.43
Nodes (4): createSentencer(), ACTION_CLAIM, WRITE_TOOLS, run()

## Knowledge Gaps
- **1202 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1197 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1523 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `permissions/index.tsx`, `ToastContext.tsx`, `@testing-library/react`, `PresetForm/index.tsx`, `GlobalDrawerContext/index.tsx`, `train-status/index.tsx`, `tplink/index.tsx`, `BusLines.test.tsx`, `package.json`, `VoiceAssistantContext/index.tsx`, `MeContext.tsx`, `Toast.tsx`, `StatusHistory/index.tsx`, `voice-assistant/index.test.tsx`, `ErrorBoundary.test.tsx`, `DeviceTab.test.tsx`, `LineSearch.test.tsx`, `voice-assistant/index.tsx`, `LiveVideo.test.tsx`, `NearbyBusMap.tsx`, `PlatformFormModal/index.tsx`, `service/collect.ts`, `NowTab.tsx`, `useToast`, `Topology/index.tsx`, `NetworkMap.tsx`, `nearby-bus/index.test.tsx`, `TypedText.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `tuya-recharts.tsx`, `transport/index.tsx`, `NearbyBusMap.test.tsx`, `public/index.tsx`, `SensorHistoryChart.tsx`, `SensorCard/index.tsx`, `DatePicker.tsx`, `EventsTab.tsx`?**
  _High betweenness centrality (0.251) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `cameras/service/devices.ts` to `router.ts`, `sensors.ts`, `tuya/service/devices.ts`, `cameras/service/settings.ts`, `service/collect.ts`, `service/conversation.ts`, `instrumentLogger.ts`, `accounts.ts`, `package.json`, `cloudflare/index.test.ts`, `service/index.ts`, `cameras/index.ts`, `authz.ts`, `tuya-tools.test.ts`, `birthday.test.ts`, `PlatformFormModal/index.tsx`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `google/index.ts`, `package.json`, `safeEnvGet`, `agent.ts`, `assistant/index.ts`, `server-metrics.test.ts`, `motiva.ts`, `service/calendar.ts`, `service/index.ts`, `cameras/index.ts`, `tuya/index.ts`, `emtu.ts`, `birthday.test.ts`, `tplink/index.ts`, `PlatformFormModal/index.tsx`, `server/index.ts`, `jobs.test.ts`, `cloudflare/index.test.ts`, `payslipExtractor.ts`, `cron.ts`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1202 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04468864468864469 - nodes in this community are weakly interconnected._
- **Should `train-status/model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13229018492176386 - nodes in this community are weakly interconnected._
- **Should `tuya/service/devices.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0784313725490196 - nodes in this community are weakly interconnected._