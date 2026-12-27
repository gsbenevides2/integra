# Graph Report - integra  (2026-12-26)

## Corpus Check
- 604 files · ~306,100 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3962 nodes · 9786 edges · 192 communities (173 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 218 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d7c358e2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- google/index.ts
- train-status/model.ts
- tuya/service/devices.ts
- instrumentFrontend.ts
- sourceMaps.ts
- @testing-library/react
- tuya/component/DeviceDrawerContent/index.tsx
- dash-api.ts
- detect.test.ts
- instrumentLogger.ts
- tplink/index.tsx
- guard.ts
- accounts.ts
- schema.ts
- package.json
- platforms.ts
- cameras/service/settings.ts
- ssh.test.ts
- service/alarm.ts
- dependencies
- VoiceAssistantContext/index.tsx
- MeContext.tsx
- SensorService
- authz.ts
- tuya/index.test.ts
- recordings.ts
- service/gmail.ts
- Button.tsx
- StatusHistory/index.tsx
- server-metrics/index.tsx
- ErrorBoundary.test.tsx
- router.ts
- documents/index.ts
- service/client.ts
- SettingsModal.test.tsx
- eta.test.ts
- voice-assistant/index.test.tsx
- pulsar/index.ts
- sw.test.ts
- agent.ts
- openinference.ts
- service/collect.ts
- helpers/auth.ts
- TpLinkClient
- tuyaRoutes
- motiva.ts
- voice-assistant/index.tsx
- service/calendar.ts
- HistoryTab.tsx
- elysia
- devDependencies
- service/index.ts
- cameras/index.ts
- deviceState.ts
- LiveVideo.test.tsx
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- tuya/service/history.ts
- NearbyBusMap.tsx
- tplink/index.ts
- describe.ts
- BusLines.tsx
- Toast.tsx
- voice.ts
- NetworkMap.tsx
- image-tools.test.ts
- dvrip.ts
- provider.test.tsx
- withSpan
- googleRoutes
- instrumentHttpServer.ts
- LineSearch.test.tsx
- useToast
- compilerOptions
- jobs.test.ts
- Topology/index.tsx
- tuya-recharts.tsx
- FakeAudioContext
- Backend
- tplink/index.test.ts
- TypedText.tsx
- status-platform/index.test.tsx
- tools/documents.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- documents/index.test.tsx
- TuyaEventBus
- Routes
- What You Must Do When Invoked
- users.ts
- public-render.tsx
- writeDocument
- transcriber.ts
- NearbyBusMap.test.tsx
- getLogger
- network.ts
- Ciclo de uma rodada
- scripts
- passwordCrypto.ts
- stacking.test.ts
- emtu.ts
- Triggers
- GlobalDrawerContext/index.tsx
- SensorHistoryChart.tsx
- Flow
- getConnectedDevices
- cameras/service/catalog.ts
- DatePicker.tsx
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- NowTab.tsx
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- network.test.ts
- state.ts
- nearby-bus/index.test.tsx
- withSpan.ts
- wakeWord.ts
- tuya-tools.test.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- files.ts
- Integra
- cameras/service/devices.ts
- documents/model.ts
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- assistant/index.ts
- chatStream.ts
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
- react
- SensorCard/index.tsx
- train-status.test.ts
- DeviceTab.test.tsx
- birthday/index.tsx
- eta.ts
- server/index.ts
- routerTelemetry.ts
- train-status/component/HistoryModal/index.tsx
- logWarn
- cron.ts
- BirthdayService
- concatUrlAndResolveTrallingSlash.ts
- db/sync.ts
- helpers.ts
- ServerMetricsService
- crons/index.ts
- microphone.ts
- handler.ts
- tools/calendar.ts
- tools/gmail.ts
- NowTab.test.tsx
- RecordingsList.test.tsx
- modules-db.ts
- speechStream.ts
- BusLines.test.tsx
- cron.test.ts
- Documents
- db/documents.ts
- cloudflarerules.ts
- DiskUsage/index.tsx
- drizzle-kit
- FailureHistory.tsx
- StationSearch.tsx
- router.test.ts
- google.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 176 edges
2. `useToast()` - 102 edges
3. `@testing-library/react` - 72 edges
4. `withSpan()` - 51 edges
5. `camerasRoutes` - 40 edges
6. `Button()` - 39 edges
7. `fail()` - 37 edges
8. `useConfirm()` - 36 edges
9. `zod` - 34 edges
10. `tuyaRoutes` - 34 edges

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

## Communities (192 total, 19 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.08
Nodes (47): ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmState, DEFAULT_STATE, useConfirm(), getCamerasEdenClient(), CameraDescription (+39 more)

### Community 1 - "google/index.ts"
Cohesion: 0.21
Nodes (12): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+4 more)

