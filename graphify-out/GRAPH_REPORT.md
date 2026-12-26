# Graph Report - integra  (2026-12-26)

## Corpus Check
- 575 files · ~291,975 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3767 nodes · 9161 edges · 173 communities (152 shown, 21 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 213 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `04da532a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- google/index.ts
- train-status/model.ts
- cloud/client.ts
- instrumentFrontend.ts
- sourceMaps.ts
- @testing-library/react
- tuya/component/DeviceDrawerContent/index.tsx
- dash-api.ts
- instrumentLogger.ts
- train-status/index.tsx
- tplink/index.tsx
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
- public-render.tsx
- SensorService
- authz.ts
- tuya/index.test.ts
- recordings.ts
- GmailService
- permissions/index.tsx
- StatusHistory/index.tsx
- useConfirm
- ErrorBoundary.test.tsx
- router.ts
- recordSpanError
- tuya-tools.test.ts
- agent.ts
- assistant/index.ts
- assistant/index.test.ts
- pulsar/client.ts
- sw.test.ts
- service/images.ts
- openinference.ts
- service/collect.ts
- helpers/auth.ts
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
- tplink/index.ts
- describe.ts
- NearbyBusMap.tsx
- status-platform/index.tsx
- voice-assistant/index.test.tsx
- networkLayout.ts
- pulsar/index.test.ts
- withSpan
- server/index.ts
- getConnectedDevices
- tuya-recharts.tsx
- misc.test.ts
- NowTab.tsx
- useToast
- compilerOptions
- service/gmail.ts
- Topology/index.tsx
- NetworkMap.tsx
- permissions/index.ts
- Backend
- passwordCrypto.ts
- TypedText.tsx
- status-platform/index.test.tsx
- safeEnvGet
- tplink/index.test.tsx
- imageUpload.test.ts
- jobs.test.ts
- GlobalDrawerContext/index.tsx
- Routes
- What You Must Do When Invoked
- users.ts
- crons/index.ts
- network.ts
- transcriber.ts
- NearbyBusMap.test.tsx
- handler.ts
- syncSettings
- Ciclo de uma rodada
- scripts
- cron.test.ts
- stacking.test.ts
- pulsar/index.ts
- Triggers
- react
- SensorHistoryChart.tsx
- Flow
- routerTelemetry.ts
- authentik/index.ts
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
- StatusPlatformService
- DeviceState
- nearby-bus/index.test.tsx
- detect.ts
- microphone.ts
- speechStream.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- eta.test.ts
- Integra
- cameras/service/devices.ts
- train-status.test.ts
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
- Toast.tsx
- tplink-db.ts
- TrainStatusService
- DeviceTab.test.tsx
- TpLinkSettingsService
- eta.ts
- HistoryService
- LineSearch.test.tsx
- status-platform.test.ts
- cron.ts
- drizzle-kit
- concatUrlAndResolveTrallingSlash.ts
- image-tools.test.ts
- instrumentDb.ts
- transport/index.tsx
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
- `make()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/client.test.ts → server/modules/cameras/service/recordings.ts
- `Probe()` --calls--> `useMe()`  [EXTRACTED]
  test/public/components/me.test.tsx → public/components/MeContext.tsx
- `Bad()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `Trigger()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `deviceDir()` --indirect_call--> `storageDir()`  [INFERRED]
  test/server/modules/cameras/service/catalog.test.ts → server/modules/cameras/service/catalog.ts

## Import Cycles
- None detected.

## Communities (173 total, 21 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.07
Nodes (49): getCamerasEdenClient(), CameraDescription, cameras(), DeviceTab(), Dialog, DIALOG_TITLES, Sections(), Camera (+41 more)

### Community 1 - "google/index.ts"
Cohesion: 0.21
Nodes (12): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+4 more)

### Community 2 - "train-status/model.ts"
Cohesion: 0.14
Nodes (26): ProcessedTrainLine, TRAIN_LINES, TrainCompany, TrainLineData, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine (+18 more)

### Community 3 - "cloud/client.ts"
Cohesion: 0.14
Nodes (13): @tuya/tuya-connector-nodejs, DATA_CENTERS, getDeviceDetail(), getDevicesStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice, TuyaCommand (+5 more)

