# Graph Report - integra  (2026-12-21)

## Corpus Check
- 563 files · ~284,212 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3672 nodes · 8959 edges · 171 communities (155 shown, 16 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 208 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bcc6ac8d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- tuya-tools.test.ts
- train-status/service/fetchers/index.ts
- MeContext.tsx
- permissions/index.tsx
- sourceMaps.ts
- @testing-library/react
- PresetForm/index.tsx
- dash-api.ts
- deviceState.ts
- NowTab.tsx
- tuya/component/DeviceDrawerContent/index.tsx
- guard.ts
- accounts.ts
- schema.ts
- package.json
- platforms.ts
- .session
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
- voice-assistant/index.test.tsx
- useConfirm
- router.ts
- TuyaMessageSubscribeWebsocket
- sensors.ts
- agent.ts
- assistant/index.ts
- helpers.ts
- network.test.ts
- sw.test.ts
- service/images.ts
- openinference.ts
- withSpan
- assistant/index.test.ts
- service/client.ts
- describe.ts
- motiva.ts
- voice-assistant/index.tsx
- service/calendar.ts
- HistoryTab.tsx
- openapi.ts
- devDependencies
- service/index.ts
- server/index.ts
- pulsar/client.test.ts
- LiveVideo.test.tsx
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- nearby-bus/model.ts
- provider.test.tsx
- tplink/index.ts
- ServerMetricsService
- NearbyBusMap.tsx
- PlatformFormModal/index.tsx
- pulsar/client.ts
- logWarn
- network.ts
- dvrip.ts
- alarms.ts
- CameraPage/index.test.tsx
- instrumentFrontend.ts
- instrumentLogger.ts
- birthday/index.tsx
- DeviceTab.test.tsx
- compilerOptions
- ErrorBoundary.test.tsx
- Topology/index.tsx
- NetworkMap.tsx
- nearby-bus/index.test.tsx
- Backend
- pulsar/index.ts
- MessageMarkdown.tsx
- gotify.ts
- cameras/service/devices.test.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- status-platform/index.test.tsx
- cron.test.ts
- Routes
- What You Must Do When Invoked
- recordSpanError
- renderWithProviders
- service/gmail.ts
- transcriber.ts
- train-status/index.test.tsx
- tuya/service/devices.ts
- calendarReminders.ts
- Ciclo de uma rodada
- scripts
- transport/index.tsx
- stacking.test.ts
- public-render.tsx
- Triggers
- SensorHistoryChart.tsx
- react
- Flow
- ssh.test.ts
- cloudflare/index.test.ts
- camerasRoutes
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- server/index.test.ts
- NearbyBusMap.test.tsx
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- train-status.test.ts
- state.ts
- google/index.ts
- service/collect.ts
- microphone.ts
- db/sync.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- authentik/index.ts
- Integra
- cameras/service/settings.ts
- tuya-recharts.tsx
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- BirthdayService
- agent.test.ts
- watch.sh
- train-status/model.ts
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts
- conversation.test.ts
- cameras/service/devices.ts
- cloudflareSpeedtest.ts
- cron.ts
- useToast
- DatePicker.tsx
- NowTab.test.tsx
- ResourceType
- LineSearch.test.tsx
- reservationAlert.test.ts
- drizzle-kit
- db/birthday.ts
- BusLines.test.tsx
- tplink/index.tsx
- router.test.ts
- chatStream.test.ts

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
- `Bad()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `Trigger()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `frame()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/client.test.ts → server/modules/cameras/service/recordings.ts

## Import Cycles
- None detected.

## Communities (171 total, 16 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.11
Nodes (33): getCamerasEdenClient(), CameraDescription, cameras(), DeviceTab(), Dialog, DIALOG_TITLES, ImportButton(), Sections() (+25 more)

### Community 1 - "tuya-tools.test.ts"
Cohesion: 0.11
Nodes (12): tuyaPresets, Preset, PresetInput, PresetService, base, hidden, lamp, offline (+4 more)

### Community 2 - "train-status/service/fetchers/index.ts"
Cohesion: 0.15
Nodes (24): ProcessedTrainLine, TRAIN_LINES, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine, fetchCPTMLines(), processCPTMLines() (+16 more)

### Community 3 - "MeContext.tsx"
Cohesion: 0.09
Nodes (24): Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, isAccessDenied(), PERMISSION_DENIED_MESSAGE (+16 more)

### Community 4 - "permissions/index.tsx"
Cohesion: 0.09
Nodes (25): Content(), initialsOf(), useMe(), getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants (+17 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.15
Nodes (21): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+13 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.09
Nodes (33): @testing-library/react, Call, fail(), Handler, mockTuyaFetch(), btn(), device(), field() (+25 more)

### Community 7 - "PresetForm/index.tsx"
Cohesion: 0.12
Nodes (34): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), DeviceCard(), LampControls() (+26 more)

### Community 8 - "dash-api.ts"
Cohesion: 0.07
Nodes (28): ApiCall, fail(), Handler, malformed(), Reply, useApi(), calls, rows (+20 more)

### Community 9 - "deviceState.ts"
Cohesion: 0.15
Nodes (21): clamp(), hsvToRgb(), rgbToHex(), rgbToHsv(), MAX_SWITCH_CHANNELS, WORK_MODES, WorkMode, CloudCodes (+13 more)

### Community 10 - "NowTab.tsx"
Cohesion: 0.10
Nodes (36): BusLines(), DAY_OPTIONS, EXTRA_LINES_KEY, LineCard(), money(), savedExtraLines(), getNearbyBusEdenClient(), EmtuTab() (+28 more)

### Community 11 - "tuya/component/DeviceDrawerContent/index.tsx"
Cohesion: 0.14
Nodes (20): Props, Switch(), Props, Props, Props, Props, SwitchControls(), batteryLabel() (+12 more)

### Community 12 - "guard.ts"
Cohesion: 0.13
Nodes (35): zod, BirthdayRow, MONTHS, cronTools(), detailValue(), findByName(), guardedTool(), GuardedToolConfig (+27 more)

### Community 13 - "accounts.ts"
Cohesion: 0.18
Nodes (16): googleRoutes, AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary, oauthCredentials(), redirectUri() (+8 more)

### Community 14 - "schema.ts"
Cohesion: 0.08
Nodes (29): DiskUsage(), usageColor(), drizzle-orm, cronJobSettings, crons, google, googleAccounts, db (+21 more)

### Community 15 - "package.json"
Cohesion: 0.07
Nodes (34): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+26 more)

### Community 16 - "platforms.ts"
Cohesion: 0.06
Nodes (49): platforms, platformStatusChecks, platformStatusEnum, platformTypeEnum, statusPlatform, statusPlatformRoutes, checkPlatformsStatus(), historyQuery (+41 more)

### Community 17 - ".session"
Cohesion: 0.16
Nodes (15): ipToHex(), cameraReplied(), configPatcher(), connect(), DvripClient, DvripError, session(), withDvrip() (+7 more)

### Community 18 - "safeEnvGet"
Cohesion: 0.17
Nodes (20): cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), frigateFetch(), frigateLiveStream() (+12 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (35): checkTrainLinesAlarm(), ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey(), buildAlarmMessage() (+27 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+32 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.11
Nodes (29): streamChat(), AssistantImage, addUsage(), CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE (+21 more)

### Community 22 - "voice.ts"
Cohesion: 0.08
Nodes (16): FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeVoskClient, FakeWorkletNode, installVoiceFakes(), Listener (+8 more)

### Community 23 - "tuyaRoutes"
Cohesion: 0.10
Nodes (13): grantCreatorOrRollback(), tuyaRoutes, TuyaStatusEntry, fullStatusByDevice, handleDeviceReport(), handleOnlineChange(), handlePulsarMessage(), handleSensorReport() (+5 more)

### Community 24 - "authz.ts"
Cohesion: 0.06
Nodes (42): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers, ALL_ACTIONS, ALL_READABLE (+34 more)

### Community 25 - "tuya-db.ts"
Cohesion: 0.14
Nodes (16): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, chain, fakeDbCalls, fakeDbResults, installFakeDb() (+8 more)

### Community 26 - "recordings.ts"
Cohesion: 0.12
Nodes (24): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, key(), prepareRecording(), prune() (+16 more)

### Community 27 - "GmailService"
Cohesion: 0.14
Nodes (11): defaultAccount(), gmailTools(), requireScope(), resolveLabel(), cleanAccessCodeEmails(), extractPayslips(), buildRawMessage(), encodeHeader() (+3 more)

### Community 28 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.08
Nodes (32): Drawer(), Props, DASHBOARD_LIST, DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, GlobalDrawerProvider() (+24 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "voice-assistant/index.test.tsx"
Cohesion: 0.09
Nodes (19): controlledStream(), holdChat(), ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER (+11 more)

### Community 31 - "useConfirm"
Cohesion: 0.21
Nodes (12): ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmState, DEFAULT_STATE, useConfirm(), useConfirmState(), Ask() (+4 more)

### Community 32 - "router.ts"
Cohesion: 0.09
Nodes (39): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached() (+31 more)

### Community 34 - "sensors.ts"
Cohesion: 0.14
Nodes (13): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaSensorKind, tuyaSensorReadings, tuyaSensors, KIND_BY_CATEGORY (+5 more)

### Community 35 - "agent.ts"
Cohesion: 0.12
Nodes (18): @openrouter/agent, EmitStreamEvent, AssistantAgent, buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage, log (+10 more)

### Community 36 - "assistant/index.ts"
Cohesion: 0.11
Nodes (23): ChatRequestBody, assistantUserSettings, log, VOSK_MODEL_FILE, AssistantConfig, AssistantSettings, ChatBody, ChatReply (+15 more)

### Community 37 - "helpers.ts"
Cohesion: 0.07
Nodes (20): DEFAULT_IMAGE_MODEL, ImageGenerationService, FakeRecognizer, trash(), row, spies, cal, spies (+12 more)

### Community 38 - "network.test.ts"
Cohesion: 0.20
Nodes (7): CABO, fake, found, registry, sent, store, WIFI

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "service/images.ts"
Cohesion: 0.09
Nodes (18): StoredImage, assistantRoutes, toChatRequest(), toSummary(), buildInput(), ChatRequest, toMessageView(), ConversationService (+10 more)

### Community 41 - "openinference.ts"
Cohesion: 0.05
Nodes (66): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, httpClientDuration, asArray(), asNumber() (+58 more)

### Community 42 - "withSpan"
Cohesion: 0.18
Nodes (9): node-ssh, withSpan(), GeneratedImage, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, runSshCommand(), tracer (+1 more)

### Community 43 - "assistant/index.test.ts"
Cohesion: 0.07
Nodes (20): authzTestOverride, installTestAuthz(), TEST_USER, saved, url(), call(), send(), spies (+12 more)

### Community 44 - "service/client.ts"
Cohesion: 0.11
Nodes (20): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClient, TpLinkClientOptions, tracer, withSpan(), aesDecrypt() (+12 more)

### Community 45 - "describe.ts"
Cohesion: 0.14
Nodes (16): DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items, LOG_TYPES (+8 more)

### Community 46 - "motiva.ts"
Cohesion: 0.12
Nodes (25): LegCard(), LINE_COLORS, NowData, motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse, COMMUTE_LEGS (+17 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.06
Nodes (45): Button(), ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS (+37 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.13
Nodes (21): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy(), BRAZILIAN_HOLIDAYS_CALENDAR_ID (+13 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (19): dayLabel(), dayRange(), DaySummary, FrigateEvent, getJson(), HistoryTab(), hourOf(), unix() (+11 more)

### Community 50 - "openapi.ts"
Cohesion: 0.13
Nodes (18): author, email, name, url, description, displayName, license, name (+10 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "service/index.ts"
Cohesion: 0.11
Nodes (36): LAST_MANAGER, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, createResourceGrant(), createRouteGrant(), deleteResourceGrant() (+28 more)

### Community 53 - "server/index.ts"
Cohesion: 0.13
Nodes (16): elysia, @elysia/static, builtAssets(), jobRegistry, app, devOverrideWarning, server, voskAssetRoutes (+8 more)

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
Cohesion: 0.15
Nodes (19): DEVICE_AS_SENSOR, SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery, includeHiddenQuery (+11 more)

### Community 58 - "nearby-bus/model.ts"
Cohesion: 0.09
Nodes (43): nearbyBusRoutes, Arrival, CATALOG_URL, DEFAULT_SPEED_KMH, MAX_ARRIVALS, NEARBY_BUS_LINES, PortalLine, PortalRoute (+35 more)

### Community 59 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.08
Nodes (15): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+7 more)

### Community 61 - "ServerMetricsService"
Cohesion: 0.23
Nodes (5): serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), parseUnitValue(), ServerMetricsService

### Community 62 - "NearbyBusMap.tsx"
Cohesion: 0.20
Nodes (17): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+9 more)

### Community 63 - "PlatformFormModal/index.tsx"
Cohesion: 0.21
Nodes (17): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HistoryModal(), isValidPlatform(), PlatformFields(), PlatformFormModal() (+9 more)

### Community 64 - "pulsar/client.ts"
Cohesion: 0.16
Nodes (20): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+12 more)

### Community 65 - "logWarn"
Cohesion: 0.26
Nodes (10): logWarn(), CircuitBreakerState, CONFIG, errorStates, getCircuitBreakerState(), log, recordError(), recordSuccess() (+2 more)

### Community 66 - "network.ts"
Cohesion: 0.15
Nodes (21): tplinkDevices, tplinkInterfaces, discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply() (+13 more)

### Community 67 - "dvrip.ts"
Cohesion: 0.11
Nodes (21): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_OK (+13 more)

### Community 68 - "alarms.ts"
Cohesion: 0.15
Nodes (16): logInfo(), log, sweepAssistantImages(), sweepOrphanImages(), ALARM_CONFIGS, ALARM_SERVER_PORT, EVENT_LABELS, extractMessages() (+8 more)

### Community 69 - "CameraPage/index.test.tsx"
Cohesion: 0.09
Nodes (10): pick(), d(), devices, order(), calls, devices, online, NOT_LINKED (+2 more)

### Community 70 - "instrumentFrontend.ts"
Cohesion: 0.15
Nodes (15): fetchRumConfig(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), APP_VERSION, @openobserve/browser-rum, @opentelemetry/instrumentation-document-load (+7 more)

### Community 71 - "instrumentLogger.ts"
Cohesion: 0.10
Nodes (28): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/sdk-logs, @opentelemetry/sdk-metrics, elysiaOtel, LogAttrs (+20 more)

### Community 72 - "birthday/index.tsx"
Cohesion: 0.19
Nodes (13): getBirthdayEdenClient(), EventFormModal(), EventFormValues, birthdayDashboard, EventRow, MONTHS, WEEKDAYS, NOT_FOUND (+5 more)

### Community 73 - "DeviceTab.test.tsx"
Cohesion: 0.11
Nodes (12): registerServiceWorker(), calls, frente, imported, info, ITEMS, recordings, render() (+4 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "ErrorBoundary.test.tsx"
Cohesion: 0.11
Nodes (15): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+7 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.10
Nodes (24): buildTopology(), hexOnly(), join(), shortConnection(), Topology, TopologyDevice, TopologyEdge, TopologyKind (+16 more)

### Community 77 - "NetworkMap.tsx"
Cohesion: 0.11
Nodes (27): along(), Dir, dist(), DOT_R, ends(), Entry, Label, labelFor() (+19 more)

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "pulsar/index.ts"
Cohesion: 0.28
Nodes (8): logError(), PulsarMessage, log, recordError(), recordEvent(), REGIONS, startConnectionSpan(), tracer

### Community 81 - "MessageMarkdown.tsx"
Cohesion: 0.33
Nodes (5): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, react-markdown, remark-gfm

### Community 82 - "gotify.ts"
Cohesion: 0.10
Nodes (22): getLogger(), sendBirthdayMessage(), buildBirthdayMessage(), Classification, classificationSchema, destinationFor(), PAYSLIP_SENDERS, summarySchema (+14 more)

### Community 83 - "cameras/service/devices.test.ts"
Cohesion: 0.14
Nodes (12): createFakeDb(), fake, sent, fake, okClient, row, seenCreds, creds() (+4 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "status-platform/index.test.tsx"
Cohesion: 0.21
Nodes (8): calls, history(), historyFn(), iso(), now, realRecharts, rows, submit()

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
Cohesion: 0.12
Nodes (17): instrumentDb(), parseStatement(), runTraced(), traceQuery(), headerAttributes(), instrumentGaxios(), patch(), recordBody() (+9 more)

### Community 91 - "renderWithProviders"
Cohesion: 0.08
Nodes (22): renderWithProviders(), calls, lines(), r, reset(), st(), calls, camera (+14 more)

### Community 92 - "service/gmail.ts"
Cohesion: 0.14
Nodes (15): RFC-2047, googleapis, EmailContent, EmailLabel, EmailSummary, SendInput, chain, installDb() (+7 more)

### Community 93 - "transcriber.ts"
Cohesion: 0.24
Nodes (10): Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript(), downsample() (+2 more)

### Community 94 - "train-status/index.test.tsx"
Cohesion: 0.16
Nodes (11): fakeRecharts(), history, realRecharts, speedtest, calls, history(), historyFn(), iso() (+3 more)

### Community 95 - "tuya/service/devices.ts"
Cohesion: 0.09
Nodes (21): @tuya/tuya-connector-nodejs, DeviceCommand, DATA_CENTERS, getDeviceDetail(), getDevicesMacs(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands() (+13 more)

### Community 96 - "calendarReminders.ts"
Cohesion: 0.27
Nodes (10): endOfTodayISO(), formatEventMessage(), formatSaoPaulo(), getPending(), NON_EVENTS, PendingReminder, scheduleCalendarMessages(), sendScheduledMessages() (+2 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, assistant:model, assistant:voices, build:web, db:studio, db:sync, dev, lint (+3 more)

### Community 99 - "transport/index.tsx"
Cohesion: 0.09
Nodes (32): getMotivaTrilhosEdenClient(), eta(), LineDiagram(), shortName(), STATUS_STYLE, getTrainStatusEdenClient(), Card(), Props (+24 more)

### Community 102 - "public-render.tsx"
Cohesion: 0.12
Nodes (10): ensureCloudflareBypass(), ConfirmDialog(), ConfirmProvider(), ToastContainer(), ToastProvider(), root, GeoCb, realGeo (+2 more)

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "SensorHistoryChart.tsx"
Cohesion: 0.25
Nodes (15): formatTime(), isConnected(), Point, RouterStatusChart(), bucketCount(), downsample(), evenTicks(), formatTime() (+7 more)

### Community 105 - "react"
Cohesion: 0.09
Nodes (20): getServerMetricsEdenClient(), formatTime(), MemoryChart(), Point, formatTime(), NetworkChart(), Point, formatTime() (+12 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "ssh.test.ts"
Cohesion: 0.18
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 108 - "cloudflare/index.test.ts"
Cohesion: 0.13
Nodes (13): cloudflare, bypassToken, cloudflare, cloudflareRoutes, CloudflareRules, checkIfIsValid, cloudflareRoutes, createToken (+5 more)

### Community 109 - "camerasRoutes"
Cohesion: 0.30
Nodes (5): cameraCall(), camerasRoutes, CameraInput, NetworkSettingsInput, CameraDeviceService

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
Nodes (15): MANAGER_ROUTE_KEY, alarmServer, envKeys, gaxios, log, once, pulsar, realAlarms (+7 more)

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
Cohesion: 0.15
Nodes (11): trainStatusRoutes, checkTrainLinesStatus(), newestFirst(), TrainStatusService, buildSegments(), ccrBody, cptmBody, fake (+3 more)

### Community 121 - "state.ts"
Cohesion: 0.12
Nodes (14): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, TuyaEventBus, tuyaEvents, DeviceState (+6 more)

### Community 122 - "google/index.ts"
Cohesion: 0.29
Nodes (10): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+2 more)

### Community 123 - "service/collect.ts"
Cohesion: 0.17
Nodes (13): DiscoSchema, historyQuery, MemoriaSchema, RedeSchema, SistemaStatus, SistemaStatusSchema, Page, SnapshotRow (+5 more)

### Community 124 - "microphone.ts"
Cohesion: 0.12
Nodes (21): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, Microphone, openDevice() (+13 more)

### Community 125 - "db/sync.ts"
Cohesion: 0.19
Nodes (9): DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), database, error, log (+1 more)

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

### Community 132 - "cameras/service/settings.ts"
Cohesion: 0.10
Nodes (26): cameraDevices, camerasSchema, presetThumbnails, cameraBody, cameraSettingsBody, CameraSettingsInput, formatBody, networkSettingsBody (+18 more)

### Community 133 - "tuya-recharts.tsx"
Cohesion: 0.27
Nodes (6): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts()

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.14
Nodes (17): AssistantMessage, MessageProps, assistant, assistantConversations, assistantMessages, StoredAction, AssistantAction, AssistantUsage (+9 more)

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

### Community 143 - "agent.test.ts"
Cohesion: 0.18
Nodes (5): FakeOpenRouter, Message, requests, RunnableTool, spies

### Community 145 - "train-status/model.ts"
Cohesion: 0.31
Nodes (7): FailureSummary, MONITORED_LINE_CODES, TrainCompany, TrainLineData, TrainLineStatus, StatusCheck, StatusSegment

### Community 155 - "conversation.test.ts"
Cohesion: 0.28
Nodes (3): makeFakeDb(), fake, fake

### Community 156 - "cameras/service/devices.ts"
Cohesion: 0.23
Nodes (12): blockedUntil, CONFIG_ITEMS, inFlight, LOGIN_BLOCK_MS, redactSecrets(), tracer, arrayBufferToHex(), decryptRouterPassword() (+4 more)

### Community 157 - "cloudflareSpeedtest.ts"
Cohesion: 0.48
Nodes (6): CloudflareSpeedtestResult, measureDownloadMbps(), measureLatencyMs(), measureUploadMbps(), median(), runCloudflareSpeedtest()

### Community 158 - "cron.ts"
Cohesion: 0.13
Nodes (13): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, cacheRequests (+5 more)

### Community 159 - "useToast"
Cohesion: 0.09
Nodes (46): typeClasses, typeIcons, Toast, ToastAction, ToastContext, ToastContextValue, ToastType, useToast() (+38 more)

### Community 160 - "DatePicker.tsx"
Cohesion: 0.33
Nodes (9): DatePicker(), iso(), MONTHS, pad(), parse(), Props, show(), WEEKDAYS (+1 more)

### Community 161 - "NowTab.test.tsx"
Cohesion: 0.38
Nodes (6): base(), calls, legs, line(), r, stop()

### Community 162 - "ResourceType"
Cohesion: 0.47
Nodes (6): Catalog, ResourceGrantRow, ResourceGrantView, ResourceOption, ResourceAction, ResourceType

### Community 163 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

### Community 164 - "reservationAlert.test.ts"
Cohesion: 0.40
Nodes (4): cam, fake, sent, store

### Community 168 - "BusLines.test.tsx"
Cohesion: 0.52
Nodes (6): calls, catalog, defaults(), lookup(), overview(), reply

### Community 173 - "tplink/index.tsx"
Cohesion: 0.06
Nodes (46): Props, Variant, variantClasses, Input(), Props, Modal(), Props, Option (+38 more)

### Community 174 - "router.test.ts"
Cohesion: 0.47
Nodes (5): baseHandlers(), fake, MAC(), queueDb(), wanRow

## Knowledge Gaps
- **1147 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1142 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1456 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `MeContext.tsx`, `permissions/index.tsx`, `tuya-recharts.tsx`, `@testing-library/react`, `PresetForm/index.tsx`, `dash-api.ts`, `NowTab.tsx`, `tuya/component/DeviceDrawerContent/index.tsx`, `schema.ts`, `package.json`, `VoiceAssistantContext/index.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `voice-assistant/index.test.tsx`, `useToast`, `DatePicker.tsx`, `useConfirm`, `NowTab.test.tsx`, `LineSearch.test.tsx`, `BusLines.test.tsx`, `tplink/index.tsx`, `motiva.ts`, `voice-assistant/index.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `provider.test.tsx`, `NearbyBusMap.tsx`, `PlatformFormModal/index.tsx`, `CameraPage/index.test.tsx`, `birthday/index.tsx`, `DeviceTab.test.tsx`, `ErrorBoundary.test.tsx`, `Topology/index.tsx`, `NetworkMap.tsx`, `nearby-bus/index.test.tsx`, `MessageMarkdown.tsx`, `tplink/index.test.tsx`, `status-platform/index.test.tsx`, `renderWithProviders`, `train-status/index.test.tsx`, `transport/index.tsx`, `public-render.tsx`, `SensorHistoryChart.tsx`, `NearbyBusMap.test.tsx`?**
  _High betweenness centrality (0.234) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `tuya-tools.test.ts`, `cameras/service/settings.ts`, `service/conversation.ts`, `accounts.ts`, `package.json`, `platforms.ts`, `authz.ts`, `cameras/service/devices.ts`, `router.ts`, `sensors.ts`, `assistant/index.ts`, `service/index.ts`, `network.ts`, `alarms.ts`, `birthday/index.tsx`, `tuya/service/devices.ts`, `cloudflare/index.test.ts`, `train-status.test.ts`, `state.ts`, `service/collect.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `authentik/index.ts`, `cameras/service/settings.ts`, `package.json`, `safeEnvGet`, `agent.ts`, `assistant/index.ts`, `motiva.ts`, `service/calendar.ts`, `service/index.ts`, `server/index.ts`, `tuya/index.ts`, `nearby-bus/model.ts`, `tplink/index.ts`, `PlatformFormModal/index.tsx`, `birthday/index.tsx`, `gotify.ts`, `service/gmail.ts`, `cloudflare/index.test.ts`, `train-status.test.ts`, `google/index.ts`, `service/collect.ts`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1147 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `tuya-tools.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10507246376811594 - nodes in this community are weakly interconnected._
- **Should `train-status/service/fetchers/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14962121212121213 - nodes in this community are weakly interconnected._