### Community 2 - "train-status/model.ts"
Cohesion: 0.14
Nodes (26): ProcessedTrainLine, TRAIN_LINES, TrainCompany, TrainLineData, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine (+18 more)

### Community 3 - "tuya/service/devices.ts"
Cohesion: 0.13
Nodes (18): @tuya/tuya-connector-nodejs, DATA_CENTERS, getDeviceDetail(), getDevicesMacs(), getDevicesStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice (+10 more)

### Community 4 - "instrumentFrontend.ts"
Cohesion: 0.16
Nodes (14): fetchRumConfig(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, RUM_SERVICE_NAME, APP_VERSION, @openobserve/browser-logs, @openobserve/browser-rum (+6 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.16
Nodes (20): main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log, multipartBody() (+12 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.07
Nodes (36): @testing-library/react, Call, fail(), Handler, mockTuyaFetch(), btn(), device(), field() (+28 more)

### Community 7 - "tuya/component/DeviceDrawerContent/index.tsx"
Cohesion: 0.10
Nodes (44): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), Props, Switch() (+36 more)

### Community 8 - "dash-api.ts"
Cohesion: 0.05
Nodes (39): ApiCall, fail(), Handler, Reply, useApi(), renderWithProviders(), calls, rows (+31 more)

### Community 10 - "instrumentLogger.ts"
Cohesion: 0.11
Nodes (20): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, LogAttrs, logInfo(), setupLoggerProvider(), log, sweepAssistantImages(), sweepOrphanImages() (+12 more)

### Community 11 - "tplink/index.tsx"
Cohesion: 0.10
Nodes (23): getTplinkEdenClient(), Device, DeviceDrawerContent(), EditDeviceForm(), Interface, InterfaceRow(), NewInterfaceForm(), DeviceHistoryChart() (+15 more)

### Community 12 - "guard.ts"
Cohesion: 0.13
Nodes (35): zod, EmitStreamEvent, BirthdayRow, MONTHS, cronTools(), detailValue(), findByName(), guardedTool() (+27 more)

### Community 13 - "accounts.ts"
Cohesion: 0.26
Nodes (13): AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountSummary, oauthCredentials(), ALL_SCOPES, GOOGLE_SCOPES, GoogleScope (+5 more)

### Community 14 - "schema.ts"
Cohesion: 0.15
Nodes (12): drizzle-orm, birthday, birthdayEvents, cronJobSettings, crons, db, DeviceInput, DeviceInterfaceInput (+4 more)

### Community 15 - "package.json"
Cohesion: 0.07
Nodes (34): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+26 more)

### Community 16 - "platforms.ts"
Cohesion: 0.06
Nodes (49): platforms, platformStatusChecks, platformStatusEnum, platformTypeEnum, statusPlatform, statusPlatformRoutes, checkPlatformsStatus(), historyQuery (+41 more)

### Community 17 - "cameras/service/settings.ts"
Cohesion: 0.09
Nodes (30): CameraSettingsInput, DvripClient, applyCameraSettings(), captureThumbnail(), changePreset(), Config, continuousPtz(), ContinuousPtzCommand (+22 more)

### Community 18 - "ssh.test.ts"
Cohesion: 0.18
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (36): checkTrainLinesAlarm(), MONITORED_LINE_CODES, ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey() (+28 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+33 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.15
Nodes (22): addUsage(), CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE, readWakePreference(), RESUME_WINDOW_MS (+14 more)

### Community 22 - "MeContext.tsx"
Cohesion: 0.21
Nodes (13): Content(), initialsOf(), MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, useMe() (+5 more)

### Community 23 - "SensorService"
Cohesion: 0.10
Nodes (3): HistoryService, handleSensorReport(), SensorService

### Community 24 - "authz.ts"
Cohesion: 0.06
Nodes (44): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers, meRoutes, ALL_ACTIONS (+36 more)

### Community 25 - "tuya/index.test.ts"
Cohesion: 0.07
Nodes (28): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, createTuyaDb(), installFakeDb(), resetFakeDb(), grant() (+20 more)

### Community 26 - "recordings.ts"
Cohesion: 0.10
Nodes (25): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+17 more)

### Community 27 - "service/gmail.ts"
Cohesion: 0.14
Nodes (12): RFC-2047, attachment(), cleanAccessCodeEmails(), buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader() (+4 more)

### Community 28 - "Button.tsx"
Cohesion: 0.14
Nodes (34): Button(), Props, Variant, variantClasses, Input(), Props, Option, Props (+26 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.14
Nodes (23): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+15 more)

### Community 30 - "server-metrics/index.tsx"
Cohesion: 0.13
Nodes (16): getServerMetricsEdenClient(), formatTime(), MemoryChart(), Point, formatTime(), NetworkChart(), Point, formatTime() (+8 more)

### Community 31 - "ErrorBoundary.test.tsx"
Cohesion: 0.11
Nodes (16): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+8 more)

