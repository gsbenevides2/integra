# Graph Report - integra  (2026-12-26)

## Corpus Check
- 582 files · ~298,762 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3827 nodes · 9320 edges · 158 communities (144 shown, 14 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 216 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f419a605`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- google/index.ts
- train-status/model.ts
- MeContext.tsx
- permissions/index.tsx
- sourceMaps.ts
- @testing-library/react
- PresetForm/index.tsx
- dash-api.ts
- catalog.ts
- train-status/index.tsx
- useToast
- guard.ts
- accounts.ts
- schema.ts
- package.json
- status-platform/service/fetchers/index.ts
- camerasRoutes
- safeEnvGet
- service/alarm.ts
- dependencies
- VoiceAssistantContext/index.tsx
- voice.ts
- tuyaRoutes
- authz.ts
- tuya/index.test.ts
- recordings.ts
- service/gmail.ts
- GlobalDrawerContext/index.tsx
- StatusHistory/index.tsx
- voice-assistant/index.test.tsx
- ErrorBoundary.test.tsx
- router.ts
- audio.ts
- sensors.ts
- agent.ts
- assistant/index.ts
- assistant/index.test.ts
- agent.test.ts
- sw.test.ts
- assistantRoutes
- openinference.ts
- cron.ts
- helpers/auth.ts
- service/client.ts
- users.ts
- motiva.ts
- react
- service/calendar.ts
- HistoryTab.tsx
- openapi.ts
- devDependencies
- service/index.ts
- cameras/index.ts
- TrainStatusService
- LiveVideo.test.tsx
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- emtu.ts
- birthday.test.ts
- tplink/index.ts
- ServerMetricsService
- NearbyBusMap.tsx
- Toast.tsx
- pulsar/index.ts
- logWarn
- renderWithProviders
- withSpan
- server/index.ts
- server-metrics.test.ts
- frigate/index.test.ts
- routerTelemetry.ts
- NowTab.tsx
- tuya/index.tsx
- compilerOptions
- google-services.test.ts
- Topology/index.tsx
- NetworkMap.tsx
- nearby-bus/index.test.tsx
- Backend
- provider.test.tsx
- TypedText.tsx
- status-platform/index.test.tsx
- eta.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- tuya/index.test.tsx
- transport/index.tsx
- Routes
- What You Must Do When Invoked
- instrumentFrontend.ts
- train-status/index.test.tsx
- gotify.ts
- transcriber.ts
- NearbyBusMap.test.tsx
- tuya/service/devices.ts
- cache.ts
- Ciclo de uma rodada
- scripts
- FakeAudioContext
- stacking.test.ts
- useConfirm
- Triggers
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
- network.test.ts
- tuya-tools.test.ts
- image-tools.test.ts
- microphone.ts
- instrumentLogger.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- eta.test.ts
- Integra
- cameras/service/settings.ts
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- BusLines.test.tsx
- NowTab.test.tsx
- watch.sh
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
- public-render.tsx
- BusLines.tsx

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

## Communities (158 total, 14 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.05
Nodes (68): CameraCard(), ControlsTab(), getCamerasEdenClient(), CameraDescription, DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera() (+60 more)

### Community 1 - "google/index.ts"
Cohesion: 0.21
Nodes (12): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+4 more)

### Community 2 - "train-status/model.ts"
Cohesion: 0.13
Nodes (28): happy-dom, MONITORED_LINE_CODES, ProcessedTrainLine, TRAIN_LINES, TrainCompany, TrainLineData, CCRResponse, fetchCCRLines() (+20 more)

### Community 3 - "MeContext.tsx"
Cohesion: 0.11
Nodes (21): Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, isAccessDenied(), PERMISSION_DENIED_MESSAGE (+13 more)

### Community 4 - "permissions/index.tsx"
Cohesion: 0.11
Nodes (20): getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants, isResourceFullyGranted(), KIND_LABELS, matchesSearch() (+12 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.16
Nodes (20): main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log, multipartBody() (+12 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.07
Nodes (38): @testing-library/react, pick(), Call, fail(), Handler, mockTuyaFetch(), btn(), device() (+30 more)

### Community 7 - "PresetForm/index.tsx"
Cohesion: 0.10
Nodes (41): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), DeviceCard(), LampControls() (+33 more)

### Community 8 - "dash-api.ts"
Cohesion: 0.06
Nodes (33): ApiCall, fail(), Handler, Reply, useApi(), calls, rows, submit() (+25 more)

### Community 9 - "catalog.ts"
Cohesion: 0.10
Nodes (29): openvino-node, logError(), catalogAllSegments(), catalogDeviceSegments(), catalogOne(), detectMotion(), enforceRetention(), log (+21 more)

### Community 10 - "train-status/index.tsx"
Cohesion: 0.12
Nodes (21): getMotivaTrilhosEdenClient(), eta(), LineDiagram(), shortName(), STATUS_STYLE, getTrainStatusEdenClient(), Card(), Props (+13 more)

### Community 11 - "useToast"
Cohesion: 0.07
Nodes (39): Option, Props, Select(), useToast(), getTplinkEdenClient(), Device, DeviceDrawerContent(), EditDeviceForm() (+31 more)

### Community 12 - "guard.ts"
Cohesion: 0.10
Nodes (41): zod, OPENINFERENCE_SPAN_KIND, EmitStreamEvent, FAREWELL, FAREWELL_OR_FILLER, FAREWELL_PHRASES, FILLERS, isFarewell() (+33 more)

### Community 13 - "accounts.ts"
Cohesion: 0.14
Nodes (20): google, googleAccounts, requireScope(), ToolError, googleRoutes, AccountRow, clientFromRow(), GoogleAccountClient (+12 more)

### Community 14 - "schema.ts"
Cohesion: 0.06
Nodes (47): DiskUsage(), usageColor(), drizzle-orm, bypassToken, cloudflare, cronJobSettings, crons, db (+39 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (37): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, trustedDependencies, type (+29 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "camerasRoutes"
Cohesion: 0.14
Nodes (16): camerasRoutes, CameraInput, CameraDeviceService, cameraReplied(), configPatcher(), connect(), redactSecrets(), DvripClient (+8 more)

### Community 18 - "safeEnvGet"
Cohesion: 0.15
Nodes (23): node-ssh, cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), frigateFetch() (+15 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (35): checkTrainLinesAlarm(), ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey(), buildAlarmMessage() (+27 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+33 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.10
Nodes (33): AssistantImage, addUsage(), AssistantMessage, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE (+25 more)

### Community 22 - "voice.ts"
Cohesion: 0.10
Nodes (14): FAKE_SAMPLE_RATE, FakePort, FakeRecognizer, FakeVoskClient, FakeWorkletNode, installVoiceFakes(), Listener, realMediaDevices (+6 more)

### Community 23 - "tuyaRoutes"
Cohesion: 0.10
Nodes (4): tuyaRoutes, PresetService, handleSensorReport(), SensorService

### Community 24 - "authz.ts"
Cohesion: 0.06
Nodes (49): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers, meRoutes, grantCreatorOrRollback() (+41 more)

### Community 25 - "tuya/index.test.ts"
Cohesion: 0.07
Nodes (28): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, createTuyaDb(), installFakeDb(), resetFakeDb(), edit (+20 more)

### Community 26 - "recordings.ts"
Cohesion: 0.12
Nodes (22): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+14 more)

### Community 27 - "service/gmail.ts"
Cohesion: 0.11
Nodes (16): RFC-2047, defaultAccount(), gmailTools(), resolveLabel(), cleanAccessCodeEmails(), destinationFor(), extractPayslips(), buildRawMessage() (+8 more)

### Community 28 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.07
Nodes (39): DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, useGlobalDrawer(), DASHBOARD_LIST, GlobalDrawerProvider(), getCronsEdenClient() (+31 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "voice-assistant/index.test.tsx"
Cohesion: 0.09
Nodes (19): controlledStream(), holdChat(), ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER (+11 more)

### Community 31 - "ErrorBoundary.test.tsx"
Cohesion: 0.10
Nodes (16): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+8 more)

### Community 32 - "router.ts"
Cohesion: 0.09
Nodes (39): normalizeMac(), addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices() (+31 more)

### Community 33 - "audio.ts"
Cohesion: 0.10
Nodes (24): acquireElevenLabsSlot(), AudioService, DEFAULT_ELEVENLABS_MODEL, DEFAULT_TTS_MODEL, DEFAULT_VOICE, ELEVENLABS_API_URL, ELEVENLABS_OUTPUT_FORMAT, ELEVENLABS_RETRY_DELAYS_MS (+16 more)

### Community 34 - "sensors.ts"
Cohesion: 0.13
Nodes (14): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+6 more)

### Community 35 - "agent.ts"
Cohesion: 0.11
Nodes (17): @openrouter/agent, AssistantSettings, AssistantAgent, buildInput(), buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage (+9 more)

### Community 36 - "assistant/index.ts"
Cohesion: 0.10
Nodes (27): ChatRequestBody, log, toSummary(), VOSK_MODEL_FILE, voskAssetRoutes, AssistantConfig, ChatBody, ChatReply (+19 more)

### Community 37 - "assistant/index.test.ts"
Cohesion: 0.10
Nodes (17): trash(), row, spies, cal, spies, spies, makeContext(), provideEnv() (+9 more)

### Community 38 - "agent.test.ts"
Cohesion: 0.18
Nodes (5): FakeOpenRouter, Message, requests, RunnableTool, spies

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "assistantRoutes"
Cohesion: 0.17
Nodes (7): StoredImage, assistantRoutes, toChatRequest(), ChatRequest, ConversationService, ImageStorage, prefixOf()

### Community 41 - "openinference.ts"
Cohesion: 0.06
Nodes (58): instrumentDb(), parseStatement(), runTraced(), traceQuery(), headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody() (+50 more)

### Community 42 - "cron.ts"
Cohesion: 0.09
Nodes (20): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, CronSettingsService (+12 more)

### Community 43 - "helpers/auth.ts"
Cohesion: 0.07
Nodes (20): authzTestOverride, installTestAuthz(), TEST_USER, saved, url(), checkIfIsValid, cloudflareRoutes, createToken (+12 more)

### Community 44 - "service/client.ts"
Cohesion: 0.11
Nodes (20): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClient, TpLinkClientOptions, tracer, withSpan(), aesDecrypt() (+12 more)

### Community 45 - "users.ts"
Cohesion: 0.22
Nodes (15): CameraPasswordInput, CameraUserInput, CameraUserUpdateInput, DvripError, sofiaHash(), addUser(), CameraGroup, CameraUser (+7 more)

### Community 46 - "motiva.ts"
Cohesion: 0.13
Nodes (25): LegCard(), LINE_COLORS, NowData, motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse, COMMUTE_LEGS (+17 more)

### Community 47 - "react"
Cohesion: 0.06
Nodes (45): Drawer(), Props, ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES (+37 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.14
Nodes (20): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy(), BRAZILIAN_HOLIDAYS_CALENDAR_ID (+12 more)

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
Cohesion: 0.09
Nodes (42): MANAGER_ROUTE_KEY, LAST_MANAGER, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, Catalog, createResourceGrant() (+34 more)

### Community 53 - "cameras/index.ts"
Cohesion: 0.12
Nodes (29): cameraCall(), cameraBody, cameraPasswordBody, cameraSettingsBody, cameraUserBody, cameraUserUpdateBody, catalogFileQuery, eventsQuery (+21 more)

### Community 54 - "TrainStatusService"
Cohesion: 0.22
Nodes (5): checkTrainLinesStatus(), FailureSummary, newestFirst(), TrainStatusService, buildSegments()

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.12
Nodes (29): DEVICE_AS_SENSOR, SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery, includeHiddenQuery (+21 more)

### Community 58 - "emtu.ts"
Cohesion: 0.21
Nodes (11): CATALOG_URL, DayType, NEARBY_BUS_LINES, cache, fetchPortalLine(), fillBlankTables(), parseTimetable(), sitePage() (+3 more)

### Community 59 - "birthday.test.ts"
Cohesion: 0.15
Nodes (13): birthday, birthdayEvents, birthdayTools(), toView(), birthdayRoutes, NOT_FOUND, sendBirthdayMessage(), EventBody (+5 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.09
Nodes (15): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+7 more)

### Community 61 - "ServerMetricsService"
Cohesion: 0.26
Nodes (4): serverMetricsRoutes, parseUnitValue(), ServerMetricsService, runSshCommand()

### Community 62 - "NearbyBusMap.tsx"
Cohesion: 0.23
Nodes (15): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+7 more)

### Community 63 - "Toast.tsx"
Cohesion: 0.13
Nodes (24): IconButton(), typeClasses, typeIcons, Toast, ToastAction, ToastContext, ToastContextValue, ToastType (+16 more)

### Community 64 - "pulsar/index.ts"
Cohesion: 0.06
Nodes (37): crypto-js, ws, key(), IConfig, LoggerLevel, TuyaMessageSubscribeWebsocket, getTuyaEnvConfig(), IEnvConfig (+29 more)

### Community 65 - "logWarn"
Cohesion: 0.13
Nodes (16): logWarn(), cacheRequests, cronDuration, cronRuns, meter, pulsarEvents, runGuarded(), CircuitBreakerState (+8 more)

### Community 66 - "renderWithProviders"
Cohesion: 0.09
Nodes (18): Providers(), renderWithProviders(), render(), calls, camera, interval, LIST, prepare() (+10 more)

### Community 67 - "withSpan"
Cohesion: 0.07
Nodes (36): withSpan(), NetworkSettingsInput, ipToHex(), blockedUntil, CONFIG_ITEMS, inFlight, LOGIN_BLOCK_MS, tracer (+28 more)

### Community 68 - "server/index.ts"
Cohesion: 0.14
Nodes (16): elysia, @elysia/static, builtAssets(), jobRegistry, app, devOverrideWarning, server, cloudflareRoutes (+8 more)

### Community 69 - "server-metrics.test.ts"
Cohesion: 0.06
Nodes (30): DiscoSchema, historyQuery, MemoriaSchema, RedeSchema, SistemaStatus, SistemaStatusSchema, CloudflareSpeedtestResult, measureDownloadMbps() (+22 more)

### Community 70 - "frigate/index.test.ts"
Cohesion: 0.19
Nodes (5): env, FakeWebSocket, get(), login, sent

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.11
Nodes (27): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions, elysiaOtel, appResource (+19 more)

### Community 72 - "NowTab.tsx"
Cohesion: 0.16
Nodes (20): getNearbyBusEdenClient(), etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), lineColor(), streetName(), Arrival (+12 more)

### Community 73 - "tuya/index.tsx"
Cohesion: 0.10
Nodes (42): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+34 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "google-services.test.ts"
Cohesion: 0.21
Nodes (8): googleapis, createGoogleDb(), real, env, { installDb, restoreDb, state }, auth, { installDb, restoreDb }, spies

### Community 76 - "Topology/index.tsx"
Cohesion: 0.10
Nodes (24): buildTopology(), hexOnly(), join(), shortConnection(), Topology, TopologyDevice, TopologyEdge, TopologyKind (+16 more)

### Community 77 - "NetworkMap.tsx"
Cohesion: 0.08
Nodes (34): along(), Dir, dist(), DOT_R, ends(), Entry, Label, labelFor() (+26 more)

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "status-platform/index.test.tsx"
Cohesion: 0.11
Nodes (15): malformed(), calls, Cfg, renderLoaded(), resourceOptions, routeOptions, users, calls (+7 more)

### Community 83 - "eta.ts"
Cohesion: 0.16
Nodes (24): Arrival, DEFAULT_SPEED_KMH, LINE_CODE, MAX_ARRIVALS, PortalLine, PortalRoute, PortalStop, PortalVehicle (+16 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "tuya/index.test.tsx"
Cohesion: 0.13
Nodes (10): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts(), Data, full (+2 more)

### Community 87 - "transport/index.tsx"
Cohesion: 0.15
Nodes (14): EmtuTab(), cellStyle(), FailureHistory(), Heatmap(), HeatmapProps, percent(), PERIODS, CONTENT (+6 more)

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "instrumentFrontend.ts"
Cohesion: 0.16
Nodes (18): Content(), initialsOf(), useMe(), fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds (+10 more)

### Community 91 - "train-status/index.test.tsx"
Cohesion: 0.16
Nodes (11): fakeRecharts(), history, realRecharts, speedtest, calls, history(), historyFn(), iso() (+3 more)

### Community 92 - "gotify.ts"
Cohesion: 0.09
Nodes (24): authentikRoutes, loginFailedBody, generateMessage(), Classification, classificationSchema, PAYSLIP_SENDERS, summarySchema, SUPPORT_SENDERS (+16 more)

### Community 93 - "transcriber.ts"
Cohesion: 0.24
Nodes (10): Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript(), downsample() (+2 more)

### Community 94 - "NearbyBusMap.test.tsx"
Cohesion: 0.18
Nodes (10): appended, created, fakeGoogle(), idleCallbacks, imported, markers, paths, point() (+2 more)

### Community 95 - "tuya/service/devices.ts"
Cohesion: 0.08
Nodes (30): DeviceCommand, DATA_CENTERS, getDeviceDetail(), getDevicesMacs(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands(), tuya (+22 more)

### Community 96 - "cache.ts"
Cohesion: 0.18
Nodes (16): checkCameraInterfaces(), endOfTodayISO(), formatEventMessage(), formatSaoPaulo(), getPending(), NON_EVENTS, PendingReminder, scheduleCalendarMessages() (+8 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, assistant:model, assistant:voices, build:web, camera:model, db:studio, db:sync, dev (+4 more)

### Community 99 - "FakeAudioContext"
Cohesion: 0.17
Nodes (3): FakeAudioContext, FakeBufferSource, node()

### Community 102 - "useConfirm"
Cohesion: 0.13
Nodes (21): ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmState, DEFAULT_STATE, useConfirm(), useConfirmState(), getBirthdayEdenClient() (+13 more)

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

### Community 108 - "SensorCard/index.tsx"
Cohesion: 0.36
Nodes (6): batteryLabel(), formatHumidity(), formatTemperature(), SensorCard(), sensor(), r()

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
Nodes (15): guardedRoutes(), alarmServer, envKeys, gaxios, log, once, pulsar, realAlarms (+7 more)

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
Cohesion: 0.09
Nodes (23): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, TuyaEventBus, tuyaEvents, DeviceState (+15 more)

### Community 122 - "image-tools.test.ts"
Cohesion: 0.11
Nodes (10): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, ModelTool, spies (+2 more)

### Community 124 - "microphone.ts"
Cohesion: 0.13
Nodes (19): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, Microphone, openDevice() (+11 more)

### Community 125 - "instrumentLogger.ts"
Cohesion: 0.07
Nodes (30): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), getLogger() (+22 more)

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
Cohesion: 0.23
Nodes (14): alongRoute(), decodePolyline(), findNearbyStops(), haversine(), rad(), SAT, SUN, WED (+6 more)

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "cameras/service/settings.ts"
Cohesion: 0.09
Nodes (26): cameraDevices, cameraRecordings, camerasSchema, presetThumbnails, CameraSettingsInput, applyCameraSettings(), Config, continuousPtz() (+18 more)

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.13
Nodes (17): assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, AssistantUsage, addUsage(), Conversation (+9 more)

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

### Community 143 - "NowTab.test.tsx"
Cohesion: 0.38
Nodes (6): base(), calls, legs, line(), r, stop()

### Community 156 - "passwordCrypto.ts"
Cohesion: 0.06
Nodes (35): arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer(), uint8ArrayToHex(), createFakeDb(), fake (+27 more)

### Community 157 - "train-status.test.ts"
Cohesion: 0.18
Nodes (9): TrainLineStatus, StatusCheck, StatusSegment, ccrBody, cptmBody, fake, liaBody, ticBody (+1 more)

### Community 158 - "DeviceTab.test.tsx"
Cohesion: 0.10
Nodes (15): registerServiceWorker(), calls, frente, groups, imported, info, ITEMS, rebootReply (+7 more)

### Community 159 - "chatStream.test.ts"
Cohesion: 0.33
Nodes (3): streamChat(), REPLY, sent

### Community 162 - "public-render.tsx"
Cohesion: 0.23
Nodes (6): ensureCloudflareBypass(), ConfirmDialog(), ConfirmProvider(), ToastContainer(), ToastProvider(), root

### Community 163 - "BusLines.tsx"
Cohesion: 0.14
Nodes (18): BusLines(), DAY_OPTIONS, EXTRA_LINES_KEY, LineCard(), money(), savedExtraLines(), placeName(), detail() (+10 more)

## Knowledge Gaps
- **1201 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1196 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1521 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `MeContext.tsx`, `permissions/index.tsx`, `@testing-library/react`, `PresetForm/index.tsx`, `dash-api.ts`, `train-status/index.tsx`, `useToast`, `schema.ts`, `package.json`, `BusLines.test.tsx`, `NowTab.test.tsx`, `VoiceAssistantContext/index.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `DeviceTab.test.tsx`, `ErrorBoundary.test.tsx`, `voice-assistant/index.test.tsx`, `public-render.tsx`, `BusLines.tsx`, `motiva.ts`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `NearbyBusMap.tsx`, `Toast.tsx`, `renderWithProviders`, `NowTab.tsx`, `tuya/index.tsx`, `Topology/index.tsx`, `NetworkMap.tsx`, `nearby-bus/index.test.tsx`, `provider.test.tsx`, `TypedText.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `tuya/index.test.tsx`, `transport/index.tsx`, `instrumentFrontend.ts`, `train-status/index.test.tsx`, `NearbyBusMap.test.tsx`, `useConfirm`, `SensorHistoryChart.tsx`, `useStickToBottom.test.tsx`, `SensorCard/index.tsx`, `DatePicker.tsx`?**
  _High betweenness centrality (0.247) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `sensors.ts`, `withSpan`, `cameras/service/settings.ts`, `service/conversation.ts`, `catalog.ts`, `accounts.ts`, `package.json`, `service/index.ts`, `cameras/index.ts`, `authz.ts`, `tuya-tools.test.ts`, `birthday.test.ts`, `instrumentLogger.ts`, `tuya/service/devices.ts`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `google/index.ts`, `accounts.ts`, `schema.ts`, `package.json`, `safeEnvGet`, `agent.ts`, `assistant/index.ts`, `motiva.ts`, `service/calendar.ts`, `service/index.ts`, `cameras/index.ts`, `tuya/index.ts`, `birthday.test.ts`, `tplink/index.ts`, `Toast.tsx`, `server/index.ts`, `server-metrics.test.ts`, `google-services.test.ts`, `gotify.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1201 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04733893557422969 - nodes in this community are weakly interconnected._
- **Should `train-status/model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13229018492176386 - nodes in this community are weakly interconnected._
- **Should `MeContext.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10591133004926108 - nodes in this community are weakly interconnected._