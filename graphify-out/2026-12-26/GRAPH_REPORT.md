# Graph Report - integra  (2026-12-26)

## Corpus Check
- 604 files · ~305,948 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3961 nodes · 9781 edges · 194 communities (175 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 218 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1ee108b9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useToast
- google/index.ts
- train-status.test.ts
- tuya/service/devices.ts
- instrumentFrontend.ts
- sourceMaps.ts
- react
- tuya/component/DeviceDrawerContent/index.tsx
- dash-api.ts
- detect.ts
- BusLines.tsx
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
- tuyaRoutes
- authz.ts
- tuya/index.test.ts
- recordings.ts
- GmailService
- Button.tsx
- StatusHistory/index.tsx
- permissions/index.tsx
- ErrorBoundary.test.tsx
- router.ts
- documents/service/catalog.ts
- audio.ts
- assistantRoutes
- eta.test.ts
- voice-assistant/index.test.tsx
- TuyaMessageSubscribeWebsocket
- sw.test.ts
- agent.ts
- openinference.ts
- server-metrics.test.ts
- cloudflare/index.test.ts
- service/client.ts
- DeviceService
- motiva.ts
- voice-assistant/index.tsx
- service/calendar.ts
- HistoryTab.tsx
- server/index.ts
- devDependencies
- service/index.ts
- cameras/index.ts
- deviceState.ts
- LiveVideo.test.tsx
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- fail
- train-status/model.ts
- tplink/index.ts
- describe.ts
- NowTab.tsx
- PlatformFormModal/index.tsx
- voice.ts
- NetworkMap.tsx
- calendarReminders.ts
- dvrip.ts
- provider.test.tsx
- withSpan
- files.ts
- instrumentHttpServer.ts
- LineSearch.tsx
- tuya/index.tsx
- compilerOptions
- google-services.test.ts
- Topology/index.tsx
- permissions/index.ts
- service/gmail.ts
- Backend
- tplink-db.ts
- TypedText.tsx
- status-platform/index.test.tsx
- speaker.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- documents/index.test.tsx
- TuyaEventBus
- Routes
- What You Must Do When Invoked
- users.ts
- Toast.tsx
- writeDocument
- transcriber.ts
- NearbyBusMap.test.tsx
- gotify.ts
- network.ts
- Ciclo de uma rodada
- scripts
- train-status/index.test.tsx
- stacking.test.ts
- emtu.ts
- Triggers
- GlobalDrawerContext/index.tsx
- SensorHistoryChart.tsx
- Flow
- server/index.test.ts
- instrumentLogger.ts
- DatePicker.tsx
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- LineDiagram.tsx
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- pulsar/client.ts
- state.ts
- nearby-bus/index.test.tsx
- withSpan.ts
- wakeWord.ts
- tuya-tools.test.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- tools/documents.ts
- Integra
- cameras/service/devices.ts
- documents/documents.test.ts
- AGENTS.md
- assistant/index.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- service/images.ts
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
- camerasRoutes
- helpers/auth.ts
- train-status/service/checks.ts
- DeviceTab.test.tsx
- birthday/index.tsx
- eta.ts
- key
- routerTelemetry.ts
- train-status/component/HistoryModal/index.tsx
- logWarn
- cron.ts
- tools/birthday.ts
- concatUrlAndResolveTrallingSlash.ts
- db/sync.ts
- agent.test.ts
- ServerMetricsService
- pulsar/index.ts
- microphone.ts
- handler.ts
- PresetPanel.test.tsx
- tools/gmail.ts
- NowTab.test.tsx
- RecordingsList.test.tsx
- modules-db.ts
- speechStream.ts
- db/auth.ts
- cron.test.ts
- Documents
- cloudflareBypass.test.ts
- documents/index.ts
- cloudflarerules.ts
- window
- cloudflareSpeedtest.ts
- FailureHistory.tsx
- StationSearch.tsx
- crons.test.ts
- router.test.ts
- HistoryService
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

## Communities (194 total, 19 thin omitted)

### Community 0 - "useToast"
Cohesion: 0.06
Nodes (59): useConfirm(), useToast(), CardSkeleton(), HistoryModal(), TrainStatusDashboard(), getCamerasEdenClient(), CameraDescription, cameras() (+51 more)

### Community 1 - "google/index.ts"
Cohesion: 0.21
Nodes (12): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+4 more)

