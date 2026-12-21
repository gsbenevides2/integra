# Graph Report - integra  (2026-12-21)

## Corpus Check
- 563 files · ~282,910 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3665 nodes · 8948 edges · 177 communities (162 shown, 15 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 208 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a4c6a587`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- eta.test.ts
- train-status/model.ts
- SettingsModal.test.tsx
- permissions/index.tsx
- sourceMaps.ts
- @testing-library/react
- PresetForm/index.tsx
- dash-api.ts
- deviceState.ts
- nearby-bus/index.tsx
- useToast
- guard.ts
- accounts.ts
- schema.ts
- package.json
- status-platform/service/fetchers/index.ts
- cameras/service/settings.ts
- safeEnvGet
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
- provider.test.tsx
- Toast.tsx
- router.ts
- TuyaMessageSubscribeWebsocket
- voice-assistant/index.test.tsx
- audio.ts
- assistant/index.ts
- tuya-tools.test.ts
- network.ts
- sw.test.ts
- assistantRoutes
- openinference.ts
- withSpan
- helpers/auth.ts
- TpLinkClient
- describe.ts
- motiva.ts
- voice-assistant/index.tsx
- service/calendar.ts
- HistoryTab.tsx
- elysia
- devDependencies
- service/index.ts
- assistant/index.test.ts
- key
- LiveVideo.test.tsx
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- nearby-bus/model.ts
- service/client.ts
- tplink/index.ts
- service/collect.ts
- NearbyBusMap.tsx
- status-platform/index.tsx
- pulsar/client.ts
- syncSettings
- NowTab.tsx
- dvrip.ts
- instrumentLogger.ts
- DeviceTab.test.tsx
- instrumentFrontend.ts
- instrumentHttpServer.ts
- server/index.test.ts
- routerTelemetry.ts
- compilerOptions
- ErrorBoundary.test.tsx
- Topology/index.tsx
- NetworkMap.tsx
- nearby-bus/index.test.tsx
- Backend
- pulsar/index.ts
- TypedText.tsx
- FakeAudioContext
- tplink/index.test.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- status-platform/index.test.tsx
- cron.test.ts
- Routes
- What You Must Do When Invoked
- recordSpanError
- PresetPanel.test.tsx
- jobs.test.ts
- transcriber.ts
- train-status/index.test.tsx
- cloud/client.ts
- cron.ts
- Ciclo de uma rodada
- scripts
- train-status/index.tsx
- stacking.test.ts
- MeContext.tsx
- Triggers
- SensorHistoryChart.tsx
- server/index.ts
- Flow
- ssh.test.ts
- platforms.ts
- camerasRoutes
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- handler.ts
- NearbyBusMap.test.tsx
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- train-status.test.ts
- state.ts
- google/index.ts
- tuya-recharts.tsx
- microphone.ts
- CameraPage/index.test.tsx
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- authentik/index.ts
- Integra
- cameras/index.ts
- frigate/index.tsx
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- birthday.test.ts
- wakeWord.ts
- watch.sh
- instrumentDb.ts
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts
- speaker.ts
- cameras/service/devices.ts
- SensorCard/index.tsx
- service/gmail.ts
- tplink/index.tsx
- DatePicker.tsx
- speechStream.ts
- agent.ts
- LineSearch.test.tsx
- window
- db/auth.ts
- ResourceType
- crons/index.ts
- BusLines.test.tsx
- NowTab.test.tsx
- VoiceAssistantContext/audio.test.ts
- LineDiagram.test.tsx
- BusLines.tsx
- react
- router.test.ts
- chatStream.test.ts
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
- `Ask()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx
- `Bad1()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx
- `Probe()` --calls--> `useMe()`  [EXTRACTED]
  test/public/components/me.test.tsx → public/components/MeContext.tsx
- `Bad()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `Trigger()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx

## Import Cycles
- None detected.

## Communities (177 total, 15 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.10
Nodes (38): useConfirm(), getCamerasEdenClient(), CameraDescription, cameras(), DeviceTab(), Dialog, DIALOG_TITLES, ImportButton() (+30 more)

### Community 1 - "eta.test.ts"
Cohesion: 0.18
Nodes (15): PortalVehicle, alongRoute(), decodePolyline(), findNearbyStops(), haversine(), rad(), SAT, SUN (+7 more)

### Community 2 - "train-status/model.ts"
Cohesion: 0.14
Nodes (26): ProcessedTrainLine, TRAIN_LINES, TrainCompany, TrainLineData, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine (+18 more)

### Community 3 - "SettingsModal.test.tsx"
Cohesion: 0.15
Nodes (13): Me, ME_FIXTURE, renderWithMe(), Providers(), renderProvider(), renderApp(), ALLOWED, calls (+5 more)

### Community 4 - "permissions/index.tsx"
Cohesion: 0.10
Nodes (23): Content(), initialsOf(), useMe(), getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants (+15 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.15
Nodes (21): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+13 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.11
Nodes (28): @testing-library/react, Call, fail(), Handler, mockTuyaFetch(), btn(), device(), field() (+20 more)

### Community 7 - "PresetForm/index.tsx"
Cohesion: 0.10
Nodes (44): Props, RingPicker(), Props, Slider(), Props, DeviceCard(), Props, Props (+36 more)

### Community 8 - "dash-api.ts"
Cohesion: 0.06
Nodes (33): ApiCall, fail(), Handler, Reply, useApi(), renderWithProviders(), calls, rows (+25 more)

### Community 9 - "deviceState.ts"
Cohesion: 0.17
Nodes (20): clamp(), hexToRgb(), hsvToRgb(), rgbToHex(), rgbToHsv(), WorkMode, CloudCodes, CloudDeviceCommand (+12 more)

### Community 10 - "nearby-bus/index.tsx"
Cohesion: 0.15
Nodes (22): LineCard(), money(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), lineColor(), placeName(), streetName() (+14 more)

### Community 11 - "useToast"
Cohesion: 0.12
Nodes (33): useToast(), useFrigateStats(), getFrigateEdenClient(), getTuyaEdenClient(), ApplyPresetModal(), ControlsTab(), LABELS, sameFeatures() (+25 more)

### Community 12 - "guard.ts"
Cohesion: 0.14
Nodes (33): zod, EmitStreamEvent, BirthdayRow, MONTHS, cronTools(), detailValue(), findByName(), guardedTool() (+25 more)

### Community 13 - "accounts.ts"
Cohesion: 0.12
Nodes (20): google, googleAccounts, defaultAccount(), requireScope(), googleRoutes, AccountRow, clientFromRow(), GoogleAccountClient (+12 more)

### Community 14 - "schema.ts"
Cohesion: 0.06
Nodes (43): cloudflare, drizzle-orm, bypassToken, cloudflare, cronJobSettings, crons, db, tplink (+35 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (35): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+27 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "cameras/service/settings.ts"
Cohesion: 0.11
Nodes (27): CameraSettingsInput, cameraReplied(), configPatcher(), connect(), redactSecrets(), DvripClient, DvripError, session() (+19 more)

### Community 18 - "safeEnvGet"
Cohesion: 0.16
Nodes (22): cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), cameraSnapshot(), frigateFetch() (+14 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (35): checkTrainLinesAlarm(), ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey(), buildAlarmMessage() (+27 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+32 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.14
Nodes (20): streamChat(), AssistantImage, addUsage(), AssistantMessage, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS (+12 more)

### Community 22 - "voice.ts"
Cohesion: 0.15
Nodes (8): FakePort, FakeVoskClient, FakeWorkletNode, installVoiceFakes(), Listener, realMediaDevices, StreamedReply, voice

### Community 23 - "tuyaRoutes"
Cohesion: 0.09
Nodes (6): grantCreatorOrRollback(), tuyaRoutes, PresetService, handleSensorReport(), SensorService, revokeResourceGrants()

### Community 24 - "authz.ts"
Cohesion: 0.07
Nodes (36): ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER, AUTH_USERNAME_HEADER, authz, AUTHZ_PLUGIN_NAME (+28 more)

### Community 25 - "tuya-db.ts"
Cohesion: 0.13
Nodes (17): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, chain, fakeDbCalls, fakeDbResults, installFakeDb() (+9 more)

### Community 26 - "recordings.ts"
Cohesion: 0.12
Nodes (22): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+14 more)

### Community 27 - "GmailService"
Cohesion: 0.15
Nodes (11): gmailTools(), resolveLabel(), cleanAccessCodeEmails(), Classification, classificationSchema, destinationFor(), extractPayslips(), PAYSLIP_SENDERS (+3 more)

### Community 28 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.06
Nodes (46): DASHBOARD_LIST, DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, GlobalDrawerProvider(), useGlobalDrawer(), getBirthdayEdenClient() (+38 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 31 - "Toast.tsx"
Cohesion: 0.09
Nodes (24): ensureCloudflareBypass(), ConfirmDialog(), ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmProvider(), ConfirmState, DEFAULT_STATE (+16 more)

### Community 32 - "router.ts"
Cohesion: 0.09
Nodes (38): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached() (+30 more)

### Community 34 - "voice-assistant/index.test.tsx"
Cohesion: 0.11
Nodes (16): ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER, conversations, deleteReply (+8 more)

### Community 35 - "audio.ts"
Cohesion: 0.10
Nodes (24): acquireElevenLabsSlot(), AudioService, DEFAULT_ELEVENLABS_MODEL, DEFAULT_TTS_MODEL, DEFAULT_VOICE, ELEVENLABS_API_URL, ELEVENLABS_OUTPUT_FORMAT, ELEVENLABS_RETRY_DELAYS_MS (+16 more)

### Community 36 - "assistant/index.ts"
Cohesion: 0.10
Nodes (28): ChatRequestBody, log, toSummary(), VOSK_MODEL_FILE, AssistantConfig, ChatBody, ChatReply, ConversationDetail (+20 more)

### Community 37 - "tuya-tools.test.ts"
Cohesion: 0.06
Nodes (28): Preset, trash(), FakeOpenRouter, Message, requests, RunnableTool, spies, row (+20 more)

### Community 38 - "network.ts"
Cohesion: 0.12
Nodes (19): discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer (+11 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "assistantRoutes"
Cohesion: 0.12
Nodes (9): StoredImage, assistantRoutes, toChatRequest(), AssistantSettings, ConversationService, titleFrom(), ImageStorage, prefixOf() (+1 more)

### Community 41 - "openinference.ts"
Cohesion: 0.10
Nodes (42): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, httpClientDuration, asArray(), asNumber() (+34 more)

### Community 42 - "withSpan"
Cohesion: 0.12
Nodes (13): withSpan(), DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, runSshCommand() (+5 more)

### Community 43 - "helpers/auth.ts"
Cohesion: 0.07
Nodes (20): authzTestOverride, installTestAuthz(), TEST_USER, job(), seen, checkIfIsValid, cloudflareRoutes, createToken (+12 more)

### Community 44 - "TpLinkClient"
Cohesion: 0.24
Nodes (4): TpLinkClient, withSpan(), getRouterClient(), getStatus()

### Community 45 - "describe.ts"
Cohesion: 0.14
Nodes (16): DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items, LOG_TYPES (+8 more)

### Community 46 - "motiva.ts"
Cohesion: 0.13
Nodes (24): eta(), LineDiagram(), shortName(), STATUS_STYLE, motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse (+16 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.08
Nodes (35): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+27 more)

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

### Community 52 - "service/index.ts"
Cohesion: 0.10
Nodes (39): LAST_MANAGER, meRoutes, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, createResourceGrant(), createRouteGrant() (+31 more)

### Community 53 - "assistant/index.test.ts"
Cohesion: 0.14
Nodes (8): call(), send(), spies, env, FakeWebSocket, get(), login, sent

### Community 54 - "key"
Cohesion: 0.17
Nodes (8): ws, key(), encrypt(), FakeWebSocket, installFakeWs(), frame(), make(), frame()

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.12
Nodes (21): DEVICE_AS_SENSOR, SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery, includeHiddenQuery (+13 more)

### Community 58 - "nearby-bus/model.ts"
Cohesion: 0.12
Nodes (31): nearbyBusRoutes, Arrival, CATALOG_URL, DayType, DEFAULT_SPEED_KMH, LINE_CODE, MAX_ARRIVALS, NEARBY_BUS_LINES (+23 more)

### Community 59 - "service/client.ts"
Cohesion: 0.18
Nodes (16): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClientOptions, tracer, aesDecrypt(), aesEncrypt(), md5Hex() (+8 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.11
Nodes (11): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+3 more)

### Community 61 - "service/collect.ts"
Cohesion: 0.07
Nodes (30): DiskUsage(), usageColor(), DiskSnapshot, serverMetrics, serverMetricsSnapshots, serverMetricsSpeedtestSnapshots, serverMetricsRoutes, collectServerMetrics() (+22 more)

### Community 62 - "NearbyBusMap.tsx"
Cohesion: 0.20
Nodes (17): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+9 more)

### Community 63 - "status-platform/index.tsx"
Cohesion: 0.13
Nodes (21): Drawer(), Props, IconButton(), getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HistoryModal() (+13 more)

### Community 64 - "pulsar/client.ts"
Cohesion: 0.21
Nodes (15): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+7 more)

### Community 65 - "syncSettings"
Cohesion: 0.14
Nodes (14): cacheRequests, cronDuration, cronRuns, meter, pulsarEvents, CircuitBreakerState, CONFIG, errorStates (+6 more)

### Community 66 - "NowTab.tsx"
Cohesion: 0.19
Nodes (14): getMotivaTrilhosEdenClient(), LegCard(), LINE_COLORS, getNearbyBusEdenClient(), etaLabel(), TrainLineRow, BUS_STOP, defaultTrip() (+6 more)

### Community 67 - "dvrip.ts"
Cohesion: 0.08
Nodes (23): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_OK (+15 more)

### Community 68 - "instrumentLogger.ts"
Cohesion: 0.07
Nodes (35): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), getLogger() (+27 more)

### Community 69 - "DeviceTab.test.tsx"
Cohesion: 0.08
Nodes (15): pick(), d(), devices, order(), calls, devices, online, calls (+7 more)

### Community 70 - "instrumentFrontend.ts"
Cohesion: 0.20
Nodes (14): fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), APP_VERSION, @openobserve/browser-logs (+6 more)

### Community 71 - "instrumentHttpServer.ts"
Cohesion: 0.12
Nodes (18): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions, elysiaOtel, appResource (+10 more)

### Community 72 - "server/index.test.ts"
Cohesion: 0.12
Nodes (15): MANAGER_ROUTE_KEY, alarmServer, envKeys, gaxios, log, once, pulsar, realAlarms (+7 more)

### Community 73 - "routerTelemetry.ts"
Cohesion: 0.24
Nodes (12): buildSnapshotAttributes(), countDevicesByInterface(), getRouterTelemetryPipeline(), reportRouterSnapshot(), ROUTER_OTLP_ENDPOINT_ENV, ROUTER_OTLP_HEADERS_ENV, RouterTelemetryPipeline, RouterStatus (+4 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "ErrorBoundary.test.tsx"
Cohesion: 0.10
Nodes (16): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+8 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.10
Nodes (25): buildTopology(), findTuyaDevice(), hexOnly(), join(), shortConnection(), Topology, TopologyDevice, TopologyEdge (+17 more)

### Community 77 - "NetworkMap.tsx"
Cohesion: 0.14
Nodes (20): along(), dist(), Entry, LaidOutLine, layOut, onFlat(), Point, Stop (+12 more)

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "pulsar/index.ts"
Cohesion: 0.18
Nodes (12): logError(), TuyaRegionConfigEnum, CN, EU, IN, US, log, recordError() (+4 more)

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "FakeAudioContext"
Cohesion: 0.12
Nodes (6): controlledStream(), FakeAudioContext, FakeBufferSource, node(), holdChat(), holdChat()

### Community 83 - "tplink/index.test.ts"
Cohesion: 0.10
Nodes (16): createFakeDb(), fake, sent, fake, okClient, row, seenCreds, creds() (+8 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "status-platform/index.test.tsx"
Cohesion: 0.11
Nodes (15): malformed(), calls, Cfg, renderLoaded(), resourceOptions, routeOptions, users, calls (+7 more)

### Community 87 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "recordSpanError"
Cohesion: 0.21
Nodes (10): headerAttributes(), instrumentGaxios(), patch(), recordBody(), serializeBody(), recordSpanError(), cjs, classes (+2 more)

### Community 91 - "PresetPanel.test.tsx"
Cohesion: 0.15
Nodes (9): calls, linked, LIST, render(), restart, saved, send, thumb (+1 more)

### Community 92 - "jobs.test.ts"
Cohesion: 0.10
Nodes (19): googleapis, ChatCompletionResponse, MessageContent, chain, installDb(), real, restoreDb(), state (+11 more)

### Community 93 - "transcriber.ts"
Cohesion: 0.24
Nodes (10): Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript(), downsample() (+2 more)

### Community 94 - "train-status/index.test.tsx"
Cohesion: 0.16
Nodes (11): fakeRecharts(), history, realRecharts, speedtest, calls, history(), historyFn(), iso() (+3 more)

### Community 95 - "cloud/client.ts"
Cohesion: 0.10
Nodes (17): @tuya/tuya-connector-nodejs, DeviceCommand, DATA_CENTERS, getDeviceDetail(), getDevicesMacs(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands() (+9 more)

### Community 96 - "cron.ts"
Cohesion: 0.10
Nodes (28): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, endOfTodayISO() (+20 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, assistant:model, assistant:voices, build:web, db:studio, db:sync, dev, lint (+3 more)

### Community 99 - "train-status/index.tsx"
Cohesion: 0.17
Nodes (15): getTrainStatusEdenClient(), Card(), Props, STATUS_DOT, STATUS_LABEL, CardSkeleton(), HEALTHY_STATUSES, HistoryModal() (+7 more)

### Community 102 - "MeContext.tsx"
Cohesion: 0.23
Nodes (9): MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, isAccessDenied(), PERMISSION_DENIED_MESSAGE, PermissionDenied() (+1 more)

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "SensorHistoryChart.tsx"
Cohesion: 0.23
Nodes (16): formatTime(), isConnected(), Point, RouterStatusChart(), bucketCount(), downsample(), evenTicks(), formatTime() (+8 more)

### Community 105 - "server/index.ts"
Cohesion: 0.23
Nodes (8): @elysia/static, builtAssets(), app, devOverrideWarning, server, voskAssetRoutes, cloudflareRoutes, CloudflareRules

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "ssh.test.ts"
Cohesion: 0.18
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 108 - "platforms.ts"
Cohesion: 0.08
Nodes (23): platforms, platformStatusChecks, platformStatusEnum, platformTypeEnum, statusPlatform, statusPlatformRoutes, checkPlatformsStatus(), historyQuery (+15 more)

### Community 109 - "camerasRoutes"
Cohesion: 0.38
Nodes (3): camerasRoutes, CameraInput, CameraDeviceService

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

### Community 114 - "handler.ts"
Cohesion: 0.26
Nodes (9): TuyaStatusEntry, fullStatusByDevice, handleDeviceReport(), handleOnlineChange(), handlePulsarMessage(), mergedStatus(), PulsarMessage, tracer (+1 more)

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
Cohesion: 0.13
Nodes (15): trainStatusRoutes, checkTrainLinesStatus(), FailureSummary, TrainLineStatus, newestFirst(), TrainStatusService, buildSegments(), StatusCheck (+7 more)

### Community 121 - "state.ts"
Cohesion: 0.12
Nodes (16): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, TuyaEventBus, tuyaEvents, DeviceState (+8 more)

### Community 122 - "google/index.ts"
Cohesion: 0.29
Nodes (10): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+2 more)

### Community 123 - "tuya-recharts.tsx"
Cohesion: 0.27
Nodes (6): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts()

### Community 124 - "microphone.ts"
Cohesion: 0.24
Nodes (10): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, openDevice(), openMicrophone() (+2 more)

### Community 125 - "CameraPage/index.test.tsx"
Cohesion: 0.14
Nodes (6): NOT_LINKED, state, last(), Over, ring(), setup()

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

### Community 132 - "cameras/index.ts"
Cohesion: 0.33
Nodes (9): cameraCall(), cameraBody, cameraSettingsBody, formatBody, networkSettingsBody, presetBody, recordingFileQuery, recordingPrepareBody (+1 more)

### Community 133 - "frigate/index.tsx"
Cohesion: 0.24
Nodes (6): Bar(), Content(), gb(), uptime(), Stats, stats

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.15
Nodes (14): assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, Conversation, LIST_LIMIT, MAX_HISTORY_MESSAGES (+6 more)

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

### Community 142 - "birthday.test.ts"
Cohesion: 0.15
Nodes (14): birthday, birthdayEvents, birthdayTools(), toView(), birthdayRoutes, NOT_FOUND, sendBirthdayMessage(), daysInMonth() (+6 more)

### Community 143 - "wakeWord.ts"
Cohesion: 0.20
Nodes (11): Microphone, isWakePhrase(), loadModel(), MODEL_URL, startWakeWord(), WAKE_COOLDOWN_MS, WAKE_PHRASES, WakeWordEngine (+3 more)

### Community 145 - "instrumentDb.ts"
Cohesion: 0.29
Nodes (7): instrumentDb(), parseStatement(), runTraced(), traceQuery(), dbDuration, makeClient(), makeQuery()

### Community 155 - "speaker.ts"
Cohesion: 0.42
Nodes (8): createSpeech(), loadSpeech(), outputContext(), playChime(), playWaiting(), speak(), Speaking, Speech

### Community 156 - "cameras/service/devices.ts"
Cohesion: 0.15
Nodes (16): cameraDevices, camerasSchema, presetThumbnails, NetworkSettingsInput, ipToHex(), blockedUntil, CONFIG_ITEMS, inFlight (+8 more)

### Community 157 - "SensorCard/index.tsx"
Cohesion: 0.36
Nodes (6): batteryLabel(), formatHumidity(), formatTemperature(), SensorCard(), sensor(), r()

### Community 158 - "service/gmail.ts"
Cohesion: 0.32
Nodes (7): RFC-2047, buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader(), SendInput

### Community 159 - "tplink/index.tsx"
Cohesion: 0.09
Nodes (41): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+33 more)

### Community 160 - "DatePicker.tsx"
Cohesion: 0.39
Nodes (8): DatePicker(), iso(), MONTHS, pad(), parse(), Props, show(), WEEKDAYS

### Community 161 - "speechStream.ts"
Cohesion: 0.43
Nodes (4): createSentencer(), ACTION_CLAIM, WRITE_TOOLS, run()

### Community 162 - "agent.ts"
Cohesion: 0.10
Nodes (24): @openrouter/agent, logWarn(), AssistantUsage, AssistantAgent, buildInput(), buildInstructions(), DEFAULT_MODEL, guardActionClaims() (+16 more)

### Community 163 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

### Community 164 - "window"
Cohesion: 0.33
Nodes (4): registerServiceWorker(), nav, original, window()

### Community 165 - "db/auth.ts"
Cohesion: 0.29
Nodes (6): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers

### Community 166 - "ResourceType"
Cohesion: 0.47
Nodes (6): Catalog, ResourceGrantRow, ResourceGrantView, ResourceOption, ResourceAction, ResourceType

### Community 167 - "crons/index.ts"
Cohesion: 0.32
Nodes (4): jobRegistry, cronsRoutes, SCHEDULE_LABELS, CronSettingsService

### Community 168 - "BusLines.test.tsx"
Cohesion: 0.52
Nodes (6): calls, catalog, defaults(), lookup(), overview(), reply

### Community 169 - "NowTab.test.tsx"
Cohesion: 0.38
Nodes (6): base(), calls, legs, line(), r, stop()

### Community 170 - "VoiceAssistantContext/audio.test.ts"
Cohesion: 0.40
Nodes (5): FAKE_SAMPLE_RATE, calls, flush(), sttReply, until()

### Community 171 - "LineDiagram.test.tsx"
Cohesion: 0.47
Nodes (5): calls, lines(), r, reset(), st()

### Community 172 - "BusLines.tsx"
Cohesion: 0.11
Nodes (21): Props, SegmentedControl(), BusLines(), DAY_OPTIONS, EXTRA_LINES_KEY, savedExtraLines(), EmtuTab(), cellStyle() (+13 more)

### Community 173 - "react"
Cohesion: 0.09
Nodes (14): formatTime(), Latest, SpeedtestLatest(), DeviceHistoryChart(), formatTime(), HistoryEntry, CONNECTION_LABEL, RouterStatus (+6 more)

### Community 174 - "router.test.ts"
Cohesion: 0.47
Nodes (5): baseHandlers(), fake, MAC(), queueDb(), wanRow

## Knowledge Gaps
- **1142 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1137 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1451 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `SettingsModal.test.tsx`, `permissions/index.tsx`, `frigate/index.tsx`, `@testing-library/react`, `PresetForm/index.tsx`, `dash-api.ts`, `nearby-bus/index.tsx`, `useToast`, `package.json`, `VoiceAssistantContext/index.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `SensorCard/index.tsx`, `Toast.tsx`, `DatePicker.tsx`, `tplink/index.tsx`, `provider.test.tsx`, `LineSearch.test.tsx`, `voice-assistant/index.test.tsx`, `BusLines.test.tsx`, `NowTab.test.tsx`, `LineDiagram.test.tsx`, `BusLines.tsx`, `motiva.ts`, `voice-assistant/index.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `service/collect.ts`, `NearbyBusMap.tsx`, `status-platform/index.tsx`, `NowTab.tsx`, `DeviceTab.test.tsx`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `NetworkMap.tsx`, `nearby-bus/index.test.tsx`, `TypedText.tsx`, `tplink/index.test.tsx`, `status-platform/index.test.tsx`, `PresetPanel.test.tsx`, `train-status/index.test.tsx`, `train-status/index.tsx`, `MeContext.tsx`, `SensorHistoryChart.tsx`, `NearbyBusMap.test.tsx`, `tuya-recharts.tsx`, `CameraPage/index.test.tsx`?**
  _High betweenness centrality (0.224) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `authentik/index.ts`, `cameras/index.ts`, `birthday.test.ts`, `package.json`, `safeEnvGet`, `GmailService`, `agent.ts`, `assistant/index.ts`, `tuya-tools.test.ts`, `crons/index.ts`, `motiva.ts`, `service/calendar.ts`, `service/index.ts`, `tuya/index.ts`, `nearby-bus/model.ts`, `tplink/index.ts`, `service/collect.ts`, `status-platform/index.tsx`, `jobs.test.ts`, `cron.ts`, `server/index.ts`, `train-status.test.ts`, `google/index.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `instrumentLogger.ts`, `network.ts`, `service/conversation.ts`, `routerTelemetry.ts`, `platforms.ts`, `accounts.ts`, `birthday.test.ts`, `package.json`, `cameras/service/settings.ts`, `service/index.ts`, `train-status.test.ts`, `state.ts`, `cameras/service/devices.ts`, `service/collect.ts`, `authz.ts`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1142 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09595959595959595 - nodes in this community are weakly interconnected._
- **Should `train-status/model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14444444444444443 - nodes in this community are weakly interconnected._
- **Should `permissions/index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10256410256410256 - nodes in this community are weakly interconnected._