### Community 4 - "instrumentFrontend.ts"
Cohesion: 0.24
Nodes (13): fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, reportError(), @openobserve/browser-logs, @openobserve/browser-rum (+5 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.14
Nodes (21): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+13 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.07
Nodes (38): @testing-library/react, pick(), Call, fail(), Handler, mockTuyaFetch(), btn(), device() (+30 more)

### Community 7 - "tuya/component/DeviceDrawerContent/index.tsx"
Cohesion: 0.09
Nodes (44): Props, RingPicker(), Props, SegmentedControl(), Props, Slider(), DeviceCard(), Props (+36 more)

### Community 8 - "dash-api.ts"
Cohesion: 0.04
Nodes (48): ApiCall, fail(), Handler, Reply, useApi(), renderWithProviders(), calls, rows (+40 more)

### Community 9 - "instrumentLogger.ts"
Cohesion: 0.06
Nodes (45): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), getLogger() (+37 more)

### Community 10 - "train-status/index.tsx"
Cohesion: 0.17
Nodes (15): getTrainStatusEdenClient(), Card(), Props, STATUS_DOT, STATUS_LABEL, CardSkeleton(), HEALTHY_STATUSES, HistoryModal() (+7 more)

### Community 11 - "tplink/index.tsx"
Cohesion: 0.08
Nodes (35): Input(), Props, Modal(), Props, Option, Props, Select(), Props (+27 more)

### Community 12 - "guard.ts"
Cohesion: 0.11
Nodes (41): zod, EmitStreamEvent, toDataUrl(), BirthdayRow, birthdayTools(), MONTHS, toView(), cronTools() (+33 more)

### Community 13 - "accounts.ts"
Cohesion: 0.14
Nodes (18): google, googleAccounts, googleRoutes, AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary (+10 more)

### Community 14 - "schema.ts"
Cohesion: 0.06
Nodes (41): drizzle-orm, bypassToken, cloudflare, cronJobSettings, crons, db, platforms, platformStatusChecks (+33 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (36): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+28 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "cameras/service/settings.ts"
Cohesion: 0.10
Nodes (26): CameraSettingsInput, applyCameraSettings(), captureThumbnail(), changePreset(), Config, continuousPtz(), ContinuousPtzCommand, DAY_NIGHT (+18 more)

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
Cohesion: 0.14
Nodes (24): AssistantImage, addUsage(), CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE, readWakePreference() (+16 more)

### Community 22 - "public-render.tsx"
Cohesion: 0.07
Nodes (29): ensureCloudflareBypass(), ConfirmDialog(), ConfirmProvider(), Me, MeContext, MeContextValue, MeProvider(), MeStatus (+21 more)

### Community 24 - "authz.ts"
Cohesion: 0.08
Nodes (34): ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER, AUTH_USERNAME_HEADER, authz, AUTHZ_PLUGIN_NAME (+26 more)

### Community 25 - "tuya/index.test.ts"
Cohesion: 0.08
Nodes (26): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, createTuyaDb(), installFakeDb(), resetFakeDb(), grant() (+18 more)

### Community 26 - "recordings.ts"
Cohesion: 0.11
Nodes (25): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, key(), prepareRecording(), prune() (+17 more)

### Community 27 - "GmailService"
Cohesion: 0.21
Nodes (5): cleanAccessCodeEmails(), extractPayslips(), findHeader(), GmailService, summarize()

### Community 28 - "permissions/index.tsx"
Cohesion: 0.11
Nodes (20): getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants, isResourceFullyGranted(), KIND_LABELS, matchesSearch() (+12 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "useConfirm"
Cohesion: 0.13
Nodes (21): ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmState, DEFAULT_STATE, useConfirm(), useConfirmState(), getBirthdayEdenClient() (+13 more)

### Community 31 - "ErrorBoundary.test.tsx"
Cohesion: 0.10
Nodes (16): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+8 more)

### Community 32 - "router.ts"
Cohesion: 0.12
Nodes (30): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), HOST_CONNECTION, isAlreadyExistsResponse(), KnownHost, listDHCPEntry(), listFirewallChains() (+22 more)

### Community 33 - "recordSpanError"
Cohesion: 0.21
Nodes (10): headerAttributes(), instrumentGaxios(), patch(), recordBody(), serializeBody(), recordSpanError(), cjs, classes (+2 more)

### Community 34 - "tuya-tools.test.ts"
Cohesion: 0.09
Nodes (21): DEVICE_FIELDS, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, Preset, KIND_BY_CATEGORY, ReadingHistoryPage (+13 more)