### Community 32 - "router.ts"
Cohesion: 0.11
Nodes (32): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), HOST_CONNECTION, isAlreadyExistsResponse(), KnownHost, listDHCPEntry(), listFirewallChains() (+24 more)

### Community 33 - "documents/index.ts"
Cohesion: 0.21
Nodes (21): answer(), documentsRoutes, browseQuery, contentQuery, searchQuery, uploadQuery, assertCollection(), assertPathFree() (+13 more)

### Community 34 - "service/client.ts"
Cohesion: 0.18
Nodes (16): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClientOptions, tracer, aesDecrypt(), aesEncrypt(), md5Hex() (+8 more)

### Community 35 - "SettingsModal.test.tsx"
Cohesion: 0.14
Nodes (14): Me, ME_FIXTURE, renderWithMe(), Providers(), renderProvider(), renderLoaded(), renderApp(), ALLOWED (+6 more)

### Community 36 - "eta.test.ts"
Cohesion: 0.18
Nodes (15): PortalVehicle, alongRoute(), decodePolyline(), findNearbyStops(), haversine(), rad(), SAT, SUN (+7 more)

### Community 37 - "voice-assistant/index.test.tsx"
Cohesion: 0.09
Nodes (19): controlledStream(), holdChat(), ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER (+11 more)

