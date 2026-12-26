# Graph Report - integra  (2026-12-26)

## Corpus Check
- 582 files · ~300,371 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3832 nodes · 9328 edges · 176 communities (159 shown, 17 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 216 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b5bd3497`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- google/index.ts
- train-status/model.ts
- tuya/service/devices.ts
- audio.ts
- sourceMaps.ts
- mockTuyaFetch
- react
- @testing-library/react
- instrumentLogger.ts
- transport/index.tsx
- tplink/index.tsx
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
- MeContext.tsx
- handler.ts
- authz.ts
- tuya/index.test.ts
- recordings.ts
- GmailService
- permissions/index.tsx
- StatusHistory/index.tsx
- voice-assistant/index.test.tsx
- instrumentFrontend.ts
- router.ts
- withSpan
- db/tuya.ts
- agent.ts
- assistant/index.ts
- assistant/index.test.ts
- pulsar/client.ts
- sw.test.ts
- assistantRoutes
- openinference.ts
- service/collect.ts
- helpers/auth.ts
- service/client.ts
- cameras/service/devices.ts
- motiva.ts
- voice-assistant/index.tsx
- service/calendar.ts
- HistoryTab.tsx
- openapi.ts
- devDependencies
- permissions/index.ts
- cameras/index.ts
- deviceState.ts
- LiveVideo.test.tsx
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- service/images.ts
- birthday.test.ts
- tplink/index.ts
- StatusPlatformService
- NearbyBusMap.tsx
- Toast.tsx
- TuyaMessageSubscribeWebsocket
- pulsar/index.ts
- speaker.ts
- dvrip.ts
- server/index.ts
- service/index.ts
- frigate/index.test.ts
- routerTelemetry.ts
- nearby-bus/index.tsx
- useToast
- compilerOptions
- service/gmail.ts
- Topology/index.tsx
- NetworkMap.tsx
- nearby-bus/index.test.tsx
- Backend
- cloudflare/index.test.ts
- MessageMarkdown.tsx
- status-platform/index.test.tsx
- eta.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- SensorDrawerContent/index.test.tsx
- key
- Routes
- What You Must Do When Invoked
- tuya-fixtures.ts
- status-platform.test.ts
- jobs.test.ts
- transcriber.ts
- NearbyBusMap.test.tsx
- tuyaRoutes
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
- RecordingsList.tsx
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
- imageGeneration.ts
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
- tuya/index.test.tsx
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
- recorder.ts
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts
- frigate/index.tsx
- passwordCrypto.ts
- train-status.test.ts
- DeviceTab.test.tsx
- NowTab.tsx
- discovery.ts
- tuya-render.tsx
- agent.test.ts
- LineSearch.test.tsx
- microphone.ts
- authentik/index.ts
- ApplyPresetModal/index.test.tsx
- cronsRoutes
- listUserGrants
- detect.test.ts
- client-config/index.ts
- NowTab.test.tsx
- router.test.ts
- guardedRouteKeys
- drizzle-kit
- db/birthday.ts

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
- `Probe()` --calls--> `useMe()`  [EXTRACTED]
  test/public/components/me.test.tsx → public/components/MeContext.tsx
- `Bad()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx

## Import Cycles
- None detected.

## Communities (176 total, 17 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.06
Nodes (57): useConfirm(), CameraCard(), ControlsTab(), getCamerasEdenClient(), CameraDescription, DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight (+49 more)

### Community 1 - "google/index.ts"
Cohesion: 0.21
Nodes (12): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+4 more)

### Community 2 - "train-status/model.ts"
Cohesion: 0.14
Nodes (26): ProcessedTrainLine, TRAIN_LINES, TrainCompany, TrainLineData, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine (+18 more)

