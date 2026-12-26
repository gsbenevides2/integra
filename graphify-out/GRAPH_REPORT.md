# Graph Report - integra  (2026-12-26)

## Corpus Check
- 577 files · ~292,171 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3772 nodes · 9178 edges · 176 communities (154 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 213 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a5275ae6`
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
- server/index.ts
- transport/index.tsx
- useToast
- guard.ts
- accounts.ts
- schema.ts
- package.json
- status-platform/service/fetchers/index.ts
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
- GmailService
- permissions/index.tsx
- StatusHistory/index.tsx
- birthday/index.tsx
- ErrorBoundary.test.tsx
- router.ts
- withSpan.ts
- audio.ts
- agent.ts
- assistant/index.ts
- voice-assistant/index.test.tsx
- pulsar/client.ts
- sw.test.ts
- assistantRoutes
- openinference.ts
- ServerMetricsService
- elysia
- service/client.ts
- tuyaRoutes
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
- TuyaMessageSubscribeWebsocket
- birthday.test.ts
- tplinkRoutes
- describe.ts
- NearbyBusMap.tsx
- Toast.tsx
- voice.ts
- NetworkMap.tsx
- pulsar/index.test.ts
- dvrip.ts
- provider.test.tsx
- getConnectedDevices
- tuya-recharts.tsx
- misc.test.ts
- BusLines.tsx
- react
- compilerOptions
- google-services.test.ts
- Topology/index.tsx
- StationSearch.tsx
- tplink/component/DeviceDrawerContent/index.test.tsx
- Backend
- passwordCrypto.ts
- TypedText.tsx
- status-platform/index.test.tsx
- emtu.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- withSpan
- service/images.ts
- Routes
- What You Must Do When Invoked
- users.ts
- public-render.tsx
- network.ts
- microphone.ts
- NearbyBusMap.test.tsx
- handler.ts
- syncSettings
- Ciclo de uma rodada
- scripts
- train-status/index.test.tsx
- stacking.test.ts
- pulsar/index.ts
- Triggers
- GlobalDrawerContext/index.tsx
- SensorHistoryChart.tsx
- Flow
- routerTelemetry.ts
- gotify.ts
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
- platforms.ts
- tuya/events.ts
- nearby-bus/index.test.tsx
- server-metrics.test.ts
- wakeWord.ts
- tplink/index.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- googleRoutes
- Integra
- camerasRoutes
- TrainLineStatus
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- BusLines.test.tsx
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
- EventsTab.tsx
- tplink-db.ts
- train-status.test.ts
- DeviceTab.test.tsx
- TpLinkSettingsService
- eta.ts
- HistoryService
- LineSearch.test.tsx
- conversation.test.ts
- cron.ts
- SensorCard/index.tsx
- concatUrlAndResolveTrallingSlash.ts
- service/gmail.ts
- tuya-tools.test.ts
- tools/calendar.ts
- BirthdayService
- cloudflareSpeedtest.ts
- db/birthday.ts
- NowTab.test.tsx
- TuyaEventBus

## God Nodes (most connected - your core abstractions)
1. `react` - 169 edges
2. `useToast()` - 92 edges
3. `@testing-library/react` - 71 edges
4. `withSpan()` - 49 edges
5. `camerasRoutes` - 40 edges
6. `fail()` - 36 edges
7. `Button()` - 34 edges
8. `tuyaRoutes` - 34 edges
9. `zod` - 32 edges
10. `useConfirm()` - 32 edges

## Surprising Connections (you probably didn't know these)
- `Bad()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `Trigger()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `make()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/client.test.ts → server/modules/cameras/service/recordings.ts
- `Ask()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx
- `Bad1()` --calls--> `useConfirm()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ConfirmContext.tsx

## Import Cycles
- None detected.

## Communities (176 total, 22 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.06
Nodes (59): ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmState, DEFAULT_STATE, useConfirm(), useConfirmState(), getCamerasEdenClient() (+51 more)

### Community 1 - "google/index.ts"
Cohesion: 0.21
Nodes (12): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+4 more)