### Community 38 - "pulsar/index.ts"
Cohesion: 0.06
Nodes (37): crypto-js, ws, key(), IConfig, LoggerLevel, TuyaMessageSubscribeWebsocket, getTuyaEnvConfig(), IEnvConfig (+29 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "agent.ts"
Cohesion: 0.06
Nodes (34): AssistantMessage, MessageProps, @openrouter/agent, StoredImage, assistantRoutes, toChatRequest(), toSummary(), AssistantAction (+26 more)

### Community 41 - "openinference.ts"
Cohesion: 0.05
Nodes (66): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, httpClientDuration, asArray(), asNumber() (+58 more)

### Community 42 - "service/collect.ts"
Cohesion: 0.13
Nodes (19): DiscoSchema, historyQuery, MemoriaSchema, RedeSchema, SistemaStatus, SistemaStatusSchema, CloudflareSpeedtestResult, measureDownloadMbps() (+11 more)

### Community 43 - "helpers/auth.ts"
Cohesion: 0.09
Nodes (18): authzTestOverride, installTestAuthz(), TEST_USER, checkIfIsValid, cloudflareRoutes, createToken, FakeRules, inativateToken (+10 more)

### Community 44 - "TpLinkClient"
Cohesion: 0.24
Nodes (4): TpLinkClient, withSpan(), getRouterClient(), getStatus()

### Community 45 - "tuyaRoutes"
Cohesion: 0.15
Nodes (4): tuyaRoutes, DeviceCommand, DeviceService, PresetService

### Community 46 - "motiva.ts"
Cohesion: 0.14
Nodes (20): motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse, COMMUTE_LEGS, CommuteLeg, LineDepartures, MotivaLine (+12 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.07
Nodes (42): Drawer(), Props, IconButton(), ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props (+34 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.14
Nodes (15): onEventCalendar(), BRAZILIAN_HOLIDAYS_CALENDAR_ID, Calendar, CalendarEvent, CalendarService, clampResults(), EventInput, EventQuery (+7 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (18): CatalogEvent, Clip, dayLabel(), dayRange(), DaySummary, getJson(), HistoryTab(), hourOf() (+10 more)

### Community 50 - "elysia"
Cohesion: 0.12
Nodes (20): author, email, name, url, description, displayName, license, name (+12 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "service/index.ts"
Cohesion: 0.06
Nodes (57): MANAGER_ROUTE_KEY, LAST_MANAGER, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, Catalog, createResourceGrant() (+49 more)

### Community 53 - "cameras/index.ts"
Cohesion: 0.13
Nodes (30): cameraCall(), camerasRoutes, cameraBody, cameraPasswordBody, cameraSettingsBody, cameraUserBody, cameraUserUpdateBody, catalogFileQuery (+22 more)

### Community 54 - "deviceState.ts"
Cohesion: 0.16
Nodes (20): clamp(), hexToRgb(), hsvToRgb(), rgbToHex(), rgbToHsv(), MAX_SWITCH_CHANNELS, percentToRaw(), WORK_MODES (+12 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.20
Nodes (16): DEVICE_AS_SENSOR, grantCreatorOrRollback(), SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery (+8 more)

### Community 58 - "tuya/service/history.ts"
Cohesion: 0.14
Nodes (13): serverMetrics, serverMetricsSnapshots, serverMetricsSpeedtestSnapshots, tplink, tplinkDeviceType, tplinkOnlineChecks, tplinkOnlineDeviceChecks, tplinkRouterStatusHistory (+5 more)

### Community 59 - "NearbyBusMap.tsx"
Cohesion: 0.23
Nodes (15): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+7 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.10
Nodes (11): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+3 more)

### Community 61 - "describe.ts"
Cohesion: 0.14
Nodes (16): DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items, LOG_TYPES (+8 more)

### Community 62 - "BusLines.tsx"
Cohesion: 0.10
Nodes (35): BusLines(), DAY_OPTIONS, EXTRA_LINES_KEY, LineCard(), money(), savedExtraLines(), getNearbyBusEdenClient(), EmtuTab() (+27 more)

### Community 63 - "Toast.tsx"
Cohesion: 0.14
Nodes (23): typeClasses, typeIcons, getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HEALTHY_STATUSES, HistoryModal() (+15 more)

### Community 64 - "voice.ts"
Cohesion: 0.10
Nodes (14): FAKE_SAMPLE_RATE, FakePort, FakeRecognizer, FakeVoskClient, FakeWorkletNode, installVoiceFakes(), Listener, realMediaDevices (+6 more)

### Community 65 - "NetworkMap.tsx"
Cohesion: 0.10
Nodes (28): along(), Dir, dist(), DOT_R, ends(), Entry, Label, labelFor() (+20 more)

### Community 66 - "image-tools.test.ts"
Cohesion: 0.17
Nodes (9): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, ModelTool, spies (+1 more)

### Community 67 - "dvrip.ts"
Cohesion: 0.13
Nodes (21): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_NO_FILE (+13 more)

### Community 68 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 69 - "withSpan"
Cohesion: 0.13
Nodes (22): node-ssh, withSpan(), Classification, classificationSchema, destinationFor(), extractPayslips(), PAYSLIP_SENDERS, summarySchema (+14 more)

### Community 70 - "googleRoutes"
Cohesion: 0.27
Nodes (3): googleRoutes, GoogleAccountService, redirectUri()

### Community 71 - "instrumentHttpServer.ts"
Cohesion: 0.12
Nodes (19): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions, elysiaOtel, appResource (+11 more)

### Community 72 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

### Community 73 - "useToast"
Cohesion: 0.12
Nodes (32): Modal(), Props, Toast, ToastAction, ToastContext, ToastContextValue, ToastType, useToast() (+24 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "jobs.test.ts"
Cohesion: 0.11
Nodes (16): googleapis, createGoogleDb(), real, chatCalls, chatResponses, { installDb, restoreDb }, real, sent (+8 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.08
Nodes (32): DeviceGrid(), Filter, FILTERS, GridDevice, kindLabel(), rank(), buildTopology(), findTuyaDevice() (+24 more)

### Community 77 - "tuya-recharts.tsx"
Cohesion: 0.27
Nodes (6): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts()

### Community 78 - "FakeAudioContext"
Cohesion: 0.17
Nodes (3): FakeAudioContext, FakeBufferSource, node()

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "tplink/index.test.ts"
Cohesion: 0.07
Nodes (22): createFakeDb(), fake, sent, fake, okClient, row, seenCreds, stopGo2rtc (+14 more)

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "status-platform/index.test.tsx"
Cohesion: 0.11
Nodes (14): malformed(), calls, Cfg, resourceOptions, routeOptions, users, calls, history() (+6 more)

### Community 83 - "tools/documents.ts"
Cohesion: 0.31
Nodes (10): account, attachmentIndex, documentTools(), extensionOf(), knownFolder(), knownFolders(), mailbox(), messageId (+2 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.07
Nodes (19): fakeRecharts(), history, realRecharts, speedtest, calls, devices(), iface(), online (+11 more)

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.17
Nodes (11): AssistantImage, MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted (+3 more)

### Community 86 - "documents/index.test.tsx"
Cohesion: 0.12
Nodes (13): calls, cancel(), click(), collections, confirmWith(), entries, file, folder (+5 more)

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "users.ts"
Cohesion: 0.20
Nodes (16): CameraPasswordInput, CameraUserInput, CameraUserUpdateInput, redactSecrets(), DvripError, CameraGroup, CameraUser, checkedRequest() (+8 more)

### Community 91 - "public-render.tsx"
Cohesion: 0.08
Nodes (20): ensureCloudflareBypass(), ConfirmDialog(), ConfirmProvider(), useConfirmState(), ToastContainer(), ToastProvider(), root, registerServiceWorker() (+12 more)

### Community 92 - "writeDocument"
Cohesion: 0.15
Nodes (7): call(), readFolder(), realpath(), Sftp, stat(), Stats, writeDocument()

### Community 93 - "transcriber.ts"
Cohesion: 0.22
Nodes (11): Microphone, Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript() (+3 more)

### Community 94 - "NearbyBusMap.test.tsx"
Cohesion: 0.18
Nodes (10): appended, created, fakeGoogle(), idleCallbacks, imported, markers, paths, point() (+2 more)

### Community 95 - "getLogger"
Cohesion: 0.22
Nodes (10): getLogger(), authentikRoutes, loginFailedBody, generateMessage(), sendBirthdayMessage(), buildBirthdayMessage(), notifyGotify(), sendGotifyMessage() (+2 more)

### Community 96 - "network.ts"
Cohesion: 0.16
Nodes (17): tplinkDevices, tplinkInterfaces, discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply() (+9 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, assistant:model, assistant:voices, build:web, camera:model, db:studio, db:sync, dev (+4 more)

### Community 99 - "passwordCrypto.ts"
Cohesion: 0.35
Nodes (7): arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer(), uint8ArrayToHex(), fake

### Community 102 - "emtu.ts"
Cohesion: 0.20
Nodes (14): nearbyBusRoutes, CATALOG_URL, cache, fetchAllLines(), fetchLineCatalog(), fetchPortalLine(), fillBlankTables(), parseTimetable() (+6 more)

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.05
Nodes (52): DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, useGlobalDrawer(), DASHBOARD_LIST, GlobalDrawerProvider(), birthdayDashboard (+44 more)

### Community 105 - "SensorHistoryChart.tsx"
Cohesion: 0.23
Nodes (16): formatTime(), isConnected(), Point, RouterStatusChart(), bucketCount(), downsample(), evenTicks(), formatTime() (+8 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "getConnectedDevices"
Cohesion: 0.27
Nodes (7): getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached(), listKnownHosts(), syncConnectedDevices()

### Community 108 - "cameras/service/catalog.ts"
Cohesion: 0.09
Nodes (30): openvino-node, logError(), catalogAllSegments(), catalogDeviceSegments(), catalogOne(), detectMotion(), enforceRetention(), log (+22 more)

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

### Community 114 - "NowTab.tsx"
Cohesion: 0.16
Nodes (15): getMotivaTrilhosEdenClient(), LegCard(), LINE_COLORS, eta(), LineDiagram(), shortName(), STATUS_STYLE, TrainLineRow (+7 more)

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

### Community 121 - "state.ts"
Cohesion: 0.18
Nodes (14): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, DeviceState, statesEqual() (+6 more)

### Community 122 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 123 - "withSpan.ts"
Cohesion: 0.11
Nodes (17): instrumentDb(), parseStatement(), runTraced(), traceQuery(), headerAttributes(), instrumentGaxios(), patch(), recordBody() (+9 more)

### Community 124 - "wakeWord.ts"
Cohesion: 0.22
Nodes (10): isWakePhrase(), loadModel(), MODEL_URL, startWakeWord(), WAKE_COOLDOWN_MS, WAKE_PHRASES, WakeWordEngine, WASM_URL (+2 more)

### Community 125 - "tuya-tools.test.ts"
Cohesion: 0.08
Nodes (24): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+16 more)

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

### Community 130 - "files.ts"
Cohesion: 0.17
Nodes (21): UPLOAD_PREFIX, browse(), connect(), Done, Entry, Listing, Remote, resolveAllowed() (+13 more)

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "cameras/service/devices.ts"
Cohesion: 0.10
Nodes (17): cameraDevices, cameraRecordings, camerasSchema, presetThumbnails, NetworkSettingsInput, blockedUntil, cameraReplied(), CONFIG_ITEMS (+9 more)

### Community 133 - "documents/model.ts"
Cohesion: 0.10
Nodes (17): FilePreview(), CollectionBody, EntryBody, MAX_DOCUMENT_BYTES, PREVIEW_TYPES, PreviewKind, previewType(), fakeRemote() (+9 more)

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.12
Nodes (18): VoiceAssistantValue, assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, AssistantUsage, addUsage() (+10 more)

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

### Community 142 - "assistant/index.ts"
Cohesion: 0.08
Nodes (30): log, VOSK_MODEL_FILE, AssistantConfig, ChatBody, ChatReply, ConversationDetail, ConversationSummary, MAX_ATTACHED_IMAGES (+22 more)

### Community 143 - "chatStream.ts"
Cohesion: 0.29
Nodes (5): ChatRequestBody, streamChat(), frame(), REPLY, sent

### Community 145 - "live.ts"
Cohesion: 0.22
Nodes (8): CameraInput, CameraDeviceService, cameraLiveStream(), cameraSnapshot(), ensureGo2rtc(), tracer, waitUntilReady(), writeConfig()

### Community 155 - "react"
Cohesion: 0.10
Nodes (21): CardSkeleton(), HistoryModal(), TrainStatusDashboard(), CameraCard(), CatalogEvent, EventsTab(), when(), CameraPage() (+13 more)

### Community 156 - "SensorCard/index.tsx"
Cohesion: 0.36
Nodes (6): batteryLabel(), formatHumidity(), formatTemperature(), SensorCard(), sensor(), r()

### Community 157 - "train-status.test.ts"
Cohesion: 0.13
Nodes (15): trainStatusRoutes, checkTrainLinesStatus(), FailureSummary, TrainLineStatus, newestFirst(), TrainStatusService, buildSegments(), StatusCheck (+7 more)

### Community 158 - "DeviceTab.test.tsx"
Cohesion: 0.08
Nodes (17): pick(), d(), devices, order(), calls, devices, online, calls (+9 more)

### Community 159 - "birthday/index.tsx"
Cohesion: 0.20
Nodes (13): getBirthdayEdenClient(), EventFormModal(), EventFormValues, Props, EventRow, MONTHS, WEEKDAYS, NOT_FOUND (+5 more)

### Community 160 - "eta.ts"
Cohesion: 0.19
Nodes (20): Arrival, DEFAULT_SPEED_KMH, MAX_ARRIVALS, PortalLine, PortalRoute, PortalStop, PREFERRED_STOP, RADIUS_M (+12 more)

### Community 161 - "server/index.ts"
Cohesion: 0.31
Nodes (6): @elysia/static, builtAssets(), app, devOverrideWarning, server, voskAssetRoutes

### Community 162 - "routerTelemetry.ts"
Cohesion: 0.26
Nodes (11): buildSnapshotAttributes(), countDevicesByInterface(), getRouterTelemetryPipeline(), reportRouterSnapshot(), ROUTER_OTLP_ENDPOINT_ENV, ROUTER_OTLP_HEADERS_ENV, RouterTelemetryPipeline, RouterStatus (+3 more)

### Community 163 - "train-status/component/HistoryModal/index.tsx"
Cohesion: 0.18
Nodes (12): StatusVisual, Card(), Props, STATUS_DOT, STATUS_LABEL, HEALTHY_STATUSES, Props, StatusCheck (+4 more)

### Community 164 - "logWarn"
Cohesion: 0.26
Nodes (10): logWarn(), CircuitBreakerState, CONFIG, errorStates, getCircuitBreakerState(), log, recordError(), recordSuccess() (+2 more)

### Community 165 - "cron.ts"
Cohesion: 0.12
Nodes (22): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, cacheRequests (+14 more)

### Community 166 - "BirthdayService"
Cohesion: 0.36
Nodes (4): birthdayTools(), toView(), birthdayRoutes, BirthdayService

### Community 168 - "db/sync.ts"
Cohesion: 0.19
Nodes (9): DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), database, error, log (+1 more)

### Community 169 - "helpers.ts"
Cohesion: 0.08
Nodes (22): trash(), row, spies, cal, spies, entries, remote, run() (+14 more)

### Community 170 - "ServerMetricsService"
Cohesion: 0.23
Nodes (5): serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), parseUnitValue(), ServerMetricsService

### Community 171 - "crons/index.ts"
Cohesion: 0.31
Nodes (5): jobRegistry, cronsRoutes, SCHEDULE_LABELS, CronSettingsService, currentUser()

### Community 172 - "microphone.ts"
Cohesion: 0.24
Nodes (10): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, openDevice(), openMicrophone() (+2 more)

### Community 173 - "handler.ts"
Cohesion: 0.19
Nodes (12): getDeviceStatus(), TuyaStatusEntry, cloudStatusToDeviceState(), cloudStatusToSwitchState(), toPercent(), fullStatusByDevice, handleDeviceReport(), handleOnlineChange() (+4 more)

### Community 174 - "tools/calendar.ts"
Cohesion: 0.54
Nodes (7): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy()

### Community 175 - "tools/gmail.ts"
Cohesion: 0.42
Nodes (6): defaultAccount(), gmailTools(), messageAccount(), NO_ACCOUNT, requireScope(), resolveLabel()

### Community 176 - "NowTab.test.tsx"
Cohesion: 0.38
Nodes (6): base(), calls, legs, line(), r, stop()

### Community 177 - "RecordingsList.test.tsx"
Cohesion: 0.20
Nodes (7): calls, camera, interval, LIST, prepare(), show(), states

### Community 178 - "modules-db.ts"
Cohesion: 0.28
Nodes (3): makeFakeDb(), fake, fake

### Community 179 - "speechStream.ts"
Cohesion: 0.43
Nodes (4): createSentencer(), ACTION_CLAIM, WRITE_TOOLS, run()

### Community 180 - "BusLines.test.tsx"
Cohesion: 0.52
Nodes (6): calls, catalog, defaults(), lookup(), overview(), reply

### Community 181 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 182 - "Documents"
Cohesion: 0.40
Nodes (5): Concepts, Documents, Files, Search, Setup

### Community 183 - "db/documents.ts"
Cohesion: 0.60
Nodes (3): documentCollections, documentEntries, documents

### Community 185 - "cloudflarerules.ts"
Cohesion: 0.32
Nodes (5): cloudflare, bypassToken, cloudflare, cloudflareRoutes, CloudflareRules

### Community 186 - "DiskUsage/index.tsx"
Cohesion: 0.67
Nodes (3): DiskUsage(), usageColor(), DiskSnapshot

### Community 188 - "FailureHistory.tsx"
Cohesion: 0.33
Nodes (7): getTrainStatusEdenClient(), cellStyle(), FailureHistory(), Heatmap(), HeatmapProps, percent(), PERIODS

### Community 189 - "StationSearch.tsx"
Cohesion: 0.32
Nodes (6): norm(), Props, SearchableStation, StationSearch(), suggest(), stations

### Community 191 - "router.test.ts"
Cohesion: 0.47
Nodes (5): baseHandlers(), fake, MAC(), queueDb(), wanRow

## Knowledge Gaps
- **1232 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1227 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1563 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `documents/model.ts`, `@testing-library/react`, `tuya/component/DeviceDrawerContent/index.tsx`, `dash-api.ts`, `tplink/index.tsx`, `package.json`, `VoiceAssistantContext/index.tsx`, `MeContext.tsx`, `Button.tsx`, `StatusHistory/index.tsx`, `server-metrics/index.tsx`, `birthday/index.tsx`, `ErrorBoundary.test.tsx`, `SensorCard/index.tsx`, `DeviceTab.test.tsx`, `train-status/component/HistoryModal/index.tsx`, `SettingsModal.test.tsx`, `voice-assistant/index.test.tsx`, `voice-assistant/index.tsx`, `NowTab.test.tsx`, `HistoryTab.tsx`, `RecordingsList.test.tsx`, `BusLines.test.tsx`, `LiveVideo.test.tsx`, `useStickToBottom.test.tsx`, `DiskUsage/index.tsx`, `NearbyBusMap.tsx`, `FailureHistory.tsx`, `StationSearch.tsx`, `BusLines.tsx`, `Toast.tsx`, `NetworkMap.tsx`, `provider.test.tsx`, `LineSearch.test.tsx`, `useToast`, `Topology/index.tsx`, `tuya-recharts.tsx`, `TypedText.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `documents/index.test.tsx`, `public-render.tsx`, `NearbyBusMap.test.tsx`, `GlobalDrawerContext/index.tsx`, `SensorHistoryChart.tsx`, `DatePicker.tsx`, `NowTab.tsx`, `nearby-bus/index.test.tsx`?**
  _High betweenness centrality (0.278) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `google/index.ts`, `documents/model.ts`, `assistant/index.ts`, `package.json`, `train-status.test.ts`, `birthday/index.tsx`, `agent.ts`, `service/collect.ts`, `crons/index.ts`, `tools/calendar.ts`, `tools/gmail.ts`, `motiva.ts`, `service/index.ts`, `cameras/index.ts`, `cloudflarerules.ts`, `tuya/index.ts`, `tplink/index.ts`, `Toast.tsx`, `withSpan`, `jobs.test.ts`, `tools/documents.ts`, `getLogger`, `emtu.ts`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `tuya/service/devices.ts`, `cameras/service/devices.ts`, `service/conversation.ts`, `instrumentLogger.ts`, `accounts.ts`, `package.json`, `platforms.ts`, `cameras/service/settings.ts`, `authz.ts`, `train-status.test.ts`, `birthday/index.tsx`, `router.ts`, `documents/index.ts`, `routerTelemetry.ts`, `service/collect.ts`, `service/index.ts`, `cameras/index.ts`, `cloudflarerules.ts`, `tuya/service/history.ts`, `network.ts`, `cameras/service/catalog.ts`, `state.ts`, `tuya-tools.test.ts`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1232 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07792207792207792 - nodes in this community are weakly interconnected._
- **Should `train-status/model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14444444444444443 - nodes in this community are weakly interconnected._
- **Should `tuya/service/devices.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12648221343873517 - nodes in this community are weakly interconnected._