### Community 3 - "tuya/service/devices.ts"
Cohesion: 0.12
Nodes (17): DATA_CENTERS, getDeviceDetail(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice, TuyaCommand (+9 more)

### Community 4 - "audio.ts"
Cohesion: 0.10
Nodes (24): acquireElevenLabsSlot(), AudioService, DEFAULT_ELEVENLABS_MODEL, DEFAULT_TTS_MODEL, DEFAULT_VOICE, ELEVENLABS_API_URL, ELEVENLABS_OUTPUT_FORMAT, ELEVENLABS_RETRY_DELAYS_MS (+16 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.16
Nodes (20): main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log, multipartBody() (+12 more)

### Community 6 - "mockTuyaFetch"
Cohesion: 0.13
Nodes (11): Call, fail(), Handler, mockTuyaFetch(), LINKED, open(), LINKED, open() (+3 more)

### Community 7 - "react"
Cohesion: 0.10
Nodes (46): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), DeviceCard(), Props (+38 more)

### Community 8 - "@testing-library/react"
Cohesion: 0.04
Nodes (55): GlobalDrawerContext, DASHBOARD_LIST, @testing-library/react, ApiCall, fail(), Handler, Reply, useApi() (+47 more)

### Community 9 - "instrumentLogger.ts"
Cohesion: 0.11
Nodes (26): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, LogAttrs, logError(), logInfo(), setupLoggerProvider(), ALARM_CONFIGS, ALARM_SERVER_PORT (+18 more)

### Community 10 - "transport/index.tsx"
Cohesion: 0.10
Nodes (27): getTrainStatusEdenClient(), Card(), Props, STATUS_DOT, STATUS_LABEL, CardSkeleton(), HEALTHY_STATUSES, HistoryModal() (+19 more)

### Community 11 - "tplink/index.tsx"
Cohesion: 0.06
Nodes (47): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+39 more)

### Community 12 - "guard.ts"
Cohesion: 0.12
Nodes (41): zod, EmitStreamEvent, toDataUrl(), BirthdayRow, birthdayTools(), MONTHS, toView(), cronTools() (+33 more)

### Community 13 - "accounts.ts"
Cohesion: 0.18
Nodes (15): AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary, oauthCredentials(), redirectUri(), ALL_SCOPES (+7 more)

