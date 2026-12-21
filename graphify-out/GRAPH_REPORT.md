# Graph Report - integra  (2026-12-21)

## Corpus Check
- 559 files · ~279,483 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3638 nodes · 8888 edges · 178 communities (159 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 206 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1e57a2a9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- eta.test.ts
- train-status/service/fetchers/index.ts
- permissions/index.test.tsx
- permissions/index.tsx
- sourceMaps.ts
- react
- tuya/component/DeviceDrawerContent/index.tsx
- fail
- deviceState.ts
- nearby-bus/index.tsx
- tuya/index.tsx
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
- useToast
- StatusHistory/index.tsx
- provider.test.tsx
- Toast.tsx
- router.ts
- TuyaMessageSubscribeWebsocket
- voice-assistant/index.test.tsx
- jobs.test.ts
- assistant/index.ts
- helpers.ts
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
- openapi.ts
- devDependencies
- permissions/index.ts
- server/index.ts
- key
- LiveVideo.test.tsx
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- nearby-bus/model.ts
- safeEnvGet
- tplink/index.ts
- server/index.test.ts
- NearbyBusMap.tsx
- tuya-tools.test.ts
- pulsar/client.ts
- syncSettings
- frigate/index.test.ts
- dvrip.ts
- db/sync.ts
- emtu.ts
- instrumentFrontend.ts
- routerTelemetry.ts
- cameras/index.ts
- camerasRoutes
- compilerOptions
- ErrorBoundary.test.tsx
- Topology/index.tsx
- DeviceService
- nearby-bus/index.test.tsx
- Backend
- instrumentLogger.ts
- TypedText.tsx
- MeContext.tsx
- cameras/service/devices.test.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- cache.ts
- cron.test.ts
- Routes
- What You Must Do When Invoked
- FakeAudioContext
- microphone.ts
- google/index.test.ts
- transcriber.ts
- TuyaEventBus
- tuya/service/devices.ts
- cron.ts
- Ciclo de uma rodada
- scripts
- train-status/index.tsx
- stacking.test.ts
- NowTab.tsx
- Triggers
- SensorHistoryChart.tsx
- service/client.ts
- Flow
- ssh.test.ts
- conversation.test.ts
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
- train-status/service/checks.ts
- tuya/events.ts
- google/index.ts
- googleRoutes
- handler.ts
- cameras/service/devices.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- gotify.ts
- Integra
- train-status.test.ts
- window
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
- service/gmail.ts
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts
- instrumentDb.ts
- passwordCrypto.ts
- chatStream.test.ts
- cloudflare/index.test.ts
- tplink/index.tsx
- DatePicker.tsx
- train-status/model.ts
- agent.ts
- LineSearch.test.tsx
- router.test.ts
- cloudflareBypass.test.ts
- speaker.ts
- DiskUsage/index.tsx
- google.ts
- tools/calendar.ts
- speechStream.ts
- LineDiagram.tsx
- FailureHistory.tsx
- SpeedtestLatest/index.tsx
- HistoryService
- FakeRecognizer
- permissions/service.test.ts
- crons/service.test.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 165 edges
2. `useToast()` - 92 edges
3. `@testing-library/react` - 68 edges
4. `withSpan()` - 45 edges
5. `safeEnvGet()` - 40 edges
6. `fail()` - 37 edges
7. `tuyaRoutes` - 34 edges
8. `zod` - 33 edges
9. `Button()` - 33 edges
10. `useConfirm()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `Bad()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `Trigger()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `make()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/client.test.ts → server/modules/cameras/service/recordings.ts
- `mk()` --calls--> `TpLinkClient`  [EXTRACTED]
  test/server/modules/tplink/service/client.test.ts → server/modules/tplink/service/client.ts
- `Ask()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx

## Import Cycles
- None detected.

## Communities (178 total, 19 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.07
Nodes (49): getFrigateEdenClient(), ControlsTab(), LABELS, sameFeatures(), getCamerasEdenClient(), CameraDescription, cameras(), DeviceTab() (+41 more)

### Community 1 - "eta.test.ts"
Cohesion: 0.18
Nodes (15): PortalVehicle, alongRoute(), decodePolyline(), findNearbyStops(), haversine(), rad(), SAT, SUN (+7 more)

### Community 2 - "train-status/service/fetchers/index.ts"
Cohesion: 0.14
Nodes (25): happy-dom, ProcessedTrainLine, TRAIN_LINES, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine, fetchCPTMLines() (+17 more)

### Community 3 - "permissions/index.test.tsx"
Cohesion: 0.09
Nodes (20): Me, MeContext, @openobserve/browser-logs, ME_FIXTURE, renderWithMe(), Providers(), renderProvider(), Cfg (+12 more)

### Community 4 - "permissions/index.tsx"
Cohesion: 0.10
Nodes (21): initialsOf(), getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants, isResourceFullyGranted(), KIND_LABELS (+13 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.16
Nodes (20): main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log, multipartBody() (+12 more)

### Community 6 - "react"
Cohesion: 0.06
Nodes (49): CameraCard(), LiveVideo(), react, @testing-library/react, pick(), Call, fail(), Handler (+41 more)

### Community 7 - "tuya/component/DeviceDrawerContent/index.tsx"
Cohesion: 0.10
Nodes (45): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), Props, Switch() (+37 more)

### Community 8 - "fail"
Cohesion: 0.02
Nodes (92): TuyaDeviceDrawer(), ApiCall, fail(), fakeRecharts(), Handler, malformed(), Reply, useApi() (+84 more)

### Community 9 - "deviceState.ts"
Cohesion: 0.15
Nodes (22): clamp(), hexToRgb(), hsvToRgb(), rgbToHex(), rgbToHsv(), percentToRaw(), WORK_MODES, WorkMode (+14 more)

### Community 10 - "nearby-bus/index.tsx"
Cohesion: 0.15
Nodes (24): LineCard(), money(), getNearbyBusEdenClient(), etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), lineColor() (+16 more)

### Community 11 - "tuya/index.tsx"
Cohesion: 0.10
Nodes (35): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+27 more)

### Community 12 - "guard.ts"
Cohesion: 0.12
Nodes (40): zod, EmitStreamEvent, BirthdayRow, MONTHS, cronTools(), defaultAccount(), gmailTools(), requireScope() (+32 more)

### Community 13 - "accounts.ts"
Cohesion: 0.25
Nodes (12): AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountSummary, ALL_SCOPES, GOOGLE_SCOPES, GoogleScope, hasScopeGroup() (+4 more)

### Community 14 - "schema.ts"
Cohesion: 0.12
Nodes (19): cloudflare, drizzle-orm, bypassToken, cloudflare, cronJobSettings, crons, db, tplink (+11 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (35): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+27 more)

### Community 16 - "platforms.ts"
Cohesion: 0.06
Nodes (51): platforms, platformStatusChecks, platformStatusEnum, platformTypeEnum, statusPlatform, statusPlatformRoutes, checkPlatformsStatus(), FIXED_URL_PLATFORMS (+43 more)

### Community 17 - "cameras/service/settings.ts"
Cohesion: 0.10
Nodes (27): cameraDevices, camerasSchema, presetThumbnails, CameraSettingsInput, cameraReplied(), configPatcher(), connect(), redactSecrets() (+19 more)

### Community 18 - "service/index.ts"
Cohesion: 0.09
Nodes (33): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers, Catalog, GrantStatus (+25 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (35): checkTrainLinesAlarm(), ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey(), buildAlarmMessage() (+27 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+32 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.12
Nodes (20): AssistantImage, addUsage(), AssistantMessage, AssistantState, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS (+12 more)

### Community 22 - "voice.ts"
Cohesion: 0.12
Nodes (13): FAKE_SAMPLE_RATE, FakePort, FakeVoskClient, FakeWorkletNode, installVoiceFakes(), Listener, realMediaDevices, StreamedReply (+5 more)

### Community 23 - "tuyaRoutes"
Cohesion: 0.10
Nodes (6): grantCreatorOrRollback(), tuyaRoutes, PresetService, handleSensorReport(), SensorService, revokeResourceGrants()

### Community 24 - "authz.ts"
Cohesion: 0.07
Nodes (36): jobRegistry, SCHEDULE_LABELS, ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER, AUTH_USERNAME_HEADER (+28 more)

### Community 25 - "tuya-db.ts"
Cohesion: 0.17
Nodes (14): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, chain, fakeDbCalls, fakeDbResults, installFakeDb() (+6 more)

### Community 26 - "recordings.ts"
Cohesion: 0.13
Nodes (20): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+12 more)

### Community 27 - "GmailService"
Cohesion: 0.19
Nodes (5): cleanAccessCodeEmails(), extractPayslips(), findHeader(), GmailService, summarize()

### Community 28 - "useToast"
Cohesion: 0.06
Nodes (62): Content(), DASHBOARD_LIST, DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, GlobalDrawerProvider(), useGlobalDrawer() (+54 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 31 - "Toast.tsx"
Cohesion: 0.08
Nodes (32): ConfirmDialog(), ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmProvider(), ConfirmState, DEFAULT_STATE, useConfirm() (+24 more)

### Community 32 - "router.ts"
Cohesion: 0.09
Nodes (38): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached() (+30 more)

### Community 34 - "voice-assistant/index.test.tsx"
Cohesion: 0.09
Nodes (19): controlledStream(), holdChat(), ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER (+11 more)

### Community 35 - "jobs.test.ts"
Cohesion: 0.12
Nodes (14): node-ssh, Classification, classificationSchema, destinationFor(), PAYSLIP_SENDERS, tracer, writeSshFile(), chatCalls (+6 more)

### Community 36 - "assistant/index.ts"
Cohesion: 0.13
Nodes (19): ChatRequestBody, log, VOSK_MODEL_FILE, AssistantConfig, AssistantSettings, ChatBody, ChatReply, ConversationDetail (+11 more)

### Community 37 - "helpers.ts"
Cohesion: 0.07
Nodes (22): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, row, spies (+14 more)

### Community 38 - "network.ts"
Cohesion: 0.11
Nodes (20): tplinkDevices, discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE (+12 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "assistantRoutes"
Cohesion: 0.12
Nodes (13): StoredImage, assistantRoutes, toChatRequest(), toSummary(), ChatRequest, ConversationService, titleFrom(), ImageStorage (+5 more)

### Community 41 - "openinference.ts"
Cohesion: 0.05
Nodes (65): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, asArray(), asNumber(), asObject() (+57 more)

### Community 42 - "withSpan"
Cohesion: 0.11
Nodes (16): logInfo(), withSpan(), log, sweepAssistantImages(), buildInput(), IMAGE_EXTENSIONS, IMAGE_ROUTE, IMAGE_URL_TTL_SECONDS (+8 more)

### Community 43 - "helpers/auth.ts"
Cohesion: 0.11
Nodes (11): authzTestOverride, installTestAuthz(), saved, url(), envKeys, prev, realSettings, settings (+3 more)

### Community 44 - "TpLinkClient"
Cohesion: 0.24
Nodes (4): TpLinkClient, withSpan(), getRouterClient(), getStatus()

### Community 45 - "describe.ts"
Cohesion: 0.14
Nodes (16): DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items, LOG_TYPES (+8 more)

### Community 46 - "motiva.ts"
Cohesion: 0.16
Nodes (20): motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse, COMMUTE_LEGS, CommuteLeg, LineDepartures, MotivaLine (+12 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.06
Nodes (37): ASSISTANT_PAGE_ID, useVoiceAssistant(), Orb(), STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY, toolActivity(), DELAYS_MS (+29 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.15
Nodes (14): BRAZILIAN_HOLIDAYS_CALENDAR_ID, Calendar, CalendarEvent, CalendarService, clampResults(), EventInput, EventQuery, formatEvent() (+6 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (18): dayLabel(), dayRange(), DaySummary, FrigateEvent, getJson(), HistoryTab(), hourOf(), unix() (+10 more)

### Community 50 - "openapi.ts"
Cohesion: 0.13
Nodes (18): author, email, name, url, description, displayName, license, name (+10 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "permissions/index.ts"
Cohesion: 0.17
Nodes (20): LAST_MANAGER, meRoutes, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, createResourceGrant(), createRouteGrant() (+12 more)

### Community 53 - "server/index.ts"
Cohesion: 0.16
Nodes (11): elysia, @elysia/static, builtAssets(), app, devOverrideWarning, server, voskAssetRoutes, cloudflareRoutes (+3 more)

### Community 54 - "key"
Cohesion: 0.18
Nodes (9): ws, key(), encrypt(), FakeWebSocket, installFakeWs(), frame(), make(), frame() (+1 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.14
Nodes (19): DEVICE_AS_SENSOR, SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery, includeHiddenQuery (+11 more)

### Community 58 - "nearby-bus/model.ts"
Cohesion: 0.18
Nodes (21): Arrival, DayType, DEFAULT_SPEED_KMH, MAX_ARRIVALS, NearbyStop, PortalLine, PortalRoute, PortalStop (+13 more)

### Community 59 - "safeEnvGet"
Cohesion: 0.15
Nodes (22): cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), frigateFetch(), frigateLiveStream() (+14 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.09
Nodes (15): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+7 more)

### Community 61 - "server/index.test.ts"
Cohesion: 0.12
Nodes (16): MANAGER_ROUTE_KEY, guardedRoutes(), alarmServer, envKeys, gaxios, log, once, pulsar (+8 more)

### Community 62 - "NearbyBusMap.tsx"
Cohesion: 0.20
Nodes (17): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+9 more)

### Community 63 - "tuya-tools.test.ts"
Cohesion: 0.08
Nodes (24): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+16 more)

### Community 64 - "pulsar/client.ts"
Cohesion: 0.16
Nodes (20): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+12 more)

### Community 65 - "syncSettings"
Cohesion: 0.14
Nodes (14): cacheRequests, cronDuration, cronRuns, httpClientDuration, meter, CircuitBreakerState, CONFIG, errorStates (+6 more)

### Community 66 - "frigate/index.test.ts"
Cohesion: 0.19
Nodes (5): env, FakeWebSocket, get(), login, sent

### Community 67 - "dvrip.ts"
Cohesion: 0.11
Nodes (24): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_OK (+16 more)

### Community 68 - "db/sync.ts"
Cohesion: 0.19
Nodes (9): DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), database, error, log (+1 more)

### Community 69 - "emtu.ts"
Cohesion: 0.23
Nodes (10): nearbyBusRoutes, CATALOG_URL, LINE_CODE, NEARBY_BUS_LINES, cache, fetchAllLines(), fetchLineCatalog(), fetchPortalLine() (+2 more)

### Community 70 - "instrumentFrontend.ts"
Cohesion: 0.15
Nodes (16): fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), RUM_SERVICE_NAME, APP_VERSION (+8 more)

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.11
Nodes (27): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions, tplinkSettings, appResource (+19 more)

### Community 72 - "cameras/index.ts"
Cohesion: 0.23
Nodes (10): cameraBody, cameraSettingsBody, formatBody, networkSettingsBody, presetBody, recordingFileQuery, recordingPrepareBody, recordingsQuery (+2 more)

### Community 73 - "camerasRoutes"
Cohesion: 0.22
Nodes (8): cameraCall(), camerasRoutes, CameraInput, NetworkSettingsInput, CameraDeviceService, recordingPath(), serveFile(), presetThumbnail()

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "ErrorBoundary.test.tsx"
Cohesion: 0.11
Nodes (15): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+7 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.10
Nodes (24): buildTopology(), hexOnly(), join(), shortConnection(), Topology, TopologyDevice, TopologyEdge, TopologyKind (+16 more)

### Community 77 - "DeviceService"
Cohesion: 0.20
Nodes (3): DeviceCommand, getDevicesMacs(), DeviceService

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "instrumentLogger.ts"
Cohesion: 0.14
Nodes (14): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, LogAttrs, logError(), setupLoggerProvider(), pulsarEvents, listKnownHosts(), PulsarMessage (+6 more)

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "MeContext.tsx"
Cohesion: 0.26
Nodes (9): MeContextValue, MeProvider(), MeStatus, ResourceGrant, useMe(), isAccessDenied(), PERMISSION_DENIED_MESSAGE, PermissionDenied() (+1 more)

### Community 83 - "cameras/service/devices.test.ts"
Cohesion: 0.14
Nodes (12): createFakeDb(), fake, sent, fake, okClient, row, seenCreds, creds() (+4 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "cache.ts"
Cohesion: 0.17
Nodes (15): summarySchema, SUPPORT_SENDERS, watchSupportTickets(), chatJson(), syncTpLinkData(), checkMissingReservations(), MISSING_AFTER_MS, redisGet() (+7 more)

### Community 87 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "FakeAudioContext"
Cohesion: 0.17
Nodes (3): FakeAudioContext, FakeBufferSource, node()

### Community 91 - "microphone.ts"
Cohesion: 0.24
Nodes (10): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, openDevice(), openMicrophone() (+2 more)

### Community 92 - "google/index.test.ts"
Cohesion: 0.18
Nodes (11): googleapis, chain, installDb(), real, restoreDb(), state, spies, env (+3 more)

### Community 93 - "transcriber.ts"
Cohesion: 0.24
Nodes (10): Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript(), downsample() (+2 more)

### Community 95 - "tuya/service/devices.ts"
Cohesion: 0.12
Nodes (18): DATA_CENTERS, getDeviceDetail(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice, TuyaCommand (+10 more)

### Community 96 - "cron.ts"
Cohesion: 0.17
Nodes (17): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, endOfTodayISO() (+9 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, assistant:model, assistant:voices, build:web, db:studio, db:sync, dev, lint (+3 more)

### Community 99 - "train-status/index.tsx"
Cohesion: 0.18
Nodes (14): getTrainStatusEdenClient(), Card(), Props, STATUS_DOT, STATUS_LABEL, CardSkeleton(), HEALTHY_STATUSES, HistoryModal() (+6 more)

### Community 102 - "NowTab.tsx"
Cohesion: 0.24
Nodes (10): LegCard(), LINE_COLORS, PLACES, TrainLineRow, BUS_STOP, defaultTrip(), NowData, Trip (+2 more)

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "SensorHistoryChart.tsx"
Cohesion: 0.12
Nodes (24): formatTime(), MemoryChart(), Point, formatTime(), NetworkChart(), Point, formatTime(), Point (+16 more)

### Community 105 - "service/client.ts"
Cohesion: 0.18
Nodes (16): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClientOptions, tracer, aesDecrypt(), aesEncrypt(), md5Hex() (+8 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "ssh.test.ts"
Cohesion: 0.18
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 108 - "conversation.test.ts"
Cohesion: 0.24
Nodes (4): first(), makeFakeDb(), fake, fake

### Community 109 - "recordSpanError"
Cohesion: 0.19
Nodes (11): headerAttributes(), instrumentGaxios(), patch(), recordBody(), serializeBody(), elysiaOtel, recordSpanError(), cjs (+3 more)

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
Cohesion: 0.09
Nodes (25): serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), DiscoSchema, historyQuery, MemoriaSchema, RedeSchema, SistemaStatus (+17 more)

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

### Community 120 - "train-status/service/checks.ts"
Cohesion: 0.18
Nodes (9): trainLineStatusEnum, trainStatus, trainStatusChecks, trainStatusRoutes, checkTrainLinesStatus(), FailureSummary, newestFirst(), TrainStatusService (+1 more)

### Community 121 - "tuya/events.ts"
Cohesion: 0.20
Nodes (11): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, DeviceState, Device (+3 more)

### Community 122 - "google/index.ts"
Cohesion: 0.29
Nodes (10): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+2 more)

### Community 123 - "googleRoutes"
Cohesion: 0.33
Nodes (4): googleRoutes, GoogleAccountService, oauthCredentials(), redirectUri()

### Community 124 - "handler.ts"
Cohesion: 0.31
Nodes (7): TuyaStatusEntry, fullStatusByDevice, handleDeviceReport(), handleOnlineChange(), handlePulsarMessage(), tracer, TuyaDeviceEvent

### Community 125 - "cameras/service/devices.ts"
Cohesion: 0.14
Nodes (17): ALARM_CONFIGS, ALARM_SERVER_PORT, EVENT_LABELS, extractMessages(), forwardAlarm(), handleAlarm(), ipToHex(), log (+9 more)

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
Cohesion: 0.27
Nodes (8): getLogger(), authentikRoutes, loginFailedBody, generateMessage(), notifyGotify(), sendGotifyMessage(), gotify, sent

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "train-status.test.ts"
Cohesion: 0.22
Nodes (6): ccrBody, cptmBody, fake, liaBody, ticBody, triviaBody

### Community 133 - "window"
Cohesion: 0.33
Nodes (4): registerServiceWorker(), nav, original, window()

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.09
Nodes (21): assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, AssistantAction, AssistantUsage, addUsage() (+13 more)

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

### Community 145 - "service/gmail.ts"
Cohesion: 0.32
Nodes (7): RFC-2047, buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader(), SendInput

### Community 155 - "instrumentDb.ts"
Cohesion: 0.29
Nodes (7): instrumentDb(), parseStatement(), runTraced(), traceQuery(), dbDuration, makeClient(), makeQuery()

### Community 156 - "passwordCrypto.ts"
Cohesion: 0.54
Nodes (6): arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer(), uint8ArrayToHex()

### Community 157 - "chatStream.test.ts"
Cohesion: 0.33
Nodes (3): streamChat(), REPLY, sent

### Community 158 - "cloudflare/index.test.ts"
Cohesion: 0.20
Nodes (8): checkIfIsValid, cloudflareRoutes, createToken, FakeRules, inativateToken, Jar, realService, restoreAuthz

### Community 159 - "tplink/index.tsx"
Cohesion: 0.06
Nodes (43): Drawer(), Props, Option, Props, Select(), getTplinkEdenClient(), Device, DeviceDrawerContent() (+35 more)

### Community 160 - "DatePicker.tsx"
Cohesion: 0.39
Nodes (8): DatePicker(), iso(), MONTHS, pad(), parse(), Props, show(), WEEKDAYS

### Community 161 - "train-status/model.ts"
Cohesion: 0.31
Nodes (7): COMPANY_NAMES, MONITORED_LINE_CODES, TrainCompany, TrainLineData, TrainLineStatus, StatusCheck, StatusSegment

### Community 162 - "agent.ts"
Cohesion: 0.11
Nodes (20): @openrouter/agent, logWarn(), AssistantAgent, buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage, loadExtraInstructions() (+12 more)

### Community 163 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

### Community 164 - "router.test.ts"
Cohesion: 0.47
Nodes (5): baseHandlers(), fake, MAC(), queueDb(), wanRow

### Community 166 - "speaker.ts"
Cohesion: 0.42
Nodes (8): createSpeech(), loadSpeech(), outputContext(), playChime(), playWaiting(), speak(), Speaking, Speech

### Community 167 - "DiskUsage/index.tsx"
Cohesion: 0.29
Nodes (6): DiskUsage(), usageColor(), DiskSnapshot, serverMetrics, serverMetricsSnapshots, serverMetricsSpeedtestSnapshots

### Community 169 - "tools/calendar.ts"
Cohesion: 0.54
Nodes (7): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy()

### Community 170 - "speechStream.ts"
Cohesion: 0.43
Nodes (4): createSentencer(), ACTION_CLAIM, WRITE_TOOLS, run()

### Community 171 - "LineDiagram.tsx"
Cohesion: 0.43
Nodes (5): getMotivaTrilhosEdenClient(), eta(), LineDiagram(), shortName(), STATUS_STYLE

### Community 172 - "FailureHistory.tsx"
Cohesion: 0.47
Nodes (5): cellStyle(), Heatmap(), HeatmapProps, percent(), PERIODS

### Community 173 - "SpeedtestLatest/index.tsx"
Cohesion: 0.50
Nodes (3): formatTime(), Latest, SpeedtestLatest()

### Community 177 - "crons/service.test.ts"
Cohesion: 0.50
Nodes (3): fakeDb, real, writes

## Knowledge Gaps
- **1131 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1126 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1439 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `permissions/index.test.tsx`, `permissions/index.tsx`, `tuya/component/DeviceDrawerContent/index.tsx`, `fail`, `nearby-bus/index.tsx`, `tuya/index.tsx`, `package.json`, `VoiceAssistantContext/index.tsx`, `useToast`, `StatusHistory/index.tsx`, `provider.test.tsx`, `Toast.tsx`, `DatePicker.tsx`, `tplink/index.tsx`, `voice-assistant/index.test.tsx`, `LineSearch.test.tsx`, `DiskUsage/index.tsx`, `LineDiagram.tsx`, `FailureHistory.tsx`, `SpeedtestLatest/index.tsx`, `voice-assistant/index.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `NearbyBusMap.tsx`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `nearby-bus/index.test.tsx`, `TypedText.tsx`, `MeContext.tsx`, `tplink/index.test.tsx`, `train-status/index.tsx`, `NowTab.tsx`, `SensorHistoryChart.tsx`, `NearbyBusMap.test.tsx`?**
  _High betweenness centrality (0.236) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `gotify.ts`, `birthday.test.ts`, `package.json`, `platforms.ts`, `authz.ts`, `agent.ts`, `jobs.test.ts`, `assistant/index.ts`, `tools/calendar.ts`, `motiva.ts`, `permissions/index.ts`, `server/index.ts`, `tuya/index.ts`, `safeEnvGet`, `tplink/index.ts`, `emtu.ts`, `cameras/index.ts`, `cache.ts`, `google/index.test.ts`, `service/collect.ts`, `train-status/service/checks.ts`, `google/index.ts`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `network.ts`, `service/conversation.ts`, `routerTelemetry.ts`, `accounts.ts`, `birthday.test.ts`, `package.json`, `platforms.ts`, `cameras/service/settings.ts`, `service/index.ts`, `service/collect.ts`, `tuya-tools.test.ts`, `cache.ts`, `train-status/service/checks.ts`, `authz.ts`, `cameras/service/devices.ts`, `tuya/service/devices.ts`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1131 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0701344243132671 - nodes in this community are weakly interconnected._
- **Should `train-status/service/fetchers/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14260249554367202 - nodes in this community are weakly interconnected._
- **Should `permissions/index.test.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08866995073891626 - nodes in this community are weakly interconnected._