### Community 35 - "agent.ts"
Cohesion: 0.11
Nodes (21): @openrouter/agent, logWarn(), AssistantAgent, buildInput(), buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage (+13 more)

### Community 36 - "assistant/index.ts"
Cohesion: 0.09
Nodes (23): log, VOSK_MODEL_FILE, AssistantConfig, AssistantSettings, ChatBody, ChatReply, ConversationDetail, ConversationSummary (+15 more)

### Community 37 - "assistant/index.test.ts"
Cohesion: 0.10
Nodes (16): row, spies, cal, spies, spies, items, spies, makeContext() (+8 more)

### Community 38 - "pulsar/client.ts"
Cohesion: 0.13
Nodes (24): crypto-js, IConfig, LoggerLevel, getTuyaEnvConfig(), IEnvConfig, TUYA_PASULAR_ENV, PROD, TEST (+16 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "service/images.ts"
Cohesion: 0.08
Nodes (21): StoredImage, assistantRoutes, toChatRequest(), toSummary(), log, sweepAssistantImages(), ChatRequest, ConversationService (+13 more)

### Community 41 - "openinference.ts"
Cohesion: 0.05
Nodes (66): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, httpClientDuration, asArray(), asNumber() (+58 more)

### Community 42 - "service/collect.ts"
Cohesion: 0.08
Nodes (29): DiskSnapshot, serverMetrics, serverMetricsSnapshots, serverMetricsSpeedtestSnapshots, serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), DiscoSchema (+21 more)

### Community 43 - "helpers/auth.ts"
Cohesion: 0.08
Nodes (19): authzTestOverride, installTestAuthz(), TEST_USER, url(), checkIfIsValid, cloudflareRoutes, createToken, FakeRules (+11 more)

### Community 44 - "service/client.ts"
Cohesion: 0.11
Nodes (20): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClient, TpLinkClientOptions, tracer, withSpan(), aesDecrypt() (+12 more)

### Community 45 - "tuyaRoutes"
Cohesion: 0.16
Nodes (5): tuyaRoutes, DeviceCommand, getDevicesMacs(), DeviceService, PresetService