### Community 14 - "schema.ts"
Cohesion: 0.07
Nodes (36): cloudflare, drizzle-orm, bypassToken, cloudflare, cronJobSettings, crons, db, platforms (+28 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (36): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+28 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "camerasRoutes"
Cohesion: 0.11
Nodes (29): camerasRoutes, CameraInput, CameraPasswordInput, CameraUserInput, CameraUserUpdateInput, CameraDeviceService, redactSecrets(), sofiaHash() (+21 more)

### Community 18 - "safeEnvGet"
Cohesion: 0.17
Nodes (21): cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), frigateFetch(), frigateLiveStream() (+13 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.08
Nodes (37): CalendarEvent, checkTrainLinesAlarm(), MONITORED_LINE_CODES, ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow (+29 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+33 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.14
Nodes (20): streamChat(), AssistantImage, addUsage(), AssistantMessage, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS (+12 more)

### Community 22 - "MeContext.tsx"
Cohesion: 0.10
Nodes (23): Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, isAccessDenied(), PERMISSION_DENIED_MESSAGE (+15 more)

### Community 23 - "handler.ts"
Cohesion: 0.08
Nodes (12): TuyaStatusEntry, cloudStatusToSwitchState(), HistoryService, fullStatusByDevice, handleDeviceReport(), handleOnlineChange(), handlePulsarMessage(), handleSensorReport() (+4 more)

### Community 24 - "authz.ts"
Cohesion: 0.07
Nodes (41): jobRegistry, SCHEDULE_LABELS, meRoutes, ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER (+33 more)

### Community 25 - "tuya/index.test.ts"
Cohesion: 0.07
Nodes (30): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, createTuyaDb(), installFakeDb(), resetFakeDb(), devices() (+22 more)

### Community 26 - "recordings.ts"
Cohesion: 0.11
Nodes (24): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+16 more)

### Community 27 - "GmailService"
Cohesion: 0.17
Nodes (7): googleRoutes, cleanAccessCodeEmails(), destinationFor(), extractPayslips(), findHeader(), GmailService, summarize()

### Community 28 - "permissions/index.tsx"
Cohesion: 0.06
Nodes (44): DashboardData, DEFAULT_STATE, GlobalDrawerContextValue, useGlobalDrawer(), getBirthdayEdenClient(), EventFormModal(), EventFormValues, birthdayDashboard (+36 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "voice-assistant/index.test.tsx"
Cohesion: 0.03
Nodes (55): sse(), controlledStream(), FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeVoskClient, FakeWorkletNode (+47 more)

### Community 31 - "instrumentFrontend.ts"
Cohesion: 0.06
Nodes (36): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+28 more)

### Community 32 - "router.ts"
Cohesion: 0.08
Nodes (46): logWarn(), getCircuitBreakerState(), recordError(), recordSuccess(), shouldThrottle(), normalizeMac(), addDHCPEntry(), addFirewallRule() (+38 more)

### Community 33 - "withSpan"
Cohesion: 0.11
Nodes (19): openvino-node, headerAttributes(), instrumentGaxios(), patch(), recordBody(), serializeBody(), recordSpanError(), withSpan() (+11 more)

### Community 34 - "db/tuya.ts"
Cohesion: 0.22
Nodes (8): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors

### Community 35 - "agent.ts"
Cohesion: 0.09
Nodes (23): createSentencer(), @openrouter/agent, AssistantAgent, buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage, log (+15 more)

### Community 36 - "assistant/index.ts"
Cohesion: 0.09
Nodes (23): ChatRequestBody, log, VOSK_MODEL_FILE, voskAssetRoutes, AssistantConfig, AssistantSettings, ChatBody, ChatReply (+15 more)

### Community 37 - "assistant/index.test.ts"
Cohesion: 0.08
Nodes (20): FakeRecognizer, label(), row, spies, cal, spies, spies, makeContext() (+12 more)

### Community 38 - "pulsar/client.ts"
Cohesion: 0.16
Nodes (20): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+12 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "assistantRoutes"
Cohesion: 0.14
Nodes (10): StoredImage, assistantRoutes, toChatRequest(), toSummary(), buildInput(), ChatRequest, ConversationService, titleFrom() (+2 more)

### Community 41 - "openinference.ts"
Cohesion: 0.10
Nodes (42): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, httpClientDuration, asArray(), asNumber() (+34 more)

### Community 42 - "service/collect.ts"
Cohesion: 0.08
Nodes (28): DiskSnapshot, serverMetrics, serverMetricsSnapshots, serverMetricsSpeedtestSnapshots, serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), DiscoSchema (+20 more)

### Community 43 - "helpers/auth.ts"
Cohesion: 0.10
Nodes (12): authzTestOverride, installTestAuthz(), TEST_USER, saved, url(), envKeys, prev, realSettings (+4 more)

### Community 44 - "service/client.ts"
Cohesion: 0.11
Nodes (20): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClient, TpLinkClientOptions, tracer, withSpan(), aesDecrypt() (+12 more)

### Community 45 - "cameras/service/devices.ts"
Cohesion: 0.14
Nodes (16): NetworkSettingsInput, ipToHex(), blockedUntil, cameraReplied(), CONFIG_ITEMS, configPatcher(), connect(), inFlight (+8 more)