### Community 2 - "train-status/model.ts"
Cohesion: 0.14
Nodes (27): MONITORED_LINE_CODES, ProcessedTrainLine, TRAIN_LINES, TrainCompany, TrainLineData, CCRResponse, fetchCCRLines(), processCCRLines() (+19 more)

### Community 3 - "tuya/service/devices.ts"
Cohesion: 0.12
Nodes (18): DATA_CENTERS, getDeviceDetail(), getDevicesMacs(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice (+10 more)

### Community 4 - "instrumentFrontend.ts"
Cohesion: 0.15
Nodes (17): Content(), initialsOf(), fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError() (+9 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.15
Nodes (21): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+13 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.08
Nodes (36): @testing-library/react, Call, fail(), Handler, mockTuyaFetch(), btn(), device(), field() (+28 more)

### Community 7 - "tuya/component/DeviceDrawerContent/index.tsx"
Cohesion: 0.09
Nodes (49): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), Props, Switch() (+41 more)

### Community 8 - "dash-api.ts"
Cohesion: 0.06
Nodes (37): ApiCall, fail(), Handler, Reply, useApi(), renderWithProviders(), calls, rows (+29 more)

### Community 9 - "server/index.ts"
Cohesion: 0.05
Nodes (62): @elysia/static, builtAssets(), cameraDevices, cameraRecordings, camerasSchema, presetThumbnails, DbSyncOutcome, log (+54 more)

### Community 10 - "transport/index.tsx"
Cohesion: 0.07
Nodes (36): getMotivaTrilhosEdenClient(), eta(), LineDiagram(), shortName(), STATUS_STYLE, EmtuTab(), getTrainStatusEdenClient(), Card() (+28 more)

### Community 11 - "useToast"
Cohesion: 0.11
Nodes (23): useToast(), getTplinkEdenClient(), Device, DeviceDrawerContent(), EditDeviceForm(), Interface, InterfaceRow(), NewInterfaceForm() (+15 more)

### Community 12 - "guard.ts"
Cohesion: 0.14
Nodes (34): zod, EmitStreamEvent, BirthdayRow, birthdayTools(), MONTHS, toView(), cronTools(), detailValue() (+26 more)

### Community 13 - "accounts.ts"
Cohesion: 0.21
Nodes (15): google, googleAccounts, AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountSummary, oauthCredentials(), ALL_SCOPES (+7 more)

### Community 14 - "schema.ts"
Cohesion: 0.05
Nodes (50): DiskUsage(), usageColor(), drizzle-orm, cronJobSettings, crons, db, DiskSnapshot, serverMetrics (+42 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (37): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+29 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "cameras/service/settings.ts"
Cohesion: 0.10
Nodes (26): CameraSettingsInput, applyCameraSettings(), captureThumbnail(), changePreset(), Config, continuousPtz(), ContinuousPtzCommand, DAY_NIGHT (+18 more)

### Community 18 - "ssh.test.ts"
Cohesion: 0.20
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (35): checkTrainLinesAlarm(), ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey(), buildAlarmMessage() (+27 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+33 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.10
Nodes (31): AssistantImage, addUsage(), AssistantMessage, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE (+23 more)

### Community 22 - "MeContext.tsx"
Cohesion: 0.09
Nodes (25): Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, useMe(), isAccessDenied() (+17 more)

### Community 24 - "authz.ts"
Cohesion: 0.06
Nodes (45): jobRegistry, runGuarded(), cronsRoutes, SCHEDULE_LABELS, CronSettingsService, meRoutes, ALL_ACTIONS, ALL_READABLE (+37 more)

### Community 25 - "tuya/index.test.ts"
Cohesion: 0.08
Nodes (26): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, createTuyaDb(), installFakeDb(), resetFakeDb(), grant() (+18 more)

### Community 26 - "recordings.ts"
Cohesion: 0.11
Nodes (24): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+16 more)

### Community 27 - "GmailService"
Cohesion: 0.16
Nodes (9): defaultAccount(), gmailTools(), requireScope(), resolveLabel(), cleanAccessCodeEmails(), extractPayslips(), findHeader(), GmailService (+1 more)

### Community 28 - "permissions/index.tsx"
Cohesion: 0.11
Nodes (20): getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants, isResourceFullyGranted(), KIND_LABELS, matchesSearch() (+12 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "birthday/index.tsx"
Cohesion: 0.31
Nodes (7): getBirthdayEdenClient(), EventFormModal(), EventFormValues, birthdayDashboard, EventRow, MONTHS, WEEKDAYS

### Community 31 - "ErrorBoundary.test.tsx"
Cohesion: 0.11
Nodes (15): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+7 more)

### Community 32 - "router.ts"
Cohesion: 0.12
Nodes (30): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), HOST_CONNECTION, isAlreadyExistsResponse(), KnownHost, listDHCPEntry(), listFirewallChains() (+22 more)

### Community 33 - "withSpan.ts"
Cohesion: 0.07
Nodes (28): @elysia/opentelemetry, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/sdk-metrics, instrumentDb(), parseStatement(), runTraced(), traceQuery(), headerAttributes() (+20 more)

### Community 34 - "audio.ts"
Cohesion: 0.10
Nodes (24): acquireElevenLabsSlot(), AudioService, DEFAULT_ELEVENLABS_MODEL, DEFAULT_TTS_MODEL, DEFAULT_VOICE, ELEVENLABS_API_URL, ELEVENLABS_OUTPUT_FORMAT, ELEVENLABS_RETRY_DELAYS_MS (+16 more)

### Community 35 - "agent.ts"
Cohesion: 0.10
Nodes (21): @openrouter/agent, AssistantAgent, buildInput(), buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage, loadExtraInstructions() (+13 more)

### Community 36 - "assistant/index.ts"
Cohesion: 0.12
Nodes (22): log, VOSK_MODEL_FILE, voskAssetRoutes, AssistantConfig, AssistantSettings, ChatBody, ChatReply, ConversationDetail (+14 more)

### Community 37 - "voice-assistant/index.test.tsx"
Cohesion: 0.09
Nodes (19): controlledStream(), holdChat(), ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER (+11 more)

### Community 38 - "pulsar/client.ts"
Cohesion: 0.16
Nodes (20): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+12 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "assistantRoutes"
Cohesion: 0.14
Nodes (9): StoredImage, assistantRoutes, toChatRequest(), toSummary(), ChatRequest, ConversationService, titleFrom(), ImageStorage (+1 more)

### Community 41 - "openinference.ts"
Cohesion: 0.08
Nodes (45): asArray(), asNumber(), asObject(), asString(), chatMessage(), contentText(), fromStream(), invocationParameters() (+37 more)

### Community 42 - "ServerMetricsService"
Cohesion: 0.23
Nodes (5): serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), parseUnitValue(), ServerMetricsService