### Community 2 - "train-status.test.ts"
Cohesion: 0.11
Nodes (29): ProcessedTrainLine, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine, fetchCPTMLines(), processCPTMLines(), getTrainLinesStatus() (+21 more)

### Community 3 - "tuya/service/devices.ts"
Cohesion: 0.13
Nodes (18): @tuya/tuya-connector-nodejs, DATA_CENTERS, getDeviceDetail(), getDevicesMacs(), getDevicesStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice (+10 more)

### Community 4 - "instrumentFrontend.ts"
Cohesion: 0.16
Nodes (16): fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), APP_VERSION, @openobserve/browser-logs (+8 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.15
Nodes (21): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+13 more)

### Community 6 - "react"
Cohesion: 0.06
Nodes (51): CameraCard(), LiveVideo(), react, @testing-library/react, pick(), Call, fail(), Handler (+43 more)

### Community 7 - "tuya/component/DeviceDrawerContent/index.tsx"
Cohesion: 0.10
Nodes (46): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), Props, Switch() (+38 more)

### Community 8 - "dash-api.ts"
Cohesion: 0.11
Nodes (20): ApiCall, Handler, Reply, useApi(), calls, lines(), r, reset() (+12 more)

### Community 9 - "detect.ts"
Cohesion: 0.15
Nodes (10): openvino-node, COCO_CLASSES, compile(), detectObjects(), extractFrames(), labelsAbove(), toTensorData(), tracer (+2 more)

### Community 10 - "BusLines.tsx"
Cohesion: 0.19
Nodes (13): BusLines(), DAY_OPTIONS, EXTRA_LINES_KEY, LineCard(), money(), savedExtraLines(), getNearbyBusEdenClient(), EmtuTab() (+5 more)

### Community 11 - "tplink/index.tsx"
Cohesion: 0.08
Nodes (33): Input(), Props, Modal(), Props, Option, Props, Select(), getTplinkEdenClient() (+25 more)

### Community 12 - "guard.ts"
Cohesion: 0.12
Nodes (38): zod, toDataUrl(), allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView() (+30 more)

### Community 13 - "accounts.ts"
Cohesion: 0.18
Nodes (15): AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary, oauthCredentials(), redirectUri(), ALL_SCOPES (+7 more)

### Community 14 - "schema.ts"
Cohesion: 0.06
Nodes (35): DiskUsage(), usageColor(), drizzle-kit, drizzle-orm, birthday, birthdayEvents, cronJobSettings, crons (+27 more)

### Community 15 - "package.json"
Cohesion: 0.07
Nodes (34): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+26 more)

### Community 16 - "platforms.ts"
Cohesion: 0.06
Nodes (51): platforms, platformStatusChecks, platformStatusEnum, platformTypeEnum, statusPlatform, statusPlatformRoutes, checkPlatformsStatus(), FIXED_URL_PLATFORMS (+43 more)

### Community 17 - "cameras/service/settings.ts"
Cohesion: 0.10
Nodes (27): CameraSettingsInput, configPatcher(), applyCameraSettings(), captureThumbnail(), changePreset(), Config, continuousPtz(), ContinuousPtzCommand (+19 more)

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
Nodes (16): addUsage(), AssistantState, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE, readWakePreference() (+8 more)

### Community 22 - "MeContext.tsx"
Cohesion: 0.11
Nodes (23): Content(), initialsOf(), Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant (+15 more)

### Community 23 - "tuyaRoutes"
Cohesion: 0.11
Nodes (4): tuyaRoutes, PresetService, handleSensorReport(), SensorService