### Community 46 - "motiva.ts"
Cohesion: 0.10
Nodes (31): getMotivaTrilhosEdenClient(), LegCard(), LINE_COLORS, eta(), LineDiagram(), shortName(), STATUS_STYLE, TrainLineRow (+23 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.09
Nodes (28): ASSISTANT_PAGE_ID, AssistantMessage, AssistantState, Orb(), Props, STATE_CLASSES, STATE_LABELS, DELAYS_MS (+20 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.13
Nodes (20): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy(), BRAZILIAN_HOLIDAYS_CALENDAR_ID (+12 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (18): CatalogEvent, Clip, dayLabel(), dayRange(), DaySummary, getJson(), HistoryTab(), hourOf() (+10 more)

### Community 50 - "openapi.ts"
Cohesion: 0.13
Nodes (19): author, email, name, url, description, displayName, license, name (+11 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "service/index.ts"
Cohesion: 0.07
Nodes (40): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers, tuya, tuyaDeviceKind (+32 more)

### Community 53 - "cameras/index.ts"
Cohesion: 0.11
Nodes (33): cameraCall(), camerasRoutes, cameraBody, cameraPasswordBody, CameraPasswordInput, cameraSettingsBody, cameraUserBody, CameraUserInput (+25 more)

### Community 54 - "deviceState.ts"
Cohesion: 0.16
Nodes (20): clamp(), hexToRgb(), hsvToRgb(), rgbToHex(), rgbToHsv(), MAX_SWITCH_CHANNELS, WORK_MODES, WorkMode (+12 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.19
Nodes (18): DEVICE_AS_SENSOR, grantCreatorOrRollback(), SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery (+10 more)

### Community 59 - "birthday.test.ts"
Cohesion: 0.16
Nodes (11): birthday, birthdayEvents, birthdayRoutes, NOT_FOUND, sendBirthdayMessage(), EventBody, BirthdayService, buildBirthdayMessage() (+3 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.15
Nodes (9): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+1 more)

### Community 61 - "describe.ts"
Cohesion: 0.14
Nodes (16): DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items, LOG_TYPES (+8 more)

### Community 62 - "NearbyBusMap.tsx"
Cohesion: 0.23
Nodes (15): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+7 more)

### Community 63 - "status-platform/index.tsx"
Cohesion: 0.19
Nodes (16): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HistoryModal(), isValidPlatform(), PlatformFields(), PlatformFormModal() (+8 more)

### Community 64 - "voice-assistant/index.test.tsx"
Cohesion: 0.03
Nodes (55): sse(), controlledStream(), FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeVoskClient, FakeWorkletNode (+47 more)

### Community 65 - "networkLayout.ts"
Cohesion: 0.16
Nodes (16): along(), Dir, dist(), DOT_R, Entry, Label, labelFor(), LABELS (+8 more)

### Community 66 - "pulsar/index.test.ts"
Cohesion: 0.20
Nodes (5): ws, FakeWebSocket, installFakeWs(), { installFakeDb }, restores

### Community 67 - "withSpan"
Cohesion: 0.10
Nodes (21): withSpan(), DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply (+13 more)

### Community 68 - "server/index.ts"
Cohesion: 0.13
Nodes (15): elysia, @elysia/opentelemetry, @elysia/static, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/sdk-metrics, builtAssets(), app, devOverrideWarning (+7 more)

### Community 69 - "getConnectedDevices"
Cohesion: 0.21
Nodes (9): getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached(), listKnownHosts(), mergeConnectedDevices(), preferKnown() (+1 more)

### Community 70 - "tuya-recharts.tsx"
Cohesion: 0.27
Nodes (6): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts()

### Community 71 - "misc.test.ts"
Cohesion: 0.21
Nodes (12): @opentelemetry/api-logs, @opentelemetry/resources, @opentelemetry/semantic-conventions, appResource, SERVICE_NAME, shutdownRouterTelemetry(), Flushable, flushTelemetry() (+4 more)

### Community 72 - "NowTab.tsx"
Cohesion: 0.11
Nodes (34): BusLines(), DAY_OPTIONS, EXTRA_LINES_KEY, LineCard(), money(), savedExtraLines(), getNearbyBusEdenClient(), etaLabel() (+26 more)

### Community 73 - "useToast"
Cohesion: 0.12
Nodes (33): Button(), Props, Variant, variantClasses, Toast, ToastAction, ToastContext, ToastContextValue (+25 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "service/gmail.ts"
Cohesion: 0.13
Nodes (15): RFC-2047, googleapis, buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader(), SendInput (+7 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.07
Nodes (35): DeviceGrid(), Filter, FILTERS, GridDevice, kindLabel(), rank(), buildTopology(), findTuyaDevice() (+27 more)

### Community 77 - "NetworkMap.tsx"
Cohesion: 0.15
Nodes (17): ends(), all, color(), LineBadge(), lineCodes, lineName(), lines, [minX, minY] (+9 more)

### Community 78 - "permissions/index.ts"
Cohesion: 0.16
Nodes (19): LAST_MANAGER, meRoutes, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, createResourceGrant(), deleteResourceGrant() (+11 more)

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

### Community 83 - "safeEnvGet"
Cohesion: 0.13
Nodes (19): ChatCompletionResponse, MessageContent, nearbyBusRoutes, CATALOG_URL, LINE_CODE, NEARBY_BUS_LINES, cache, fetchAllLines() (+11 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.07
Nodes (19): fakeRecharts(), history, realRecharts, speedtest, calls, devices(), iface(), online (+11 more)

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "jobs.test.ts"
Cohesion: 0.11
Nodes (16): node-ssh, Classification, classificationSchema, destinationFor(), PAYSLIP_SENDERS, tracer, writeSshFile(), label() (+8 more)

### Community 87 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.16
Nodes (18): Content(), GlobalDrawerContext, useGlobalDrawer(), DASHBOARD_LIST, GlobalDrawerProvider(), initialsOf(), useMe(), useVoiceAssistant() (+10 more)

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "users.ts"
Cohesion: 0.17
Nodes (22): connect(), redactSecrets(), DvripClient, DvripError, session(), sofiaHash(), withDvrip(), formatStorage() (+14 more)

### Community 91 - "crons/index.ts"
Cohesion: 0.31
Nodes (5): jobRegistry, cronsRoutes, SCHEDULE_LABELS, CronSettingsService, currentUser()

### Community 92 - "network.ts"
Cohesion: 0.08
Nodes (34): discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer (+26 more)

### Community 93 - "transcriber.ts"
Cohesion: 0.22
Nodes (11): Microphone, Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript() (+3 more)

### Community 94 - "NearbyBusMap.test.tsx"
Cohesion: 0.18
Nodes (10): appended, created, fakeGoogle(), idleCallbacks, imported, markers, paths, point() (+2 more)

### Community 95 - "handler.ts"
Cohesion: 0.25
Nodes (11): getDeviceStatus(), TuyaStatusEntry, cloudStatusToDeviceState(), cloudStatusToSwitchState(), fullStatusByDevice, handleDeviceReport(), handleOnlineChange(), handlePulsarMessage() (+3 more)

### Community 96 - "syncSettings"
Cohesion: 0.15
Nodes (13): cacheRequests, cronDuration, cronRuns, meter, CircuitBreakerState, CONFIG, errorStates, getCircuitBreakerState() (+5 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, assistant:model, assistant:voices, build:web, camera:model, db:studio, db:sync, dev (+4 more)

### Community 99 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 102 - "pulsar/index.ts"
Cohesion: 0.25
Nodes (8): pulsarEvents, PulsarMessage, log, recordError(), recordEvent(), REGIONS, startConnectionSpan(), tracer

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "react"
Cohesion: 0.08
Nodes (27): getServerMetricsEdenClient(), DiskUsage(), usageColor(), formatTime(), MemoryChart(), Point, formatTime(), NetworkChart() (+19 more)

### Community 105 - "SensorHistoryChart.tsx"
Cohesion: 0.23
Nodes (16): formatTime(), isConnected(), Point, RouterStatusChart(), bucketCount(), downsample(), evenTicks(), formatTime() (+8 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "routerTelemetry.ts"
Cohesion: 0.29
Nodes (10): buildSnapshotAttributes(), countDevicesByInterface(), getRouterTelemetryPipeline(), reportRouterSnapshot(), ROUTER_OTLP_ENDPOINT_ENV, ROUTER_OTLP_HEADERS_ENV, RouterTelemetryPipeline, RouterStatus (+2 more)

### Community 108 - "authentik/index.ts"
Cohesion: 0.36
Nodes (5): authentikRoutes, loginFailedBody, generateMessage(), gotify, sent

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
Nodes (15): MANAGER_ROUTE_KEY, alarmServer, envKeys, gaxios, log, once, pulsar, realAlarms (+7 more)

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

### Community 120 - "StatusPlatformService"
Cohesion: 0.25
Nodes (6): statusPlatformRoutes, historyQuery, PlatformBody, latestChecksSubquery(), newestFirst(), StatusPlatformService

### Community 121 - "DeviceState"
Cohesion: 0.26
Nodes (7): DeviceChangeEvent, DeviceState, Device, DeviceWithState, PublicDevice, rowToState(), StateService

### Community 122 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 123 - "detect.ts"
Cohesion: 0.39
Nodes (7): COCO_CLASSES, compile(), detectObjects(), extractFrames(), labelsAbove(), toTensorData(), tracer

### Community 124 - "microphone.ts"
Cohesion: 0.12
Nodes (20): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, openDevice(), openMicrophone() (+12 more)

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

### Community 132 - "cameras/service/devices.ts"
Cohesion: 0.09
Nodes (16): cameraDevices, cameraRecordings, camerasSchema, presetThumbnails, NetworkSettingsInput, ipToHex(), blockedUntil, cameraReplied() (+8 more)

### Community 133 - "train-status.test.ts"
Cohesion: 0.18
Nodes (9): TrainLineStatus, StatusCheck, StatusSegment, ccrBody, cptmBody, fake, liaBody, ticBody (+1 more)

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.16
Nodes (15): assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, AssistantUsage, addUsage(), Conversation (+7 more)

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
Cohesion: 0.22
Nodes (8): CameraInput, CameraDeviceService, cameraLiveStream(), cameraSnapshot(), ensureGo2rtc(), tracer, waitUntilReady(), writeConfig()

### Community 155 - "Toast.tsx"
Cohesion: 0.08
Nodes (31): Drawer(), Props, DashboardData, DEFAULT_STATE, GlobalDrawerContextValue, IconButton(), typeClasses, typeIcons (+23 more)

### Community 156 - "tplink-db.ts"
Cohesion: 0.06
Nodes (25): createFakeDb(), FakeRecognizer, deviceDir(), fake, writeSegment(), fake, okClient, row (+17 more)

### Community 157 - "TrainStatusService"
Cohesion: 0.24
Nodes (6): trainStatusRoutes, checkTrainLinesStatus(), FailureSummary, newestFirst(), TrainStatusService, buildSegments()

### Community 158 - "DeviceTab.test.tsx"
Cohesion: 0.10
Nodes (15): registerServiceWorker(), calls, frente, groups, info, ITEMS, rebootReply, recordings (+7 more)

### Community 160 - "eta.ts"
Cohesion: 0.18
Nodes (22): Arrival, DayType, DEFAULT_SPEED_KMH, MAX_ARRIVALS, NearbyStop, PortalLine, PortalRoute, PortalStop (+14 more)

### Community 163 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

### Community 164 - "status-platform.test.ts"
Cohesion: 0.15
Nodes (8): buildSegments(), StatusCheck, StatusSegment, makeFakeDb(), fake, fake, fake, platform

### Community 165 - "cron.ts"
Cohesion: 0.09
Nodes (24): CronJobEntry, isEnabled(), jobDefinitions, log, registerCrons(), tracedCronJob(), tracer, endOfTodayISO() (+16 more)

### Community 169 - "image-tools.test.ts"
Cohesion: 0.10
Nodes (11): DEFAULT_IMAGE_MODEL, GeneratedImage, ImageGenerationService, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, ModelTool, spies (+3 more)

### Community 170 - "instrumentDb.ts"
Cohesion: 0.29
Nodes (7): instrumentDb(), parseStatement(), runTraced(), traceQuery(), dbDuration, makeClient(), makeQuery()

### Community 173 - "transport/index.tsx"
Cohesion: 0.18
Nodes (12): EmtuTab(), cellStyle(), FailureHistory(), Heatmap(), HeatmapProps, percent(), PERIODS, CONTENT (+4 more)

### Community 176 - "NowTab.test.tsx"
Cohesion: 0.38
Nodes (6): base(), calls, legs, line(), r, stop()

## Knowledge Gaps
- **1192 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1187 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1506 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `@testing-library/react`, `tuya/component/DeviceDrawerContent/index.tsx`, `dash-api.ts`, `train-status/index.tsx`, `tplink/index.tsx`, `BusLines.test.tsx`, `package.json`, `VoiceAssistantContext/index.tsx`, `public-render.tsx`, `Toast.tsx`, `permissions/index.tsx`, `StatusHistory/index.tsx`, `useConfirm`, `ErrorBoundary.test.tsx`, `DeviceTab.test.tsx`, `useStickToBottom.test.tsx`, `LineSearch.test.tsx`, `transport/index.tsx`, `motiva.ts`, `voice-assistant/index.tsx`, `NowTab.test.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `NearbyBusMap.tsx`, `status-platform/index.tsx`, `voice-assistant/index.test.tsx`, `tuya-recharts.tsx`, `NowTab.tsx`, `useToast`, `Topology/index.tsx`, `NetworkMap.tsx`, `TypedText.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `GlobalDrawerContext/index.tsx`, `NearbyBusMap.test.tsx`, `SensorHistoryChart.tsx`, `DatePicker.tsx`, `nearby-bus/index.test.tsx`?**
  _High betweenness centrality (0.250) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `tuya-tools.test.ts`, `assistant/index.ts`, `cameras/service/devices.ts`, `service/conversation.ts`, `instrumentLogger.ts`, `service/collect.ts`, `accounts.ts`, `package.json`, `cameras/service/settings.ts`, `service/index.ts`, `cameras/index.ts`, `authz.ts`, `birthday.test.ts`, `network.ts`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Why does `@testing-library/react` connect `@testing-library/react` to `tuya/component/DeviceDrawerContent/index.tsx`, `dash-api.ts`, `tplink/index.tsx`, `BusLines.test.tsx`, `package.json`, `public-render.tsx`, `Toast.tsx`, `StatusHistory/index.tsx`, `useConfirm`, `ErrorBoundary.test.tsx`, `DeviceTab.test.tsx`, `useStickToBottom.test.tsx`, `LineSearch.test.tsx`, `NowTab.test.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `voice-assistant/index.test.tsx`, `tuya-recharts.tsx`, `Topology/index.tsx`, `TypedText.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `GlobalDrawerContext/index.tsx`, `NearbyBusMap.test.tsx`, `react`, `nearby-bus/index.test.tsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1192 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07071887784921099 - nodes in this community are weakly interconnected._
- **Should `train-status/model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14444444444444443 - nodes in this community are weakly interconnected._
- **Should `cloud/client.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13725490196078433 - nodes in this community are weakly interconnected._