### Community 43 - "elysia"
Cohesion: 0.11
Nodes (15): cloudflare, elysia, bypassToken, cloudflare, cloudflareRoutes, CloudflareRules, saved, checkIfIsValid (+7 more)

### Community 44 - "service/client.ts"
Cohesion: 0.11
Nodes (20): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClient, TpLinkClientOptions, tracer, withSpan(), aesDecrypt() (+12 more)

### Community 45 - "tuyaRoutes"
Cohesion: 0.17
Nodes (4): tuyaRoutes, DeviceCommand, DeviceService, PresetService

### Community 46 - "motiva.ts"
Cohesion: 0.16
Nodes (20): motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse, COMMUTE_LEGS, CommuteLeg, LineDepartures, MotivaLine (+12 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.07
Nodes (37): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+29 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.14
Nodes (14): BRAZILIAN_HOLIDAYS_CALENDAR_ID, Calendar, CalendarEvent, CalendarService, clampResults(), EventInput, EventQuery, formatEvent() (+6 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.11
Nodes (21): CatalogEvent, Clip, dayLabel(), dayRange(), DaySummary, getJson(), HistoryTab(), hourOf() (+13 more)

### Community 50 - "openapi.ts"
Cohesion: 0.13
Nodes (18): author, email, name, url, description, displayName, license, name (+10 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "service/index.ts"
Cohesion: 0.05
Nodes (61): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers, MANAGER_ROUTE_KEY, LAST_MANAGER (+53 more)

### Community 53 - "cameras/index.ts"
Cohesion: 0.19
Nodes (18): cameraBody, cameraPasswordBody, cameraSettingsBody, cameraUserBody, cameraUserUpdateBody, catalogFileQuery, eventsQuery, formatBody (+10 more)

### Community 54 - "deviceState.ts"
Cohesion: 0.15
Nodes (22): clamp(), hexToRgb(), hsvToRgb(), rgbToHex(), rgbToHsv(), MAX_SWITCH_CHANNELS, WORK_MODES, WorkMode (+14 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.12
Nodes (6): CameraCard(), LiveVideo(), camera, FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.17
Nodes (20): DEVICE_AS_SENSOR, grantCreatorOrRollback(), SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery (+12 more)

### Community 59 - "birthday.test.ts"
Cohesion: 0.29
Nodes (8): NOT_FOUND, sendBirthdayMessage(), daysInMonth(), EventBody, buildBirthdayMessage(), fake, gotify, sent

### Community 60 - "tplinkRoutes"
Cohesion: 0.16
Nodes (5): tplinkRoutes, TpLinkChecksService, TpLinkDeviceService, rebootRouter(), restartNetwork()

### Community 61 - "describe.ts"
Cohesion: 0.13
Nodes (17): CameraDescription, DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items (+9 more)

### Community 62 - "NearbyBusMap.tsx"
Cohesion: 0.23
Nodes (15): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+7 more)

### Community 63 - "Toast.tsx"
Cohesion: 0.13
Nodes (24): IconButton(), typeClasses, typeIcons, Toast, ToastAction, ToastContext, ToastContextValue, ToastType (+16 more)

### Community 64 - "voice.ts"
Cohesion: 0.06
Nodes (17): FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeRecognizer, FakeVoskClient, FakeWorkletNode, installVoiceFakes() (+9 more)

### Community 65 - "NetworkMap.tsx"
Cohesion: 0.10
Nodes (28): along(), Dir, dist(), DOT_R, ends(), Entry, Label, labelFor() (+20 more)

### Community 66 - "pulsar/index.test.ts"
Cohesion: 0.16
Nodes (10): ws, key(), encrypt(), FakeWebSocket, installFakeWs(), frame(), make(), frame() (+2 more)

### Community 67 - "dvrip.ts"
Cohesion: 0.12
Nodes (22): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_NO_FILE (+14 more)

### Community 68 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 69 - "getConnectedDevices"
Cohesion: 0.27
Nodes (8): getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached(), listKnownHosts(), mergeConnectedDevices(), preferKnown()

### Community 70 - "tuya-recharts.tsx"
Cohesion: 0.27
Nodes (6): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts()

### Community 71 - "misc.test.ts"
Cohesion: 0.21
Nodes (12): @opentelemetry/api-logs, @opentelemetry/resources, @opentelemetry/semantic-conventions, appResource, SERVICE_NAME, shutdownRouterTelemetry(), Flushable, flushTelemetry() (+4 more)

### Community 72 - "BusLines.tsx"
Cohesion: 0.13
Nodes (29): BusLines(), DAY_OPTIONS, EXTRA_LINES_KEY, LineCard(), money(), savedExtraLines(), getNearbyBusEdenClient(), etaLabel() (+21 more)

### Community 73 - "react"
Cohesion: 0.11
Nodes (37): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+29 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "google-services.test.ts"
Cohesion: 0.21
Nodes (8): googleapis, createGoogleDb(), real, env, { installDb, restoreDb, state }, auth, { installDb, restoreDb }, spies

### Community 76 - "Topology/index.tsx"
Cohesion: 0.08
Nodes (32): DeviceGrid(), Filter, FILTERS, GridDevice, kindLabel(), rank(), buildTopology(), findTuyaDevice() (+24 more)

### Community 77 - "StationSearch.tsx"
Cohesion: 0.32
Nodes (6): norm(), Props, SearchableStation, StationSearch(), suggest(), stations

### Community 78 - "tplink/component/DeviceDrawerContent/index.test.tsx"
Cohesion: 0.11
Nodes (11): pick(), calls, dev(), history, iface(), d(), devices, order() (+3 more)

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "passwordCrypto.ts"
Cohesion: 0.35
Nodes (7): arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer(), uint8ArrayToHex(), fake

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "status-platform/index.test.tsx"
Cohesion: 0.11
Nodes (14): malformed(), calls, Cfg, resourceOptions, routeOptions, users, calls, history() (+6 more)

### Community 83 - "emtu.ts"
Cohesion: 0.18
Nodes (15): nearbyBusRoutes, CATALOG_URL, NEARBY_BUS_LINES, cache, fetchAllLines(), fetchLineCatalog(), fetchPortalLine(), fillBlankTables() (+7 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "withSpan"
Cohesion: 0.08
Nodes (27): openvino-node, withSpan(), COCO_CLASSES, compile(), detectObjects(), extractFrames(), labelsAbove(), toTensorData() (+19 more)

### Community 87 - "service/images.ts"
Cohesion: 0.16
Nodes (13): log, sweepAssistantImages(), IMAGE_EXTENSIONS, IMAGE_ROUTE, IMAGE_URL_TTL_SECONDS, MAX_IMAGE_BYTES, ORPHAN_GRACE_MS, S3_ATTRS (+5 more)

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "users.ts"
Cohesion: 0.12
Nodes (26): CameraPasswordInput, CameraUserInput, CameraUserUpdateInput, NetworkSettingsInput, cameraReplied(), configPatcher(), connect(), redactSecrets() (+18 more)

### Community 91 - "public-render.tsx"
Cohesion: 0.15
Nodes (8): ensureCloudflareBypass(), ConfirmDialog(), ConfirmProvider(), ToastContainer(), ToastProvider(), root, label(), status

### Community 92 - "network.ts"
Cohesion: 0.12
Nodes (19): discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer (+11 more)

### Community 93 - "microphone.ts"
Cohesion: 0.12
Nodes (21): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, Microphone, openDevice() (+13 more)

### Community 94 - "NearbyBusMap.test.tsx"
Cohesion: 0.18
Nodes (10): appended, created, fakeGoogle(), idleCallbacks, imported, markers, paths, point() (+2 more)

### Community 95 - "handler.ts"
Cohesion: 0.29
Nodes (8): TuyaStatusEntry, fullStatusByDevice, handleDeviceReport(), handleOnlineChange(), handlePulsarMessage(), mergedStatus(), tracer, TuyaDeviceEvent

### Community 96 - "syncSettings"
Cohesion: 0.19
Nodes (11): meter, CircuitBreakerState, CONFIG, errorStates, getCircuitBreakerState(), log, recordError(), recordSuccess() (+3 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, assistant:model, assistant:voices, build:web, camera:model, db:studio, db:sync, dev (+4 more)

### Community 99 - "train-status/index.test.tsx"
Cohesion: 0.16
Nodes (11): fakeRecharts(), history, realRecharts, speedtest, calls, history(), historyFn(), iso() (+3 more)

### Community 102 - "pulsar/index.ts"
Cohesion: 0.29
Nodes (7): PulsarMessage, log, recordError(), recordEvent(), REGIONS, startConnectionSpan(), tracer

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.07
Nodes (40): DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, useGlobalDrawer(), DASHBOARD_LIST, GlobalDrawerProvider(), getCronsEdenClient() (+32 more)

### Community 105 - "SensorHistoryChart.tsx"
Cohesion: 0.25
Nodes (15): formatTime(), isConnected(), Point, RouterStatusChart(), bucketCount(), downsample(), evenTicks(), formatTime() (+7 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "routerTelemetry.ts"
Cohesion: 0.24
Nodes (12): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, buildSnapshotAttributes(), countDevicesByInterface(), getRouterTelemetryPipeline(), reportRouterSnapshot(), ROUTER_OTLP_ENDPOINT_ENV, ROUTER_OTLP_HEADERS_ENV (+4 more)

### Community 108 - "gotify.ts"
Cohesion: 0.18
Nodes (11): authentikRoutes, loginFailedBody, generateMessage(), notifyGotify(), sendGotifyMessage(), gotify, sent, cam (+3 more)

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

### Community 114 - "NowTab.tsx"
Cohesion: 0.22
Nodes (11): LegCard(), LINE_COLORS, PLACES, Props, BUS_STOP, defaultTrip(), NowData, Trip (+3 more)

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

### Community 120 - "platforms.ts"
Cohesion: 0.10
Nodes (20): platforms, platformStatusChecks, platformStatusEnum, platformTypeEnum, statusPlatform, statusPlatformRoutes, checkPlatformsStatus(), historyQuery (+12 more)

### Community 121 - "tuya/events.ts"
Cohesion: 0.19
Nodes (11): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, DeviceState, Device (+3 more)

### Community 122 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 123 - "server-metrics.test.ts"
Cohesion: 0.21
Nodes (10): DiscoSchema, historyQuery, MemoriaSchema, RedeSchema, SistemaStatus, SistemaStatusSchema, fake, realSsh (+2 more)

### Community 124 - "wakeWord.ts"
Cohesion: 0.22
Nodes (10): isWakePhrase(), loadModel(), MODEL_URL, startWakeWord(), WAKE_COOLDOWN_MS, WAKE_PHRASES, WakeWordEngine, WASM_URL (+2 more)

### Community 125 - "tplink/index.ts"
Cohesion: 0.24
Nodes (8): deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, fake, restartNetwork, seen, syncSettings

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

### Community 130 - "googleRoutes"
Cohesion: 0.31
Nodes (3): googleRoutes, GoogleAccountService, redirectUri()

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "camerasRoutes"
Cohesion: 0.19
Nodes (14): cameraCall(), camerasRoutes, CatalogRecording, listEvents(), motionBuckets(), nextRecording(), recordingAt(), recordingPath() (+6 more)

### Community 133 - "TrainLineStatus"
Cohesion: 0.83
Nodes (3): TrainLineStatus, StatusCheck, StatusSegment

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.09
Nodes (20): assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, AssistantUsage, addUsage(), Conversation (+12 more)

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

### Community 143 - "chatStream.ts"
Cohesion: 0.29
Nodes (4): ChatRequestBody, streamChat(), REPLY, sent

### Community 145 - "live.ts"
Cohesion: 0.17
Nodes (9): CameraInput, CameraDeviceService, cameraLiveStream(), cameraSnapshot(), ensureGo2rtc(), tracer, waitUntilReady(), writeConfig() (+1 more)

### Community 155 - "EventsTab.tsx"
Cohesion: 0.25
Nodes (7): Drawer(), Props, CatalogEvent, EventsTab(), when(), swipe(), touch()

### Community 156 - "tplink-db.ts"
Cohesion: 0.08
Nodes (21): createFakeDb(), fake, okClient, row, seenCreds, stopGo2rtc, creds(), fake (+13 more)

### Community 157 - "train-status.test.ts"
Cohesion: 0.13
Nodes (11): trainStatusRoutes, checkTrainLinesStatus(), newestFirst(), TrainStatusService, buildSegments(), ccrBody, cptmBody, fake (+3 more)

### Community 158 - "DeviceTab.test.tsx"
Cohesion: 0.10
Nodes (15): registerServiceWorker(), calls, frente, groups, info, ITEMS, rebootReply, recordings (+7 more)

### Community 160 - "eta.ts"
Cohesion: 0.11
Nodes (37): Arrival, DayType, DEFAULT_SPEED_KMH, LineOverview, MAX_ARRIVALS, PortalLine, PortalRoute, PortalStop (+29 more)

### Community 163 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

### Community 164 - "conversation.test.ts"
Cohesion: 0.28
Nodes (3): makeFakeDb(), fake, fake

### Community 165 - "cron.ts"
Cohesion: 0.07
Nodes (41): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, cacheRequests (+33 more)

### Community 166 - "SensorCard/index.tsx"
Cohesion: 0.36
Nodes (6): batteryLabel(), formatHumidity(), formatTemperature(), SensorCard(), sensor(), r()

### Community 168 - "service/gmail.ts"
Cohesion: 0.32
Nodes (7): RFC-2047, buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader(), SendInput

### Community 169 - "tuya-tools.test.ts"
Cohesion: 0.05
Nodes (34): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, Preset, trash() (+26 more)

### Community 170 - "tools/calendar.ts"
Cohesion: 0.54
Nodes (7): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy()

### Community 172 - "cloudflareSpeedtest.ts"
Cohesion: 0.48
Nodes (6): CloudflareSpeedtestResult, measureDownloadMbps(), measureLatencyMs(), measureUploadMbps(), median(), runCloudflareSpeedtest()

### Community 176 - "NowTab.test.tsx"
Cohesion: 0.38
Nodes (6): base(), calls, legs, line(), r, stop()

## Knowledge Gaps
- **1193 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1188 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1507 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `instrumentFrontend.ts`, `@testing-library/react`, `tuya/component/DeviceDrawerContent/index.tsx`, `dash-api.ts`, `transport/index.tsx`, `useToast`, `schema.ts`, `package.json`, `BusLines.test.tsx`, `VoiceAssistantContext/index.tsx`, `MeContext.tsx`, `EventsTab.tsx`, `permissions/index.tsx`, `StatusHistory/index.tsx`, `birthday/index.tsx`, `ErrorBoundary.test.tsx`, `DeviceTab.test.tsx`, `useStickToBottom.test.tsx`, `LineSearch.test.tsx`, `voice-assistant/index.test.tsx`, `SensorCard/index.tsx`, `voice-assistant/index.tsx`, `NowTab.test.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `NearbyBusMap.tsx`, `Toast.tsx`, `NetworkMap.tsx`, `provider.test.tsx`, `tuya-recharts.tsx`, `BusLines.tsx`, `Topology/index.tsx`, `StationSearch.tsx`, `tplink/component/DeviceDrawerContent/index.test.tsx`, `TypedText.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `public-render.tsx`, `NearbyBusMap.test.tsx`, `train-status/index.test.tsx`, `GlobalDrawerContext/index.tsx`, `SensorHistoryChart.tsx`, `DatePicker.tsx`, `NowTab.tsx`, `nearby-bus/index.test.tsx`?**
  _High betweenness centrality (0.243) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `tuya/service/devices.ts`, `assistant/index.ts`, `camerasRoutes`, `service/conversation.ts`, `server/index.ts`, `elysia`, `accounts.ts`, `package.json`, `cameras/service/settings.ts`, `service/index.ts`, `platforms.ts`, `authz.ts`, `birthday.test.ts`, `network.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `google/index.ts`, `package.json`, `authz.ts`, `train-status.test.ts`, `agent.ts`, `assistant/index.ts`, `cron.ts`, `tools/calendar.ts`, `elysia`, `motiva.ts`, `service/index.ts`, `cameras/index.ts`, `tuya/index.ts`, `birthday.test.ts`, `Toast.tsx`, `google-services.test.ts`, `emtu.ts`, `withSpan`, `gotify.ts`, `server-metrics.test.ts`, `tplink/index.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1193 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.058385093167701865 - nodes in this community are weakly interconnected._
- **Should `train-status/model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13813813813813813 - nodes in this community are weakly interconnected._
- **Should `tuya/service/devices.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12307692307692308 - nodes in this community are weakly interconnected._