### Community 24 - "authz.ts"
Cohesion: 0.06
Nodes (47): jobRegistry, cronsRoutes, SCHEDULE_LABELS, CronSettingsService, meRoutes, grantCreatorOrRollback(), ALL_ACTIONS, ALL_READABLE (+39 more)

### Community 25 - "tuya/index.test.ts"
Cohesion: 0.08
Nodes (28): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, createTuyaDb(), installFakeDb(), resetFakeDb(), grant() (+20 more)

### Community 26 - "recordings.ts"
Cohesion: 0.10
Nodes (25): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+17 more)

### Community 27 - "GmailService"
Cohesion: 0.22
Nodes (4): attachment(), googleRoutes, cleanAccessCodeEmails(), GmailService

### Community 28 - "Button.tsx"
Cohesion: 0.17
Nodes (29): Button(), Props, Variant, variantClasses, Collection, contentUrl(), Entry, errorMessage() (+21 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "permissions/index.tsx"
Cohesion: 0.11
Nodes (20): getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants, isResourceFullyGranted(), KIND_LABELS, matchesSearch() (+12 more)

### Community 31 - "ErrorBoundary.test.tsx"
Cohesion: 0.11
Nodes (16): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+8 more)

### Community 32 - "router.ts"
Cohesion: 0.09
Nodes (39): normalizeMac(), addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices() (+31 more)

### Community 33 - "documents/service/catalog.ts"
Cohesion: 0.22
Nodes (16): documentCollections, documentEntries, documents, answer(), documentsRoutes, assertPathFree(), createCollection(), createEntry() (+8 more)

### Community 34 - "audio.ts"
Cohesion: 0.10
Nodes (24): acquireElevenLabsSlot(), AudioService, DEFAULT_ELEVENLABS_MODEL, DEFAULT_TTS_MODEL, DEFAULT_VOICE, ELEVENLABS_API_URL, ELEVENLABS_OUTPUT_FORMAT, ELEVENLABS_RETRY_DELAYS_MS (+16 more)

### Community 35 - "assistantRoutes"
Cohesion: 0.12
Nodes (12): StoredImage, assistantRoutes, toChatRequest(), toSummary(), ChatRequest, ConversationService, titleFrom(), ImageStorage (+4 more)

### Community 36 - "eta.test.ts"
Cohesion: 0.18
Nodes (15): PortalVehicle, alongRoute(), decodePolyline(), findNearbyStops(), haversine(), rad(), SAT, SUN (+7 more)