### Community 46 - "motiva.ts"
Cohesion: 0.12
Nodes (25): getMotivaTrilhosEdenClient(), eta(), LineDiagram(), shortName(), STATUS_STYLE, motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS (+17 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.05
Nodes (45): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+37 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.13
Nodes (20): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy(), BRAZILIAN_HOLIDAYS_CALENDAR_ID (+12 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.12
Nodes (19): CatalogEvent, Clip, dayLabel(), dayRange(), DaySummary, getJson(), HistoryTab(), hourOf() (+11 more)

### Community 50 - "openapi.ts"
Cohesion: 0.15
Nodes (14): author, email, name, url, description, displayName, license, name (+6 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "permissions/index.ts"
Cohesion: 0.22
Nodes (14): LAST_MANAGER, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, createRouteGrant(), deleteResourceGrant(), deleteRouteGrant() (+6 more)

### Community 53 - "cameras/index.ts"
Cohesion: 0.10
Nodes (31): cameraCall(), cameraBody, cameraPasswordBody, cameraSettingsBody, cameraUserBody, cameraUserUpdateBody, catalogFileQuery, eventsQuery (+23 more)

### Community 54 - "deviceState.ts"
Cohesion: 0.18
Nodes (19): clamp(), hexToRgb(), hsvToRgb(), rgbToHex(), rgbToHsv(), WorkMode, CloudCodes, CloudDeviceCommand (+11 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.16
Nodes (20): DEVICE_AS_SENSOR, grantCreatorOrRollback(), SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery (+12 more)

### Community 58 - "service/images.ts"
Cohesion: 0.15
Nodes (12): log, sweepAssistantImages(), IMAGE_EXTENSIONS, IMAGE_ROUTE, IMAGE_URL_TTL_SECONDS, MAX_IMAGE_BYTES, ORPHAN_GRACE_MS, S3_ATTRS (+4 more)

### Community 59 - "birthday.test.ts"
Cohesion: 0.20
Nodes (9): birthdayRoutes, NOT_FOUND, sendBirthdayMessage(), EventBody, BirthdayService, buildBirthdayMessage(), fake, gotify (+1 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.08
Nodes (15): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+7 more)

### Community 61 - "StatusPlatformService"
Cohesion: 0.22
Nodes (7): statusPlatformRoutes, checkPlatformsStatus(), historyQuery, PlatformBody, latestChecksSubquery(), newestFirst(), StatusPlatformService

### Community 62 - "NearbyBusMap.tsx"
Cohesion: 0.20
Nodes (17): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+9 more)

### Community 63 - "Toast.tsx"
Cohesion: 0.14
Nodes (23): Props, IconButton(), typeClasses, typeIcons, DAY_OPTIONS, EXTRA_LINES_KEY, getStatusPlatformEdenClient(), Card() (+15 more)

### Community 64 - "TuyaMessageSubscribeWebsocket"
Cohesion: 0.16
Nodes (4): TuyaMessageSubscribeWebsocket, recordEvent(), startConnectionSpan(), startTuyaPulsar()

### Community 65 - "pulsar/index.ts"
Cohesion: 0.09
Nodes (21): instrumentDb(), parseStatement(), runTraced(), traceQuery(), cacheRequests, cronDuration, cronRuns, dbDuration (+13 more)

### Community 66 - "speaker.ts"
Cohesion: 0.42
Nodes (8): createSpeech(), loadSpeech(), outputContext(), playChime(), playWaiting(), speak(), Speaking, Speech

### Community 67 - "dvrip.ts"
Cohesion: 0.12
Nodes (20): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_NO_FILE (+12 more)

### Community 68 - "server/index.ts"
Cohesion: 0.26
Nodes (8): elysia, @elysia/static, builtAssets(), app, devOverrideWarning, server, cloudflareRoutes, CloudflareRules

### Community 69 - "service/index.ts"
Cohesion: 0.17
Nodes (16): Catalog, GrantStatus, log, ResourceGrantResult, ResourceGrantRow, ResourceGrantView, ResourceOption, RouteGrantResult (+8 more)

### Community 70 - "frigate/index.test.ts"
Cohesion: 0.19
Nodes (5): env, FakeWebSocket, get(), login, sent

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.12
Nodes (25): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions, elysiaOtel, appResource (+17 more)

### Community 72 - "nearby-bus/index.tsx"
Cohesion: 0.12
Nodes (28): BusLines(), LineCard(), money(), savedExtraLines(), getNearbyBusEdenClient(), EmtuTab(), etaLabel(), FALLBACK_LINE_COLOR (+20 more)

### Community 73 - "useToast"
Cohesion: 0.13
Nodes (30): Toast, ToastAction, ToastContext, ToastContextValue, ToastType, useToast(), getTuyaEdenClient(), ApplyPresetModal() (+22 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "service/gmail.ts"
Cohesion: 0.13
Nodes (15): RFC-2047, googleapis, buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader(), SendInput (+7 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.10
Nodes (24): buildTopology(), hexOnly(), join(), shortConnection(), Topology, TopologyDevice, TopologyEdge, TopologyKind (+16 more)

### Community 77 - "NetworkMap.tsx"
Cohesion: 0.09
Nodes (33): along(), Dir, dist(), DOT_R, ends(), Entry, Label, labelFor() (+25 more)

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "cloudflare/index.test.ts"
Cohesion: 0.20
Nodes (8): checkIfIsValid, cloudflareRoutes, createToken, FakeRules, inativateToken, Jar, realService, restoreAuthz

### Community 81 - "MessageMarkdown.tsx"
Cohesion: 0.33
Nodes (5): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, react-markdown, remark-gfm

### Community 82 - "status-platform/index.test.tsx"
Cohesion: 0.11
Nodes (14): malformed(), calls, Cfg, resourceOptions, routeOptions, users, calls, history() (+6 more)

### Community 83 - "eta.ts"
Cohesion: 0.10
Nodes (37): nearbyBusRoutes, Arrival, CATALOG_URL, DayType, DEFAULT_SPEED_KMH, LINE_CODE, MAX_ARRIVALS, NEARBY_BUS_LINES (+29 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.07
Nodes (19): fakeRecharts(), history, realRecharts, speedtest, calls, devices(), iface(), online (+11 more)

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "SensorDrawerContent/index.test.tsx"
Cohesion: 0.27
Nodes (6): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts()

### Community 87 - "key"
Cohesion: 0.17
Nodes (8): ws, key(), encrypt(), FakeWebSocket, installFakeWs(), frame(), make(), frame()

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "tuya-fixtures.ts"
Cohesion: 0.19
Nodes (10): btn(), device(), state(), r(), setup(), snap, last(), Over (+2 more)

### Community 91 - "status-platform.test.ts"
Cohesion: 0.15
Nodes (8): buildSegments(), StatusCheck, StatusSegment, makeFakeDb(), fake, fake, fake, platform

### Community 92 - "jobs.test.ts"
Cohesion: 0.11
Nodes (16): Classification, classificationSchema, PAYSLIP_SENDERS, ChatCompletionResponse, MessageContent, runSshCommand(), tracer, writeSshFile() (+8 more)

### Community 93 - "transcriber.ts"
Cohesion: 0.22
Nodes (11): Microphone, Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript() (+3 more)

### Community 94 - "NearbyBusMap.test.tsx"
Cohesion: 0.18
Nodes (10): appended, created, fakeGoogle(), idleCallbacks, imported, markers, paths, point() (+2 more)

### Community 95 - "tuyaRoutes"
Cohesion: 0.16
Nodes (5): tuyaRoutes, DeviceCommand, getDevicesMacs(), DeviceService, PresetService

### Community 96 - "cron.ts"
Cohesion: 0.12
Nodes (28): CronJobEntry, jobDefinitions, log, tracer, getLogger(), checkCameraInterfaces(), endOfTodayISO(), formatEventMessage() (+20 more)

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
Cohesion: 0.12
Nodes (17): ensureCloudflareBypass(), ConfirmDialog(), ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmProvider(), ConfirmState, DEFAULT_STATE (+9 more)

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

### Community 109 - "RecordingsList.tsx"
Cohesion: 0.15
Nodes (20): DatePicker(), iso(), MONTHS, pad(), parse(), Props, show(), WEEKDAYS (+12 more)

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
Cohesion: 0.20
Nodes (7): CABO, fake, found, registry, sent, store, WIFI

### Community 121 - "tuya-tools.test.ts"
Cohesion: 0.07
Nodes (29): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, TuyaEventBus, tuyaEvents, DeviceState (+21 more)

### Community 122 - "imageGeneration.ts"
Cohesion: 0.21
Nodes (7): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, bodies

### Community 123 - "EventsTab.tsx"
Cohesion: 0.28
Nodes (6): Drawer(), CatalogEvent, EventsTab(), when(), swipe(), touch()

### Community 124 - "wakeWord.ts"
Cohesion: 0.22
Nodes (10): isWakePhrase(), loadModel(), MODEL_URL, startWakeWord(), WAKE_COOLDOWN_MS, WAKE_PHRASES, WakeWordEngine, WASM_URL (+2 more)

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
Cohesion: 0.21
Nodes (15): PortalVehicle, alongRoute(), decodePolyline(), findNearbyStops(), haversine(), rad(), SAT, SUN (+7 more)

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "cameras/service/settings.ts"
Cohesion: 0.10
Nodes (22): cameraDevices, cameraRecordings, camerasSchema, presetThumbnails, CameraSettingsInput, applyCameraSettings(), captureThumbnail(), Config (+14 more)

### Community 133 - "tuya/index.test.tsx"
Cohesion: 0.15
Nodes (7): preset(), setup(), boot(), Data, full, intervalSpy, timers

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.11
Nodes (21): assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, auth, authResourceAction, authResourceGrants (+13 more)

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

### Community 145 - "recorder.ts"
Cohesion: 0.12
Nodes (16): cameraLiveStream(), cameraSnapshot(), ensureGo2rtc(), RTSP_PORT, tracer, waitUntilReady(), writeConfig(), ensureRecorders() (+8 more)

### Community 155 - "frigate/index.tsx"
Cohesion: 0.26
Nodes (8): Bar(), Content(), frigateDashboard, gb(), uptime(), Stats, useFrigateStats(), getFrigateEdenClient()

### Community 156 - "passwordCrypto.ts"
Cohesion: 0.07
Nodes (31): arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer(), uint8ArrayToHex(), createFakeDb(), deviceDir() (+23 more)

### Community 157 - "train-status.test.ts"
Cohesion: 0.13
Nodes (15): trainStatusRoutes, checkTrainLinesStatus(), FailureSummary, TrainLineStatus, newestFirst(), TrainStatusService, buildSegments(), StatusCheck (+7 more)

### Community 158 - "DeviceTab.test.tsx"
Cohesion: 0.09
Nodes (16): registerServiceWorker(), calls, frente, groups, imported, info, ITEMS, rebootReply (+8 more)

### Community 159 - "NowTab.tsx"
Cohesion: 0.26
Nodes (10): LegCard(), LINE_COLORS, TrainLineRow, BUS_STOP, defaultTrip(), NowData, Trip, LegStatus (+2 more)

### Community 160 - "discovery.ts"
Cohesion: 0.22
Nodes (10): discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer (+2 more)

### Community 161 - "tuya-render.tsx"
Cohesion: 0.36
Nodes (7): field(), renderTuya(), setup(), type(), setup(), setup(), type()

### Community 162 - "agent.test.ts"
Cohesion: 0.18
Nodes (5): FakeOpenRouter, Message, requests, RunnableTool, spies

### Community 163 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

### Community 164 - "microphone.ts"
Cohesion: 0.24
Nodes (10): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, openDevice(), openMicrophone() (+2 more)

### Community 165 - "authentik/index.ts"
Cohesion: 0.36
Nodes (5): authentikRoutes, loginFailedBody, generateMessage(), gotify, sent

### Community 166 - "ApplyPresetModal/index.test.tsx"
Cohesion: 0.28
Nodes (5): pick(), d(), devices, order(), devices

### Community 167 - "cronsRoutes"
Cohesion: 0.29
Nodes (5): isEnabled(), registerCrons(), tracedCronJob(), cronsRoutes, CronSettingsService

### Community 168 - "listUserGrants"
Cohesion: 0.29
Nodes (8): createResourceGrant(), listResourceGrantRows(), listRouteGrantRows(), listUserGrants(), loadCatalog(), resourceView(), sourceFor(), usesFrigate()

### Community 170 - "client-config/index.ts"
Cohesion: 0.48
Nodes (5): version, ClientConfig, clientConfigRoutes, getClientConfig(), RUM_ENV

### Community 171 - "NowTab.test.tsx"
Cohesion: 0.38
Nodes (6): base(), calls, legs, line(), r, stop()

### Community 172 - "router.test.ts"
Cohesion: 0.47
Nodes (5): baseHandlers(), fake, MAC(), queueDb(), wanRow

### Community 173 - "guardedRouteKeys"
Cohesion: 0.40
Nodes (5): managerUserIds(), routeStatus(), runAuthzStartupChecks(), guardedRouteKeys(), isRegistryEmpty()

## Knowledge Gaps
- **1203 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1198 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1524 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `tuya/index.test.tsx`, `mockTuyaFetch`, `@testing-library/react`, `transport/index.tsx`, `tplink/index.tsx`, `BusLines.test.tsx`, `package.json`, `VoiceAssistantContext/index.tsx`, `MeContext.tsx`, `frigate/index.tsx`, `permissions/index.tsx`, `StatusHistory/index.tsx`, `voice-assistant/index.test.tsx`, `NowTab.tsx`, `instrumentFrontend.ts`, `tuya-render.tsx`, `DeviceTab.test.tsx`, `LineSearch.test.tsx`, `ApplyPresetModal/index.test.tsx`, `NowTab.test.tsx`, `motiva.ts`, `voice-assistant/index.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `NearbyBusMap.tsx`, `Toast.tsx`, `nearby-bus/index.tsx`, `useToast`, `Topology/index.tsx`, `NetworkMap.tsx`, `nearby-bus/index.test.tsx`, `MessageMarkdown.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `SensorDrawerContent/index.test.tsx`, `tuya-fixtures.ts`, `NearbyBusMap.test.tsx`, `public-render.tsx`, `server-metrics/index.tsx`, `SensorHistoryChart.tsx`, `SensorCard/index.tsx`, `RecordingsList.tsx`, `EventsTab.tsx`?**
  _High betweenness centrality (0.257) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `tuya/service/devices.ts`, `cameras/service/settings.ts`, `service/index.ts`, `service/conversation.ts`, `instrumentLogger.ts`, `service/collect.ts`, `cameras/service/devices.ts`, `accounts.ts`, `package.json`, `cameras/index.ts`, `authz.ts`, `tuya-tools.test.ts`, `birthday.test.ts`, `train-status.test.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Why does `@testing-library/react` connect `@testing-library/react` to `tuya/index.test.tsx`, `mockTuyaFetch`, `react`, `tplink/index.tsx`, `BusLines.test.tsx`, `package.json`, `MeContext.tsx`, `StatusHistory/index.tsx`, `voice-assistant/index.test.tsx`, `instrumentFrontend.ts`, `DeviceTab.test.tsx`, `tuya-render.tsx`, `LineSearch.test.tsx`, `ApplyPresetModal/index.test.tsx`, `NowTab.test.tsx`, `voice-assistant/index.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `Topology/index.tsx`, `nearby-bus/index.test.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `SensorDrawerContent/index.test.tsx`, `tuya-fixtures.ts`, `NearbyBusMap.test.tsx`, `public-render.tsx`, `SensorCard/index.tsx`, `EventsTab.tsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1203 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05712050078247261 - nodes in this community are weakly interconnected._
- **Should `train-status/model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14444444444444443 - nodes in this community are weakly interconnected._
- **Should `tuya/service/devices.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12333333333333334 - nodes in this community are weakly interconnected._