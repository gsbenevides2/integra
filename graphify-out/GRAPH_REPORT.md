# Graph Report - integra  (2026-12-26)

## Corpus Check
- 582 files · ~300,389 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3832 nodes · 9327 edges · 169 communities (154 shown, 15 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 216 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3ae539bb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- google/index.ts
- train-status/service/fetchers/index.ts
- tuya/service/devices.ts
- instrumentFrontend.ts
- sourceMaps.ts
- @testing-library/react
- tuya/component/DeviceDrawerContent/index.tsx
- GlobalDrawerContext/index.tsx
- instrumentLogger.ts
- transport/index.tsx
- tplink/index.tsx
- guard.ts
- accounts.ts
- schema.ts
- package.json
- status-platform/service/fetchers/index.ts
- camerasRoutes
- frigate/index.ts
- service/alarm.ts
- dependencies
- VoiceAssistantContext/index.tsx
- permissions/index.test.tsx
- tuyaRoutes
- authz.ts
- createTuyaDb
- recordings.ts
- service/gmail.ts
- permissions/index.tsx
- StatusHistory/index.tsx
- voice-assistant/index.test.tsx
- ErrorBoundary.test.tsx
- router.ts
- recordSpanError
- sensors.ts
- agent.ts
- assistant/index.ts
- agent.test.ts
- pulsar/client.ts
- sw.test.ts
- assistantRoutes
- openinference.ts
- service/collect.ts
- helpers/auth.ts
- service/client.ts
- Toast.tsx
- motiva.ts
- voice-assistant/index.tsx
- service/calendar.ts
- HistoryTab.tsx
- openapi.ts
- devDependencies
- service/index.ts
- cameras/index.ts
- deviceState.ts
- LiveVideo.test.tsx
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- service/images.ts
- birthday.test.ts
- tplink/index.ts
- describe.ts
- NearbyBusMap.tsx
- PlatformFormModal/index.tsx
- TuyaMessageSubscribeWebsocket
- pulsar/index.ts
- speaker.ts
- cameras/service/devices.ts
- server/index.ts
- ResourceType
- frigate/index.test.ts
- routerTelemetry.ts
- nearby-bus/index.tsx
- useToast
- compilerOptions
- jobs.test.ts
- Topology/index.tsx
- NetworkMap.tsx
- networkLayout.ts
- Backend
- passwordCrypto.ts
- MessageMarkdown.tsx
- status-platform/index.test.tsx
- eta.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- tuya-recharts.tsx
- pulsar/index.test.ts
- Routes
- What You Must Do When Invoked
- users.ts
- alarms.ts
- withSpan
- transcriber.ts
- NearbyBusMap.test.tsx
- DeviceService
- cron.ts
- Ciclo de uma rodada
- scripts
- cron.test.ts
- stacking.test.ts
- public-render.tsx
- Triggers
- server-metrics/index.tsx
- SensorHistoryChart.tsx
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
- tuya-tools.test.ts
- state.ts
- train-status.test.ts
- react
- wakeWord.ts
- speechStream.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- eta.test.ts
- Integra
- cameras/service/settings.ts
- train-status/model.ts
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- BusLines.test.tsx
- chatStream.test.ts
- watch.sh
- recorder.ts
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts
- useGlobalDrawer
- network.test.ts
- train-status/service/checks.ts
- DeviceTab.test.tsx
- NowTab.tsx
- discovery.ts
- permissions/service.test.ts
- HistoryService
- LineSearch.test.tsx
- microphone.ts
- getLogger
- crons/index.ts
- detect.ts
- drizzle-kit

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

## Communities (169 total, 15 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.07
Nodes (51): useConfirm(), InterfaceRow(), CameraCard(), getCamerasEdenClient(), CameraDescription, cameras(), DeviceTab(), Dialog (+43 more)

### Community 1 - "google/index.ts"
Cohesion: 0.21
Nodes (12): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+4 more)