### Community 37 - "voice-assistant/index.test.tsx"
Cohesion: 0.09
Nodes (19): controlledStream(), holdChat(), ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER (+11 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "agent.ts"
Cohesion: 0.08
Nodes (26): @openrouter/agent, AssistantSettings, EmitStreamEvent, AssistantAgent, buildInput(), buildInstructions(), DEFAULT_MODEL, guardActionClaims() (+18 more)

### Community 41 - "openinference.ts"
Cohesion: 0.10
Nodes (42): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, httpClientDuration, asArray(), asNumber() (+34 more)

### Community 42 - "server-metrics.test.ts"
Cohesion: 0.21
Nodes (10): DiscoSchema, historyQuery, MemoriaSchema, RedeSchema, SistemaStatus, SistemaStatusSchema, fake, realSsh (+2 more)

### Community 43 - "cloudflare/index.test.ts"
Cohesion: 0.20
Nodes (8): checkIfIsValid, cloudflareRoutes, createToken, FakeRules, inativateToken, Jar, realService, restoreAuthz

### Community 44 - "service/client.ts"
Cohesion: 0.11
Nodes (20): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClient, TpLinkClientOptions, tracer, withSpan(), aesDecrypt() (+12 more)

### Community 45 - "DeviceService"
Cohesion: 0.17
Nodes (4): DeviceCommand, getDeviceStatus(), DeviceService, mergedStatus()

### Community 46 - "motiva.ts"
Cohesion: 0.12
Nodes (25): LegCard(), LINE_COLORS, NowData, motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse, COMMUTE_LEGS (+17 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.06
Nodes (35): ASSISTANT_PAGE_ID, useVoiceAssistant(), Orb(), STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY, toolActivity(), DELAYS_MS (+27 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.15
Nodes (14): onEventCalendar(), BRAZILIAN_HOLIDAYS_CALENDAR_ID, Calendar, CalendarService, clampResults(), EventInput, EventQuery, formatEvent() (+6 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (18): CatalogEvent, Clip, dayLabel(), dayRange(), DaySummary, getJson(), HistoryTab(), hourOf() (+10 more)

### Community 50 - "server/index.ts"
Cohesion: 0.09
Nodes (27): author, email, name, url, description, displayName, license, name (+19 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "service/index.ts"
Cohesion: 0.13
Nodes (25): Catalog, deleteRouteGrant(), GrantStatus, isLastManager(), listResourceGrantRows(), listRouteGrantRows(), listUserGrants(), log (+17 more)

### Community 53 - "cameras/index.ts"
Cohesion: 0.19
Nodes (18): cameraBody, cameraPasswordBody, cameraSettingsBody, cameraUserBody, cameraUserUpdateBody, catalogFileQuery, eventsQuery, formatBody (+10 more)

### Community 54 - "deviceState.ts"
Cohesion: 0.15
Nodes (22): clamp(), hsvToRgb(), rgbToHex(), rgbToHsv(), MAX_SWITCH_CHANNELS, percentToRaw(), WORK_MODES, WorkMode (+14 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.22
Nodes (15): DEVICE_AS_SENSOR, SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery, includeHiddenQuery (+7 more)

### Community 58 - "fail"
Cohesion: 0.10
Nodes (14): fail(), calls, rows, submit(), calls, calls, calls, dev() (+6 more)

### Community 59 - "train-status/model.ts"
Cohesion: 0.36
Nodes (6): COMPANY_NAMES, TrainCompany, TrainLineData, TrainLineStatus, StatusCheck, StatusSegment

### Community 60 - "tplink/index.ts"
Cohesion: 0.11
Nodes (11): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+3 more)

### Community 61 - "describe.ts"
Cohesion: 0.14
Nodes (16): DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items, LOG_TYPES (+8 more)

### Community 62 - "NowTab.tsx"
Cohesion: 0.11
Nodes (34): etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), lineColor(), placeName(), streetName(), Arrival (+26 more)

### Community 63 - "PlatformFormModal/index.tsx"
Cohesion: 0.23
Nodes (15): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HistoryModal(), isValidPlatform(), PlatformFields(), PlatformFormModal() (+7 more)

### Community 64 - "voice.ts"
Cohesion: 0.08
Nodes (16): FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeVoskClient, FakeWorkletNode, installVoiceFakes(), Listener (+8 more)

### Community 65 - "NetworkMap.tsx"
Cohesion: 0.10
Nodes (28): along(), Dir, dist(), DOT_R, ends(), Entry, Label, labelFor() (+20 more)

### Community 66 - "calendarReminders.ts"
Cohesion: 0.24
Nodes (11): endOfTodayISO(), formatEventMessage(), formatSaoPaulo(), getPending(), NON_EVENTS, PendingReminder, scheduleCalendarMessages(), sendScheduledMessages() (+3 more)

### Community 67 - "dvrip.ts"
Cohesion: 0.13
Nodes (20): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_NO_FILE (+12 more)

### Community 68 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 69 - "withSpan"
Cohesion: 0.10
Nodes (22): node-ssh, withSpan(), Classification, classificationSchema, destinationFor(), extractPayslips(), PAYSLIP_SENDERS, ChatCompletionResponse (+14 more)

### Community 70 - "files.ts"
Cohesion: 0.21
Nodes (16): UPLOAD_PREFIX, browse(), call(), connect(), Done, Entry, listEntry(), Listing (+8 more)

### Community 71 - "instrumentHttpServer.ts"
Cohesion: 0.14
Nodes (16): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/sdk-metrics, appResource, SERVICE_NAME, shutdownRouterTelemetry(), Flushable (+8 more)

### Community 72 - "LineSearch.tsx"
Cohesion: 0.22
Nodes (9): detail(), LineSearch(), norm(), Props, suggest(), CatalogLine, catalog, field() (+1 more)

### Community 73 - "tuya/index.tsx"
Cohesion: 0.11
Nodes (28): getTuyaEdenClient(), ApplyPresetModal(), Props, TuyaDeviceDrawer(), NewDeviceForm(), NewPresetForm(), NewSensorForm(), Props (+20 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "google-services.test.ts"
Cohesion: 0.21
Nodes (8): googleapis, createGoogleDb(), real, env, { installDb, restoreDb, state }, auth, { installDb, restoreDb }, spies

### Community 76 - "Topology/index.tsx"
Cohesion: 0.07
Nodes (34): DeviceGrid(), Filter, FILTERS, GridDevice, kindLabel(), rank(), buildTopology(), hexOnly() (+26 more)

### Community 77 - "permissions/index.ts"
Cohesion: 0.23
Nodes (14): LAST_MANAGER, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, createResourceGrant(), createRouteGrant(), deleteResourceGrant() (+6 more)

### Community 78 - "service/gmail.ts"
Cohesion: 0.23
Nodes (9): RFC-2047, buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader(), findHeader(), SendInput (+1 more)

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "tplink-db.ts"
Cohesion: 0.07
Nodes (22): createFakeDb(), fake, sent, fake, okClient, row, seenCreds, stopGo2rtc (+14 more)

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "status-platform/index.test.tsx"
Cohesion: 0.11
Nodes (14): malformed(), calls, Cfg, resourceOptions, routeOptions, users, calls, history() (+6 more)

### Community 83 - "speaker.ts"
Cohesion: 0.42
Nodes (8): createSpeech(), loadSpeech(), outputContext(), playChime(), playWaiting(), speak(), Speaking, Speech

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.17
Nodes (11): AssistantImage, MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted (+3 more)

### Community 86 - "documents/index.test.tsx"
Cohesion: 0.11
Nodes (14): calls, cancel(), click(), collections, confirmWith(), entries, file, folder (+6 more)

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "users.ts"
Cohesion: 0.13
Nodes (24): CameraPasswordInput, CameraUserInput, CameraUserUpdateInput, cameraReplied(), connect(), redactSecrets(), DvripClient, DvripError (+16 more)

### Community 91 - "Toast.tsx"
Cohesion: 0.10
Nodes (24): ConfirmDialog(), ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmProvider(), ConfirmState, DEFAULT_STATE, useConfirmState() (+16 more)

### Community 92 - "writeDocument"
Cohesion: 0.18
Nodes (4): readFolder(), Sftp, Stats, writeDocument()

### Community 93 - "transcriber.ts"
Cohesion: 0.22
Nodes (11): Microphone, Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript() (+3 more)

### Community 94 - "NearbyBusMap.test.tsx"
Cohesion: 0.18
Nodes (10): appended, created, fakeGoogle(), idleCallbacks, imported, markers, paths, point() (+2 more)

### Community 95 - "gotify.ts"
Cohesion: 0.18
Nodes (12): authentikRoutes, loginFailedBody, generateMessage(), sendBirthdayMessage(), buildBirthdayMessage(), notifyGotify(), sendGotifyMessage(), gotify (+4 more)

### Community 96 - "network.ts"
Cohesion: 0.09
Nodes (29): discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer (+21 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, assistant:model, assistant:voices, build:web, camera:model, db:studio, db:sync, dev (+4 more)

### Community 99 - "train-status/index.test.tsx"
Cohesion: 0.16
Nodes (11): fakeRecharts(), history, realRecharts, speedtest, calls, history(), historyFn(), iso() (+3 more)

### Community 102 - "emtu.ts"
Cohesion: 0.18
Nodes (15): nearbyBusRoutes, CATALOG_URL, DayType, cache, fetchAllLines(), fetchLineCatalog(), fetchPortalLine(), fillBlankTables() (+7 more)

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.06
Nodes (47): Drawer(), Props, DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, useGlobalDrawer(), DASHBOARD_LIST (+39 more)

### Community 105 - "SensorHistoryChart.tsx"
Cohesion: 0.12
Nodes (24): formatTime(), MemoryChart(), Point, formatTime(), NetworkChart(), Point, formatTime(), Point (+16 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "server/index.test.ts"
Cohesion: 0.12
Nodes (16): MANAGER_ROUTE_KEY, guardedRoutes(), alarmServer, envKeys, gaxios, log, once, pulsar (+8 more)

### Community 108 - "instrumentLogger.ts"
Cohesion: 0.07
Nodes (40): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, getLogger(), LogAttrs, logError(), logInfo(), setupLoggerProvider(), ALARM_CONFIGS (+32 more)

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

### Community 114 - "LineDiagram.tsx"
Cohesion: 0.39
Nodes (6): getMotivaTrilhosEdenClient(), eta(), LineDiagram(), shortName(), STATUS_STYLE, getTrainStatusEdenClient()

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

### Community 120 - "pulsar/client.ts"
Cohesion: 0.21
Nodes (15): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+7 more)

### Community 121 - "state.ts"
Cohesion: 0.19
Nodes (13): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, DeviceState, Device (+5 more)

### Community 122 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 123 - "withSpan.ts"
Cohesion: 0.16
Nodes (10): headerAttributes(), instrumentGaxios(), patch(), recordBody(), serializeBody(), recordSpanError(), cjs, classes (+2 more)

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

### Community 130 - "tools/documents.ts"
Cohesion: 0.17
Nodes (21): account, attachmentIndex, documentTools(), extensionOf(), knownFolder(), knownFolders(), mailbox(), messageId (+13 more)

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "cameras/service/devices.ts"
Cohesion: 0.10
Nodes (19): cameraDevices, cameraRecordings, camerasSchema, presetThumbnails, NetworkSettingsInput, blockedUntil, CONFIG_ITEMS, inFlight (+11 more)

### Community 133 - "documents/documents.test.ts"
Cohesion: 0.16
Nodes (10): fakeRemote(), Node, sampleTree(), body, fake, remote, restoreAuthz, file (+2 more)

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "assistant/index.ts"
Cohesion: 0.08
Nodes (34): AssistantMessage, VoiceAssistantValue, MessageProps, assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction (+26 more)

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

### Community 142 - "service/images.ts"
Cohesion: 0.15
Nodes (12): log, sweepAssistantImages(), IMAGE_EXTENSIONS, IMAGE_ROUTE, IMAGE_URL_TTL_SECONDS, MAX_IMAGE_BYTES, ORPHAN_GRACE_MS, S3_ATTRS (+4 more)

### Community 143 - "chatStream.ts"
Cohesion: 0.29
Nodes (5): ChatRequestBody, streamChat(), frame(), REPLY, sent

### Community 145 - "live.ts"
Cohesion: 0.22
Nodes (8): CameraInput, CameraDeviceService, cameraLiveStream(), cameraSnapshot(), ensureGo2rtc(), tracer, waitUntilReady(), writeConfig()

### Community 155 - "camerasRoutes"
Cohesion: 0.21
Nodes (14): EVENT_LABELS, KINDS, cameraCall(), camerasRoutes, CatalogRecording, listEvents(), motionBuckets(), nextRecording() (+6 more)

### Community 156 - "helpers/auth.ts"
Cohesion: 0.14
Nodes (10): authzTestOverride, installTestAuthz(), TEST_USER, realService, restoreAuthz, service, fake, restartNetwork (+2 more)

### Community 157 - "train-status/service/checks.ts"
Cohesion: 0.25
Nodes (6): trainStatusRoutes, checkTrainLinesStatus(), FailureSummary, newestFirst(), TrainStatusService, buildSegments()

### Community 158 - "DeviceTab.test.tsx"
Cohesion: 0.13
Nodes (11): calls, frente, groups, info, ITEMS, rebootReply, recordings, render() (+3 more)

### Community 159 - "birthday/index.tsx"
Cohesion: 0.25
Nodes (11): getBirthdayEdenClient(), EventFormModal(), EventFormValues, Props, birthdayDashboard, EventRow, MONTHS, WEEKDAYS (+3 more)

### Community 160 - "eta.ts"
Cohesion: 0.19
Nodes (20): Arrival, DEFAULT_SPEED_KMH, MAX_ARRIVALS, PortalLine, PortalRoute, PortalStop, PREFERRED_STOP, RADIUS_M (+12 more)

### Community 161 - "key"
Cohesion: 0.17
Nodes (8): ws, key(), encrypt(), FakeWebSocket, installFakeWs(), frame(), make(), frame()

### Community 162 - "routerTelemetry.ts"
Cohesion: 0.24
Nodes (12): buildSnapshotAttributes(), countDevicesByInterface(), getRouterTelemetryPipeline(), reportRouterSnapshot(), ROUTER_OTLP_ENDPOINT_ENV, ROUTER_OTLP_HEADERS_ENV, RouterTelemetryPipeline, RouterStatus (+4 more)

### Community 163 - "train-status/component/HistoryModal/index.tsx"
Cohesion: 0.19
Nodes (12): Card(), Props, STATUS_DOT, STATUS_LABEL, HEALTHY_STATUSES, Props, StatusCheck, StatusSegment (+4 more)

### Community 164 - "logWarn"
Cohesion: 0.23
Nodes (10): logWarn(), CircuitBreakerState, CONFIG, errorStates, getCircuitBreakerState(), log, recordError(), recordSuccess() (+2 more)

### Community 165 - "cron.ts"
Cohesion: 0.11
Nodes (19): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, instrumentDb() (+11 more)

### Community 166 - "tools/birthday.ts"
Cohesion: 0.27
Nodes (6): BirthdayRow, birthdayTools(), MONTHS, toView(), birthdayRoutes, BirthdayService

### Community 168 - "db/sync.ts"
Cohesion: 0.19
Nodes (9): DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), database, error, log (+1 more)

### Community 169 - "agent.test.ts"
Cohesion: 0.04
Nodes (37): StreamEvent, DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, NO_PERMISSION (+29 more)

### Community 170 - "ServerMetricsService"
Cohesion: 0.26
Nodes (4): serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), ServerMetricsService

### Community 171 - "pulsar/index.ts"
Cohesion: 0.17
Nodes (12): TuyaRegionConfigEnum, CN, EU, IN, US, PulsarMessage, log, recordError() (+4 more)

### Community 172 - "microphone.ts"
Cohesion: 0.24
Nodes (10): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, openDevice(), openMicrophone() (+2 more)

### Community 173 - "handler.ts"
Cohesion: 0.31
Nodes (7): TuyaStatusEntry, fullStatusByDevice, handleDeviceReport(), handleOnlineChange(), handlePulsarMessage(), tracer, TuyaDeviceEvent

### Community 174 - "PresetPanel.test.tsx"
Cohesion: 0.20
Nodes (6): calls, LIST, render(), saved, thumb, write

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

### Community 180 - "db/auth.ts"
Cohesion: 0.29
Nodes (6): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers

### Community 181 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 182 - "Documents"
Cohesion: 0.40
Nodes (5): Concepts, Documents, Files, Search, Setup

### Community 184 - "documents/index.ts"
Cohesion: 0.19
Nodes (11): FilePreview(), browseQuery, CollectionBody, contentQuery, EntryBody, MAX_DOCUMENT_BYTES, PREVIEW_TYPES, PreviewKind (+3 more)

### Community 185 - "cloudflarerules.ts"
Cohesion: 0.32
Nodes (5): cloudflare, bypassToken, cloudflare, cloudflareRoutes, CloudflareRules

### Community 186 - "window"
Cohesion: 0.33
Nodes (4): registerServiceWorker(), nav, original, window()

### Community 187 - "cloudflareSpeedtest.ts"
Cohesion: 0.48
Nodes (6): CloudflareSpeedtestResult, measureDownloadMbps(), measureLatencyMs(), measureUploadMbps(), median(), runCloudflareSpeedtest()

### Community 188 - "FailureHistory.tsx"
Cohesion: 0.47
Nodes (5): cellStyle(), Heatmap(), HeatmapProps, percent(), PERIODS

### Community 189 - "StationSearch.tsx"
Cohesion: 0.47
Nodes (5): norm(), Props, SearchableStation, StationSearch(), suggest()

### Community 190 - "crons.test.ts"
Cohesion: 0.33
Nodes (4): envKeys, prev, realSettings, settings

### Community 191 - "router.test.ts"
Cohesion: 0.47
Nodes (5): baseHandlers(), fake, MAC(), queueDb(), wanRow

## Knowledge Gaps
- **1232 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1227 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1563 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `useToast`, `tuya/component/DeviceDrawerContent/index.tsx`, `dash-api.ts`, `BusLines.tsx`, `tplink/index.tsx`, `schema.ts`, `package.json`, `VoiceAssistantContext/index.tsx`, `MeContext.tsx`, `Button.tsx`, `StatusHistory/index.tsx`, `permissions/index.tsx`, `birthday/index.tsx`, `ErrorBoundary.test.tsx`, `DeviceTab.test.tsx`, `train-status/component/HistoryModal/index.tsx`, `voice-assistant/index.test.tsx`, `motiva.ts`, `voice-assistant/index.tsx`, `NowTab.test.tsx`, `HistoryTab.tsx`, `RecordingsList.test.tsx`, `PresetPanel.test.tsx`, `LiveVideo.test.tsx`, `documents/index.ts`, `fail`, `FailureHistory.tsx`, `StationSearch.tsx`, `NowTab.tsx`, `PlatformFormModal/index.tsx`, `NetworkMap.tsx`, `provider.test.tsx`, `LineSearch.tsx`, `tuya/index.tsx`, `Topology/index.tsx`, `TypedText.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `documents/index.test.tsx`, `Toast.tsx`, `NearbyBusMap.test.tsx`, `train-status/index.test.tsx`, `GlobalDrawerContext/index.tsx`, `SensorHistoryChart.tsx`, `DatePicker.tsx`, `LineDiagram.tsx`, `nearby-bus/index.test.tsx`?**
  _High betweenness centrality (0.281) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `google/index.ts`, `tools/documents.ts`, `assistant/index.ts`, `package.json`, `platforms.ts`, `authz.ts`, `train-status/service/checks.ts`, `birthday/index.tsx`, `tools/birthday.ts`, `agent.ts`, `server-metrics.test.ts`, `motiva.ts`, `tools/gmail.ts`, `cameras/index.ts`, `documents/index.ts`, `cloudflarerules.ts`, `tuya/index.ts`, `tplink/index.ts`, `withSpan`, `google-services.test.ts`, `permissions/index.ts`, `gotify.ts`, `network.ts`, `emtu.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `tuya/service/devices.ts`, `cameras/service/devices.ts`, `assistant/index.ts`, `accounts.ts`, `package.json`, `platforms.ts`, `cameras/service/settings.ts`, `authz.ts`, `camerasRoutes`, `train-status/service/checks.ts`, `router.ts`, `documents/service/catalog.ts`, `routerTelemetry.ts`, `service/index.ts`, `cloudflarerules.ts`, `network.ts`, `instrumentLogger.ts`, `state.ts`, `tuya-tools.test.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1232 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useToast` be split into smaller, more focused modules?**
  _Cohesion score 0.06316590563165905 - nodes in this community are weakly interconnected._
- **Should `train-status.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1073170731707317 - nodes in this community are weakly interconnected._
- **Should `tuya/service/devices.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12648221343873517 - nodes in this community are weakly interconnected._