### Community 2 - "train-status/service/fetchers/index.ts"
Cohesion: 0.15
Nodes (23): ProcessedTrainLine, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine, fetchCPTMLines(), processCPTMLines(), getTrainLinesStatus() (+15 more)

### Community 3 - "tuya/service/devices.ts"
Cohesion: 0.09
Nodes (26): DATA_CENTERS, getDeviceDetail(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice, TuyaCommand (+18 more)

### Community 4 - "instrumentFrontend.ts"
Cohesion: 0.15
Nodes (17): Content(), initialsOf(), fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError() (+9 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.15
Nodes (20): main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log, multipartBody() (+12 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.06
Nodes (42): @testing-library/react, pick(), Call, fail(), Handler, mockTuyaFetch(), btn(), device() (+34 more)

### Community 7 - "tuya/component/DeviceDrawerContent/index.tsx"
Cohesion: 0.10
Nodes (42): Props, RingPicker(), Props, Slider(), Props, Switch(), DeviceCard(), Props (+34 more)

### Community 8 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.04
Nodes (59): GlobalDrawerContext, DASHBOARD_LIST, ApiCall, fail(), Handler, Reply, useApi(), renderWithProviders() (+51 more)

### Community 9 - "instrumentLogger.ts"
Cohesion: 0.09
Nodes (27): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), LogAttrs (+19 more)

### Community 10 - "transport/index.tsx"
Cohesion: 0.10
Nodes (27): getTrainStatusEdenClient(), Card(), Props, STATUS_DOT, STATUS_LABEL, CardSkeleton(), HEALTHY_STATUSES, HistoryModal() (+19 more)

### Community 11 - "tplink/index.tsx"
Cohesion: 0.07
Nodes (38): Input(), Props, Modal(), Props, Option, Props, Select(), getTplinkEdenClient() (+30 more)

### Community 12 - "guard.ts"
Cohesion: 0.12
Nodes (41): zod, EmitStreamEvent, BirthdayRow, birthdayTools(), MONTHS, toView(), cronTools(), defaultAccount() (+33 more)

### Community 13 - "accounts.ts"
Cohesion: 0.15
Nodes (17): google, googleAccounts, AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary, oauthCredentials() (+9 more)

### Community 14 - "schema.ts"
Cohesion: 0.07
Nodes (35): cloudflare, drizzle-orm, bypassToken, cloudflare, cronJobSettings, crons, db, platforms (+27 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (36): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+28 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "camerasRoutes"
Cohesion: 0.11
Nodes (22): camerasRoutes, CameraInput, CameraDeviceService, redactSecrets(), DvripClient, captureThumbnail(), changePreset(), continuousPtz() (+14 more)

### Community 18 - "frigate/index.ts"
Cohesion: 0.24
Nodes (16): cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), frigateFetch(), frigateLiveStream() (+8 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (36): checkTrainLinesAlarm(), MONITORED_LINE_CODES, ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey() (+28 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+33 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.15
Nodes (16): AssistantImage, addUsage(), CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE, readWakePreference() (+8 more)

### Community 22 - "permissions/index.test.tsx"
Cohesion: 0.07
Nodes (30): Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, useMe(), isAccessDenied() (+22 more)

### Community 23 - "tuyaRoutes"
Cohesion: 0.10
Nodes (6): grantCreatorOrRollback(), tuyaRoutes, PresetService, handleSensorReport(), SensorService, revokeResourceGrants()

### Community 24 - "authz.ts"
Cohesion: 0.06
Nodes (42): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers, ALL_ACTIONS, ALL_READABLE (+34 more)

### Community 25 - "createTuyaDb"
Cohesion: 0.10
Nodes (21): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, createTuyaDb(), installFakeDb(), resetFakeDb(), devices() (+13 more)

### Community 26 - "recordings.ts"
Cohesion: 0.11
Nodes (24): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+16 more)

### Community 27 - "service/gmail.ts"
Cohesion: 0.11
Nodes (16): RFC-2047, cleanAccessCodeEmails(), Classification, classificationSchema, destinationFor(), extractPayslips(), PAYSLIP_SENDERS, buildRawMessage() (+8 more)

### Community 28 - "permissions/index.tsx"
Cohesion: 0.11
Nodes (20): getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants, isResourceFullyGranted(), KIND_LABELS, matchesSearch() (+12 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "voice-assistant/index.test.tsx"
Cohesion: 0.03
Nodes (56): sse(), controlledStream(), FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeRecognizer, FakeVoskClient (+48 more)

### Community 31 - "ErrorBoundary.test.tsx"
Cohesion: 0.11
Nodes (15): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+7 more)

### Community 32 - "router.ts"
Cohesion: 0.08
Nodes (45): logWarn(), getCircuitBreakerState(), recordError(), recordSuccess(), shouldThrottle(), normalizeMac(), addDHCPEntry(), addFirewallRule() (+37 more)

### Community 33 - "recordSpanError"
Cohesion: 0.13
Nodes (16): instrumentDb(), parseStatement(), runTraced(), traceQuery(), headerAttributes(), instrumentGaxios(), patch(), recordBody() (+8 more)

### Community 34 - "sensors.ts"
Cohesion: 0.13
Nodes (14): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+6 more)

### Community 35 - "agent.ts"
Cohesion: 0.09
Nodes (21): @openrouter/agent, AssistantSettings, AssistantAgent, buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage, loadExtraInstructions() (+13 more)

### Community 36 - "assistant/index.ts"
Cohesion: 0.16
Nodes (18): ChatRequestBody, log, VOSK_MODEL_FILE, voskAssetRoutes, AssistantConfig, ChatBody, ChatReply, ConversationDetail (+10 more)

### Community 37 - "agent.test.ts"
Cohesion: 0.06
Nodes (28): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, label(), FakeOpenRouter (+20 more)

### Community 38 - "pulsar/client.ts"
Cohesion: 0.16
Nodes (20): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+12 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "assistantRoutes"
Cohesion: 0.12
Nodes (12): StoredImage, assistantRoutes, toChatRequest(), toSummary(), ChatRequest, ConversationService, titleFrom(), ImageStorage (+4 more)

### Community 41 - "openinference.ts"
Cohesion: 0.05
Nodes (66): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, httpClientDuration, asArray(), asNumber() (+58 more)

### Community 42 - "service/collect.ts"
Cohesion: 0.08
Nodes (28): DiskSnapshot, serverMetrics, serverMetricsSnapshots, serverMetricsSpeedtestSnapshots, serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), DiscoSchema (+20 more)

### Community 43 - "helpers/auth.ts"
Cohesion: 0.12
Nodes (11): authzTestOverride, installTestAuthz(), TEST_USER, url(), envKeys, prev, realSettings, settings (+3 more)

### Community 44 - "service/client.ts"
Cohesion: 0.11
Nodes (20): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClient, TpLinkClientOptions, tracer, withSpan(), aesDecrypt() (+12 more)

### Community 45 - "Toast.tsx"
Cohesion: 0.15
Nodes (16): typeClasses, typeIcons, Toast, ToastAction, ToastContext, ToastContextValue, ToastType, getBirthdayEdenClient() (+8 more)

### Community 46 - "motiva.ts"
Cohesion: 0.12
Nodes (25): getMotivaTrilhosEdenClient(), eta(), LineDiagram(), shortName(), STATUS_STYLE, motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS (+17 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.05
Nodes (43): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+35 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.12
Nodes (22): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy(), googleRoutes (+14 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.12
Nodes (19): CatalogEvent, Clip, dayLabel(), dayRange(), DaySummary, getJson(), HistoryTab(), hourOf() (+11 more)

### Community 50 - "openapi.ts"
Cohesion: 0.13
Nodes (19): author, email, name, url, description, displayName, license, name (+11 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "service/index.ts"
Cohesion: 0.10
Nodes (37): LAST_MANAGER, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, createResourceGrant(), createRouteGrant(), deleteResourceGrant() (+29 more)

### Community 53 - "cameras/index.ts"
Cohesion: 0.10
Nodes (31): cameraCall(), cameraBody, cameraPasswordBody, cameraSettingsBody, cameraUserBody, cameraUserUpdateBody, catalogFileQuery, eventsQuery (+23 more)

### Community 54 - "deviceState.ts"
Cohesion: 0.17
Nodes (20): clamp(), hexToRgb(), hsvToRgb(), rgbToHex(), rgbToHsv(), percentToRaw(), WorkMode, CloudCodes (+12 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.13
Nodes (20): DEVICE_AS_SENSOR, SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery, includeHiddenQuery (+12 more)

### Community 58 - "service/images.ts"
Cohesion: 0.13
Nodes (14): log, sweepAssistantImages(), buildInput(), IMAGE_EXTENSIONS, IMAGE_ROUTE, IMAGE_URL_TTL_SECONDS, MAX_IMAGE_BYTES, ORPHAN_GRACE_MS (+6 more)

### Community 59 - "birthday.test.ts"
Cohesion: 0.06
Nodes (26): birthday, birthdayEvents, birthdayRoutes, NOT_FOUND, sendBirthdayMessage(), EventBody, BirthdayService, buildBirthdayMessage() (+18 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.08
Nodes (15): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+7 more)

### Community 61 - "describe.ts"
Cohesion: 0.14
Nodes (16): DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items, LOG_TYPES (+8 more)

### Community 62 - "NearbyBusMap.tsx"
Cohesion: 0.20
Nodes (17): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+9 more)

### Community 63 - "PlatformFormModal/index.tsx"
Cohesion: 0.21
Nodes (17): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HistoryModal(), isValidPlatform(), PlatformFields(), PlatformFormModal() (+9 more)

### Community 64 - "TuyaMessageSubscribeWebsocket"
Cohesion: 0.18
Nodes (3): TuyaMessageSubscribeWebsocket, startConnectionSpan(), startTuyaPulsar()

### Community 65 - "pulsar/index.ts"
Cohesion: 0.29
Nodes (7): pulsarEvents, PulsarMessage, log, recordError(), recordEvent(), REGIONS, tracer

### Community 66 - "speaker.ts"
Cohesion: 0.42
Nodes (8): createSpeech(), loadSpeech(), outputContext(), playChime(), playWaiting(), speak(), Speaking, Speech

### Community 67 - "cameras/service/devices.ts"
Cohesion: 0.09
Nodes (31): NetworkSettingsInput, ipToHex(), blockedUntil, cameraReplied(), CONFIG_ITEMS, configPatcher(), connect(), inFlight (+23 more)

### Community 68 - "server/index.ts"
Cohesion: 0.09
Nodes (20): elysia, @elysia/static, builtAssets(), app, devOverrideWarning, server, cloudflareRoutes, CloudflareRules (+12 more)

### Community 69 - "ResourceType"
Cohesion: 0.47
Nodes (6): Catalog, ResourceGrantRow, ResourceGrantView, ResourceOption, ResourceAction, ResourceType

### Community 70 - "frigate/index.test.ts"
Cohesion: 0.19
Nodes (5): env, FakeWebSocket, get(), login, sent

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.11
Nodes (27): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions, elysiaOtel, appResource (+19 more)

### Community 72 - "nearby-bus/index.tsx"
Cohesion: 0.12
Nodes (28): BusLines(), LineCard(), money(), savedExtraLines(), getNearbyBusEdenClient(), EmtuTab(), etaLabel(), FALLBACK_LINE_COLOR (+20 more)

### Community 73 - "useToast"
Cohesion: 0.14
Nodes (32): Button(), Props, Variant, variantClasses, useToast(), getTuyaEdenClient(), ApplyPresetModal(), Props (+24 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "jobs.test.ts"
Cohesion: 0.11
Nodes (16): googleapis, createGoogleDb(), real, chatCalls, chatResponses, { installDb, restoreDb }, real, sent (+8 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.10
Nodes (24): buildTopology(), hexOnly(), join(), shortConnection(), Topology, TopologyDevice, TopologyEdge, TopologyKind (+16 more)

### Community 77 - "NetworkMap.tsx"
Cohesion: 0.15
Nodes (17): ends(), all, color(), LineBadge(), lineCodes, lineName(), lines, [minX, minY] (+9 more)

### Community 78 - "networkLayout.ts"
Cohesion: 0.15
Nodes (17): along(), Dir, dist(), DOT_R, Entry, Label, labelFor(), LABELS (+9 more)

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "passwordCrypto.ts"
Cohesion: 0.16
Nodes (14): arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer(), uint8ArrayToHex(), fake, okClient (+6 more)

### Community 81 - "MessageMarkdown.tsx"
Cohesion: 0.33
Nodes (5): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, react-markdown, remark-gfm

### Community 82 - "status-platform/index.test.tsx"
Cohesion: 0.09
Nodes (19): fakeRecharts(), history, realRecharts, speedtest, calls, history(), historyFn(), iso() (+11 more)

### Community 83 - "eta.ts"
Cohesion: 0.10
Nodes (37): nearbyBusRoutes, Arrival, CATALOG_URL, DayType, DEFAULT_SPEED_KMH, LINE_CODE, MAX_ARRIVALS, NEARBY_BUS_LINES (+29 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "tuya-recharts.tsx"
Cohesion: 0.27
Nodes (6): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts()

### Community 87 - "pulsar/index.test.ts"
Cohesion: 0.16
Nodes (10): ws, key(), encrypt(), FakeWebSocket, installFakeWs(), frame(), make(), frame() (+2 more)

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "users.ts"
Cohesion: 0.20
Nodes (15): CameraPasswordInput, CameraUserInput, CameraUserUpdateInput, sofiaHash(), addUser(), CameraGroup, CameraUser, changePassword() (+7 more)

### Community 91 - "alarms.ts"
Cohesion: 0.21
Nodes (11): ALARM_CONFIGS, ALARM_SERVER_PORT, EVENT_LABELS, extractMessages(), forwardAlarm(), handleAlarm(), log, MAX_BUFFER (+3 more)

### Community 92 - "withSpan"
Cohesion: 0.13
Nodes (20): withSpan(), checkCameraInterfaces(), summarySchema, SUPPORT_SENDERS, watchSupportTickets(), ChatCompletionResponse, chatJson(), MessageContent (+12 more)

### Community 93 - "transcriber.ts"
Cohesion: 0.22
Nodes (11): Microphone, Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript() (+3 more)

### Community 94 - "NearbyBusMap.test.tsx"
Cohesion: 0.18
Nodes (10): appended, created, fakeGoogle(), idleCallbacks, imported, markers, paths, point() (+2 more)

### Community 95 - "DeviceService"
Cohesion: 0.20
Nodes (3): DeviceCommand, getDevicesMacs(), DeviceService

### Community 96 - "cron.ts"
Cohesion: 0.09
Nodes (28): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, cacheRequests (+20 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, assistant:model, assistant:voices, build:web, camera:model, db:studio, db:sync, dev (+4 more)

### Community 99 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 102 - "public-render.tsx"
Cohesion: 0.05
Nodes (29): ensureCloudflareBypass(), ConfirmDialog(), ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmProvider(), ConfirmState, DEFAULT_STATE (+21 more)

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "server-metrics/index.tsx"
Cohesion: 0.09
Nodes (23): getServerMetricsEdenClient(), DiskUsage(), usageColor(), formatTime(), MemoryChart(), Point, formatTime(), NetworkChart() (+15 more)

### Community 105 - "SensorHistoryChart.tsx"
Cohesion: 0.42
Nodes (10): bucketCount(), downsample(), evenTicks(), formatTime(), makeTickFormatter(), tooltipStyle, DeviceHistoryChart(), Props (+2 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "ssh.test.ts"
Cohesion: 0.18
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 108 - "SensorCard/index.tsx"
Cohesion: 0.36
Nodes (6): batteryLabel(), formatHumidity(), formatTemperature(), SensorCard(), sensor(), r()

### Community 109 - "DatePicker.tsx"
Cohesion: 0.33
Nodes (9): DatePicker(), iso(), MONTHS, pad(), parse(), Props, show(), WEEKDAYS (+1 more)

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

### Community 120 - "tuya-tools.test.ts"
Cohesion: 0.18
Nodes (9): Preset, base, hidden, lamp, offline, ON, plug, preset (+1 more)

### Community 121 - "state.ts"
Cohesion: 0.13
Nodes (15): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, TuyaEventBus, tuyaEvents, DeviceState (+7 more)

### Community 122 - "train-status.test.ts"
Cohesion: 0.22
Nodes (6): ccrBody, cptmBody, fake, liaBody, ticBody, triviaBody

### Community 123 - "react"
Cohesion: 0.13
Nodes (19): Drawer(), Props, IconButton(), Props, SegmentedControl(), DAY_OPTIONS, EXTRA_LINES_KEY, ControlsTab() (+11 more)

### Community 124 - "wakeWord.ts"
Cohesion: 0.22
Nodes (10): isWakePhrase(), loadModel(), MODEL_URL, startWakeWord(), WAKE_COOLDOWN_MS, WAKE_PHRASES, WakeWordEngine, WASM_URL (+2 more)

### Community 125 - "speechStream.ts"
Cohesion: 0.43
Nodes (4): createSentencer(), ACTION_CLAIM, WRITE_TOOLS, run()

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
Cohesion: 0.21
Nodes (15): PortalVehicle, alongRoute(), decodePolyline(), findNearbyStops(), haversine(), rad(), SAT, SUN (+7 more)

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "cameras/service/settings.ts"
Cohesion: 0.12
Nodes (17): cameraDevices, cameraRecordings, camerasSchema, presetThumbnails, CameraSettingsInput, applyCameraSettings(), Config, ContinuousPtzCommand (+9 more)

### Community 133 - "train-status/model.ts"
Cohesion: 0.43
Nodes (5): TrainCompany, TrainLineData, TrainLineStatus, StatusCheck, StatusSegment

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.13
Nodes (18): AssistantMessage, MessageProps, assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, AssistantAction (+10 more)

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

### Community 143 - "chatStream.test.ts"
Cohesion: 0.33
Nodes (3): streamChat(), REPLY, sent

### Community 145 - "recorder.ts"
Cohesion: 0.12
Nodes (16): cameraLiveStream(), cameraSnapshot(), ensureGo2rtc(), RTSP_PORT, tracer, waitUntilReady(), writeConfig(), ensureRecorders() (+8 more)

### Community 155 - "useGlobalDrawer"
Cohesion: 0.11
Nodes (23): DashboardData, DEFAULT_STATE, GlobalDrawerContextValue, useGlobalDrawer(), getCronsEdenClient(), CronJob, CronListResponse, CronRunResponse (+15 more)

### Community 156 - "network.test.ts"
Cohesion: 0.06
Nodes (28): createFakeDb(), fake, sent, fake, spawnCalls, CABO, fake, found (+20 more)

### Community 157 - "train-status/service/checks.ts"
Cohesion: 0.26
Nodes (6): trainStatusRoutes, checkTrainLinesStatus(), FailureSummary, newestFirst(), TrainStatusService, buildSegments()

### Community 158 - "DeviceTab.test.tsx"
Cohesion: 0.12
Nodes (12): calls, frente, groups, imported, info, ITEMS, rebootReply, recordings (+4 more)

### Community 159 - "NowTab.tsx"
Cohesion: 0.26
Nodes (10): LegCard(), LINE_COLORS, TrainLineRow, BUS_STOP, defaultTrip(), NowData, Trip, LegStatus (+2 more)

### Community 160 - "discovery.ts"
Cohesion: 0.22
Nodes (10): discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer (+2 more)

### Community 161 - "permissions/service.test.ts"
Cohesion: 0.33
Nodes (3): { fakeDbResults, installFakeDb, resetFakeDb }, realAuth, user

### Community 163 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

### Community 164 - "microphone.ts"
Cohesion: 0.24
Nodes (10): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, openDevice(), openMicrophone() (+2 more)

### Community 165 - "getLogger"
Cohesion: 0.27
Nodes (8): getLogger(), authentikRoutes, loginFailedBody, generateMessage(), notifyGotify(), sendGotifyMessage(), gotify, sent

### Community 167 - "crons/index.ts"
Cohesion: 0.32
Nodes (4): jobRegistry, cronsRoutes, SCHEDULE_LABELS, CronSettingsService

### Community 169 - "detect.ts"
Cohesion: 0.15
Nodes (10): openvino-node, COCO_CLASSES, compile(), detectObjects(), extractFrames(), labelsAbove(), toTensorData(), tracer (+2 more)

## Knowledge Gaps
- **1204 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1199 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1525 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `instrumentFrontend.ts`, `@testing-library/react`, `tuya/component/DeviceDrawerContent/index.tsx`, `GlobalDrawerContext/index.tsx`, `transport/index.tsx`, `tplink/index.tsx`, `BusLines.test.tsx`, `package.json`, `VoiceAssistantContext/index.tsx`, `permissions/index.test.tsx`, `useGlobalDrawer`, `permissions/index.tsx`, `StatusHistory/index.tsx`, `voice-assistant/index.test.tsx`, `NowTab.tsx`, `ErrorBoundary.test.tsx`, `DeviceTab.test.tsx`, `LineSearch.test.tsx`, `Toast.tsx`, `motiva.ts`, `voice-assistant/index.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `NearbyBusMap.tsx`, `PlatformFormModal/index.tsx`, `nearby-bus/index.tsx`, `useToast`, `Topology/index.tsx`, `NetworkMap.tsx`, `MessageMarkdown.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `tuya-recharts.tsx`, `NearbyBusMap.test.tsx`, `public-render.tsx`, `server-metrics/index.tsx`, `SensorHistoryChart.tsx`, `SensorCard/index.tsx`, `DatePicker.tsx`?**
  _High betweenness centrality (0.257) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `sensors.ts`, `cameras/service/devices.ts`, `cameras/service/settings.ts`, `tuya/service/devices.ts`, `service/conversation.ts`, `routerTelemetry.ts`, `instrumentLogger.ts`, `birthday.test.ts`, `service/collect.ts`, `accounts.ts`, `package.json`, `service/index.ts`, `cameras/index.ts`, `authz.ts`, `state.ts`, `alarms.ts`, `train-status/service/checks.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Why does `@testing-library/react` connect `@testing-library/react` to `tuya/component/DeviceDrawerContent/index.tsx`, `GlobalDrawerContext/index.tsx`, `tplink/index.tsx`, `BusLines.test.tsx`, `package.json`, `permissions/index.test.tsx`, `StatusHistory/index.tsx`, `DeviceTab.test.tsx`, `voice-assistant/index.test.tsx`, `ErrorBoundary.test.tsx`, `LineSearch.test.tsx`, `voice-assistant/index.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `Topology/index.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `tuya-recharts.tsx`, `NearbyBusMap.test.tsx`, `public-render.tsx`, `SensorCard/index.tsx`, `react`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1204 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06830601092896176 - nodes in this community are weakly interconnected._
- **Should `train-status/service/fetchers/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14717741935483872 - nodes in this community are weakly interconnected._
- **Should `tuya/service/devices.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09309309309309309 - nodes in this community are weakly interconnected._