# Graph Report - integra  (2026-12-21)

## Corpus Check
- 565 files · ~286,158 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3688 nodes · 8993 edges · 162 communities (150 shown, 12 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 208 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `092d951c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- google/index.ts
- train-status/service/fetchers/index.ts
- public-render.tsx
- permissions/index.tsx
- sourceMaps.ts
- @testing-library/react
- PresetForm/index.tsx
- dash-api.ts
- withSpan
- NowTab.tsx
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
- service/client.ts
- tuya-tools.test.ts
- agent.ts
- assistant/index.ts
- helpers.ts
- agent.test.ts
- sw.test.ts
- assistantRoutes
- openinference.ts
- cron.ts
- cloudflare/index.test.ts
- TpLinkClient
- cameras/service/devices.ts
- motiva.ts
- voice-assistant/index.tsx
- service/calendar.ts
- HistoryTab.tsx
- elysia
- devDependencies
- service/index.ts
- describe.ts
- train-status.test.ts
- LiveVideo.test.tsx
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- emtu.ts
- permissions/index.ts
- tplink/index.ts
- service/collect.ts
- nearby-bus/index.tsx
- Toast.tsx
- pulsar/index.ts
- syncSettings
- cache.ts
- dvrip.ts
- gotify.ts
- status-platform/model.ts
- frigate/index.test.ts
- routerTelemetry.ts
- service/images.ts
- useToast
- compilerOptions
- google/index.test.ts
- Topology/index.tsx
- NetworkMap.tsx
- nearby-bus/index.test.tsx
- Backend
- googleRoutes
- TypedText.tsx
- status-platform/index.test.tsx
- eta.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- microphone.ts
- cron.test.ts
- Routes
- What You Must Do When Invoked
- instrumentFrontend.ts
- lines.ts
- jobs.test.ts
- transcriber.ts
- NearbyBusMap.test.tsx
- tuya/service/devices.ts
- calendarReminders.ts
- Ciclo de uma rodada
- scripts
- train-status/model.ts
- stacking.test.ts
- useConfirm
- Triggers
- SensorHistoryChart.tsx
- react
- Flow
- ssh.test.ts
- handler.ts
- DatePicker.tsx
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- server/index.test.ts
- speaker.ts
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- network.ts
- tuya/events.ts
- imageGeneration.ts
- passwordCrypto.ts
- wakeWord.ts
- server/index.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- eta.test.ts
- Integra
- cameras/service/settings.ts
- db/auth.ts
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
- ResourceType
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts
- tools/calendar.ts
- cameras/service/devices.test.ts
- TrainLineStatus
- DeviceTab.test.tsx
- chatStream.test.ts
- public/index.tsx
- LineSearch.test.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 169 edges
2. `useToast()` - 92 edges
3. `@testing-library/react` - 70 edges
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

## Communities (162 total, 12 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.09
Nodes (37): getCamerasEdenClient(), CameraDescription, cameras(), DeviceTab(), Dialog, DIALOG_TITLES, ImportButton(), Sections() (+29 more)

### Community 1 - "google/index.ts"
Cohesion: 0.29
Nodes (10): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+2 more)

### Community 2 - "train-status/service/fetchers/index.ts"
Cohesion: 0.14
Nodes (24): happy-dom, ProcessedTrainLine, CCRResponse, fetchCCRLines(), processCCRLines(), CPTMLine, fetchCPTMLines(), processCPTMLines() (+16 more)

### Community 3 - "public-render.tsx"
Cohesion: 0.10
Nodes (18): Me, MeContext, malformed(), renderWithMe(), Providers(), renderProvider(), calls, Cfg (+10 more)

### Community 4 - "permissions/index.tsx"
Cohesion: 0.11
Nodes (20): getPermissionsEdenClient(), ACTION_LABELS, buildResourceSections(), errorText(), Grants, isResourceFullyGranted(), KIND_LABELS, matchesSearch() (+12 more)

### Community 5 - "sourceMaps.ts"
Cohesion: 0.14
Nodes (21): RUM_SERVICE_NAME, main(), appVersion(), buildZip(), concat(), crc32(), CRC_TABLE, log (+13 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.06
Nodes (47): ToastProvider(), @testing-library/react, pick(), Call, fail(), Handler, mockTuyaFetch(), btn() (+39 more)

### Community 7 - "PresetForm/index.tsx"
Cohesion: 0.12
Nodes (37): Props, RingPicker(), Props, Slider(), DeviceCard(), LampControls(), Tab, TABS (+29 more)

### Community 8 - "dash-api.ts"
Cohesion: 0.03
Nodes (64): ApiCall, fail(), fakeRecharts(), Handler, Reply, useApi(), renderWithProviders(), calls (+56 more)

### Community 9 - "withSpan"
Cohesion: 0.10
Nodes (21): node-ssh, instrumentDb(), parseStatement(), runTraced(), traceQuery(), headerAttributes(), instrumentGaxios(), patch() (+13 more)

### Community 10 - "NowTab.tsx"
Cohesion: 0.07
Nodes (42): getMotivaTrilhosEdenClient(), LegCard(), LINE_COLORS, eta(), LineDiagram(), shortName(), STATUS_STYLE, BusLines() (+34 more)

### Community 11 - "tplink/index.tsx"
Cohesion: 0.07
Nodes (45): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+37 more)

### Community 12 - "guard.ts"
Cohesion: 0.12
Nodes (39): zod, BirthdayRow, MONTHS, cronTools(), defaultAccount(), gmailTools(), requireScope(), resolveLabel() (+31 more)

### Community 13 - "accounts.ts"
Cohesion: 0.23
Nodes (13): google, googleAccounts, AccountRow, GoogleAccountClient, GoogleAccountSummary, ALL_SCOPES, GOOGLE_SCOPES, GoogleScope (+5 more)

### Community 14 - "schema.ts"
Cohesion: 0.09
Nodes (28): drizzle-orm, cronJobSettings, crons, db, platformStatusChecks, tplink, tplinkDeviceType, tplinkInterfaces (+20 more)

### Community 15 - "package.json"
Cohesion: 0.06
Nodes (36): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, APP_VERSION (+28 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "camerasRoutes"
Cohesion: 0.21
Nodes (11): camerasRoutes, CameraInput, CameraDeviceService, captureThumbnail(), changePreset(), formatStorage(), gotoPreset(), listPresets() (+3 more)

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
Cohesion: 0.12
Nodes (22): AssistantImage, addUsage(), AssistantMessage, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS, NOOP_VALUE (+14 more)

### Community 22 - "voice.ts"
Cohesion: 0.06
Nodes (17): FAKE_SAMPLE_RATE, FakeAudioContext, FakeBufferSource, FakePort, FakeRecognizer, FakeVoskClient, FakeWorkletNode, installVoiceFakes() (+9 more)

### Community 23 - "tuyaRoutes"
Cohesion: 0.10
Nodes (6): grantCreatorOrRollback(), tuyaRoutes, PresetService, handleSensorReport(), SensorService, revokeResourceGrants()

### Community 24 - "authz.ts"
Cohesion: 0.08
Nodes (34): ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER, AUTH_USERNAME_HEADER, authz, AUTHZ_PLUGIN_NAME (+26 more)

### Community 25 - "tuya/index.test.ts"
Cohesion: 0.11
Nodes (19): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, chain, fakeDbCalls, fakeDbResults, installFakeDb() (+11 more)

### Community 26 - "recordings.ts"
Cohesion: 0.12
Nodes (22): RECORDING_FILE, DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues (+14 more)

### Community 27 - "service/gmail.ts"
Cohesion: 0.12
Nodes (12): RFC-2047, cleanAccessCodeEmails(), clientFromRow(), buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader() (+4 more)

### Community 28 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.07
Nodes (39): DASHBOARD_LIST, DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, GlobalDrawerProvider(), useGlobalDrawer(), getCronsEdenClient() (+31 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "voice-assistant/index.test.tsx"
Cohesion: 0.06
Nodes (39): sse(), controlledStream(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config (+31 more)

### Community 31 - "ErrorBoundary.test.tsx"
Cohesion: 0.11
Nodes (16): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+8 more)

### Community 32 - "router.ts"
Cohesion: 0.09
Nodes (37): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached() (+29 more)

### Community 33 - "service/client.ts"
Cohesion: 0.18
Nodes (16): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClientOptions, tracer, aesDecrypt(), aesEncrypt(), md5Hex() (+8 more)

### Community 34 - "tuya-tools.test.ts"
Cohesion: 0.08
Nodes (24): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+16 more)

### Community 35 - "agent.ts"
Cohesion: 0.09
Nodes (23): @openrouter/agent, AssistantSettings, EmitStreamEvent, AssistantAgent, buildInstructions(), DEFAULT_MODEL, guardActionClaims(), InputMessage (+15 more)

### Community 36 - "assistant/index.ts"
Cohesion: 0.16
Nodes (18): ChatRequestBody, log, VOSK_MODEL_FILE, voskAssetRoutes, AssistantConfig, ChatBody, ChatReply, ConversationDetail (+10 more)

### Community 37 - "helpers.ts"
Cohesion: 0.09
Nodes (16): ImageGenerationService, row, spies, cal, spies, spies, makeContext(), provideEnv() (+8 more)

### Community 38 - "agent.test.ts"
Cohesion: 0.11
Nodes (14): authzTestOverride, installTestAuthz(), TEST_USER, FakeOpenRouter, Message, requests, RunnableTool, spies (+6 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "assistantRoutes"
Cohesion: 0.14
Nodes (9): StoredImage, assistantRoutes, toChatRequest(), toSummary(), ChatRequest, ConversationService, titleFrom(), ImageStorage (+1 more)

### Community 41 - "openinference.ts"
Cohesion: 0.05
Nodes (66): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, httpClientDuration, asArray(), asNumber() (+58 more)

### Community 42 - "cron.ts"
Cohesion: 0.09
Nodes (21): CronJobEntry, isEnabled(), jobDefinitions, jobRegistry, log, registerCrons(), tracedCronJob(), tracer (+13 more)

### Community 43 - "cloudflare/index.test.ts"
Cohesion: 0.13
Nodes (13): cloudflare, bypassToken, cloudflare, cloudflareRoutes, CloudflareRules, checkIfIsValid, cloudflareRoutes, createToken (+5 more)

### Community 44 - "TpLinkClient"
Cohesion: 0.24
Nodes (4): TpLinkClient, withSpan(), getRouterClient(), getStatus()

### Community 45 - "cameras/service/devices.ts"
Cohesion: 0.15
Nodes (14): ipToHex(), blockedUntil, cameraReplied(), CONFIG_ITEMS, configPatcher(), connect(), inFlight, LOGIN_BLOCK_MS (+6 more)

### Community 46 - "motiva.ts"
Cohesion: 0.14
Nodes (20): motivaTrilhosRoutes, APIM_HOST, CCR_LINE_IDS, CcrLineResponse, COMMUTE_LEGS, CommuteLeg, LineDepartures, MotivaLine (+12 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.07
Nodes (39): ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant(), Orb(), Props, STATE_CLASSES, STATE_LABELS, TOOL_ACTIVITY (+31 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.14
Nodes (16): calendarTools(), toView(), uniqueBy(), BRAZILIAN_HOLIDAYS_CALENDAR_ID, Calendar, CalendarService, clampResults(), EventInput (+8 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (19): dayLabel(), dayRange(), DaySummary, FrigateEvent, getJson(), HistoryTab(), hourOf(), unix() (+11 more)

### Community 50 - "elysia"
Cohesion: 0.10
Nodes (22): author, email, name, url, description, displayName, license, name (+14 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "service/index.ts"
Cohesion: 0.13
Nodes (25): createResourceGrant(), createRouteGrant(), GrantStatus, listResourceGrantRows(), listResources(), listRouteGrantRows(), listUserGrants(), loadCatalog() (+17 more)

### Community 53 - "describe.ts"
Cohesion: 0.14
Nodes (16): DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items, LOG_TYPES (+8 more)

### Community 54 - "train-status.test.ts"
Cohesion: 0.13
Nodes (12): trainStatusRoutes, checkTrainLinesStatus(), FailureSummary, newestFirst(), TrainStatusService, buildSegments(), ccrBody, cptmBody (+4 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.11
Nodes (31): DEVICE_AS_SENSOR, SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery, includeHiddenQuery (+23 more)

### Community 58 - "emtu.ts"
Cohesion: 0.17
Nodes (16): nearbyBusRoutes, CATALOG_URL, LINE_CODE, NEARBY_BUS_LINES, cache, fetchAllLines(), fetchLineCatalog(), fetchPortalLine() (+8 more)

### Community 59 - "permissions/index.ts"
Cohesion: 0.18
Nodes (16): LAST_MANAGER, meRoutes, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, deleteResourceGrant(), deleteRouteGrant() (+8 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.08
Nodes (15): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, rebootRouter() (+7 more)

### Community 61 - "service/collect.ts"
Cohesion: 0.07
Nodes (30): DiskUsage(), usageColor(), DiskSnapshot, serverMetrics, serverMetricsSnapshots, serverMetricsSpeedtestSnapshots, serverMetricsRoutes, collectServerMetrics() (+22 more)

### Community 62 - "nearby-bus/index.tsx"
Cohesion: 0.11
Nodes (29): etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), streetName(), Arrival, nearestBus(), NO_LINES (+21 more)

### Community 63 - "Toast.tsx"
Cohesion: 0.13
Nodes (24): IconButton(), ToastContainer(), typeClasses, typeIcons, Toast, ToastAction, ToastContext, ToastContextValue (+16 more)

### Community 64 - "pulsar/index.ts"
Cohesion: 0.06
Nodes (37): crypto-js, ws, key(), IConfig, LoggerLevel, TuyaMessageSubscribeWebsocket, getTuyaEnvConfig(), IEnvConfig (+29 more)

### Community 65 - "syncSettings"
Cohesion: 0.15
Nodes (15): CircuitBreakerState, CONFIG, errorStates, getCircuitBreakerState(), log, recordError(), recordSuccess(), shouldThrottle() (+7 more)

### Community 66 - "cache.ts"
Cohesion: 0.15
Nodes (17): checkCameraInterfaces(), summarySchema, SUPPORT_SENDERS, watchSupportTickets(), chatJson(), syncTpLinkData(), normalizeMac(), checkMissingReservations() (+9 more)

### Community 67 - "dvrip.ts"
Cohesion: 0.10
Nodes (22): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG, MSG_NAMES, Reply, RET_OK (+14 more)

### Community 68 - "gotify.ts"
Cohesion: 0.29
Nodes (7): authentikRoutes, loginFailedBody, generateMessage(), notifyGotify(), sendGotifyMessage(), gotify, sent

### Community 69 - "status-platform/model.ts"
Cohesion: 0.05
Nodes (35): birthday, birthdayEvents, platforms, platformStatusEnum, platformTypeEnum, statusPlatform, birthdayTools(), toView() (+27 more)

### Community 70 - "frigate/index.test.ts"
Cohesion: 0.19
Nodes (5): env, FakeWebSocket, get(), login, sent

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.11
Nodes (28): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-logs, @opentelemetry/sdk-metrics, elysiaOtel (+20 more)

### Community 72 - "service/images.ts"
Cohesion: 0.15
Nodes (13): log, sweepAssistantImages(), buildInput(), IMAGE_EXTENSIONS, IMAGE_ROUTE, IMAGE_URL_TTL_SECONDS, MAX_IMAGE_BYTES, ORPHAN_GRACE_MS (+5 more)

### Community 73 - "useToast"
Cohesion: 0.09
Nodes (47): Props, Switch(), useToast(), getFrigateEdenClient(), getTuyaEdenClient(), ApplyPresetModal(), Props, ControlsTab() (+39 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "google/index.test.ts"
Cohesion: 0.19
Nodes (10): googleapis, chain, installDb(), real, restoreDb(), state, spies, env (+2 more)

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

### Community 80 - "googleRoutes"
Cohesion: 0.29
Nodes (4): googleRoutes, GoogleAccountService, oauthCredentials(), redirectUri()

### Community 81 - "TypedText.tsx"
Cohesion: 0.15
Nodes (12): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, MAX_TYPING_LAG, Props, TypedText(), TYPING_INTERVAL_MS, useTypewriter() (+4 more)

### Community 82 - "status-platform/index.test.tsx"
Cohesion: 0.21
Nodes (8): calls, history(), historyFn(), iso(), now, realRecharts, rows, submit()

### Community 83 - "eta.ts"
Cohesion: 0.25
Nodes (12): Arrival, DayType, DEFAULT_SPEED_KMH, MAX_ARRIVALS, NearbyStop, PortalLine, PortalRoute, PortalStop (+4 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "microphone.ts"
Cohesion: 0.24
Nodes (10): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, openDevice(), openMicrophone() (+2 more)

### Community 87 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "instrumentFrontend.ts"
Cohesion: 0.13
Nodes (19): Content(), initialsOf(), fetchRumConfig(), getRumSessionId(), instrumentFrontend(), recordErrorSpan(), ReportedErrorIds, @openobserve/browser-logs (+11 more)

### Community 91 - "lines.ts"
Cohesion: 0.35
Nodes (10): dayType(), localClock(), nextDepartures(), parseTimes(), scheduleOf(), tableOf(), lineOverview(), SAT (+2 more)

### Community 92 - "jobs.test.ts"
Cohesion: 0.12
Nodes (15): Classification, classificationSchema, destinationFor(), extractPayslips(), PAYSLIP_SENDERS, ChatCompletionResponse, MessageContent, label() (+7 more)

### Community 93 - "transcriber.ts"
Cohesion: 0.22
Nodes (11): Microphone, Listening, listenOnce(), ListenOptions, rms(), transcribe(), VAD, cleanTranscript() (+3 more)

### Community 94 - "NearbyBusMap.test.tsx"
Cohesion: 0.18
Nodes (10): appended, created, fakeGoogle(), idleCallbacks, imported, markers, paths, point() (+2 more)

### Community 95 - "tuya/service/devices.ts"
Cohesion: 0.09
Nodes (22): DeviceCommand, DeviceState, DATA_CENTERS, getDeviceDetail(), getDevicesMacs(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands() (+14 more)

### Community 96 - "calendarReminders.ts"
Cohesion: 0.27
Nodes (11): endOfTodayISO(), formatEventMessage(), formatSaoPaulo(), getPending(), NON_EVENTS, PendingReminder, scheduleCalendarMessages(), sendScheduledMessages() (+3 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, assistant:model, assistant:voices, build:web, db:studio, db:sync, dev, lint (+3 more)

### Community 99 - "train-status/model.ts"
Cohesion: 0.16
Nodes (15): Card(), Props, STATUS_DOT, STATUS_LABEL, HEALTHY_STATUSES, Props, StatusCheck, StatusSegment (+7 more)

### Community 102 - "useConfirm"
Cohesion: 0.12
Nodes (22): ConfirmDialog(), ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmProvider(), ConfirmState, DEFAULT_STATE, useConfirm() (+14 more)

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "SensorHistoryChart.tsx"
Cohesion: 0.12
Nodes (24): formatTime(), MemoryChart(), Point, formatTime(), NetworkChart(), Point, formatTime(), Point (+16 more)

### Community 105 - "react"
Cohesion: 0.10
Nodes (19): Drawer(), Props, Props, SegmentedControl(), CameraCard(), EventsTab(), FrigateEvent, when() (+11 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "ssh.test.ts"
Cohesion: 0.18
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 108 - "handler.ts"
Cohesion: 0.31
Nodes (7): TuyaStatusEntry, fullStatusByDevice, handleDeviceReport(), handleOnlineChange(), handlePulsarMessage(), tracer, TuyaDeviceEvent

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

### Community 115 - "speaker.ts"
Cohesion: 0.42
Nodes (8): createSpeech(), loadSpeech(), outputContext(), playChime(), playWaiting(), speak(), Speaking, Speech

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

### Community 120 - "network.ts"
Cohesion: 0.12
Nodes (18): tplinkDevices, discoverCameras(), DiscoveredCamera, DiscoveredInterface, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE (+10 more)

### Community 121 - "tuya/events.ts"
Cohesion: 0.09
Nodes (12): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, TuyaEventBus, tuyaEvents, Device (+4 more)

### Community 122 - "imageGeneration.ts"
Cohesion: 0.28
Nodes (6): DEFAULT_IMAGE_MODEL, GeneratedImage, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, bodies

### Community 123 - "passwordCrypto.ts"
Cohesion: 0.54
Nodes (6): arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer(), uint8ArrayToHex()

### Community 124 - "wakeWord.ts"
Cohesion: 0.22
Nodes (10): isWakePhrase(), loadModel(), MODEL_URL, startWakeWord(), WAKE_COOLDOWN_MS, WAKE_PHRASES, WakeWordEngine, WASM_URL (+2 more)

### Community 125 - "server/index.ts"
Cohesion: 0.09
Nodes (31): @elysia/static, builtAssets(), DbSyncOutcome, log, PushSchema, SchemaDatabase, syncSchemaOnStartup(), app (+23 more)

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

### Community 130 - "eta.test.ts"
Cohesion: 0.18
Nodes (15): PortalVehicle, alongRoute(), decodePolyline(), findNearbyStops(), haversine(), rad(), SAT, SUN (+7 more)

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "cameras/service/settings.ts"
Cohesion: 0.10
Nodes (25): cameraDevices, camerasSchema, presetThumbnails, cameraCall(), cameraBody, cameraSettingsBody, CameraSettingsInput, formatBody (+17 more)

### Community 133 - "db/auth.ts"
Cohesion: 0.29
Nodes (6): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.13
Nodes (17): assistant, assistantConversations, assistantMessages, assistantUserSettings, StoredAction, AssistantAction, AssistantUsage, addUsage() (+9 more)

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

### Community 145 - "ResourceType"
Cohesion: 0.47
Nodes (6): Catalog, ResourceGrantRow, ResourceGrantView, ResourceOption, ResourceAction, ResourceType

### Community 155 - "tools/calendar.ts"
Cohesion: 0.70
Nodes (4): allDayNextDay(), resolveDay(), resolveRange(), saoPauloDate()

### Community 156 - "cameras/service/devices.test.ts"
Cohesion: 0.14
Nodes (12): createFakeDb(), fake, sent, fake, okClient, row, seenCreds, creds() (+4 more)

### Community 157 - "TrainLineStatus"
Cohesion: 0.83
Nodes (3): TrainLineStatus, StatusCheck, StatusSegment

### Community 158 - "DeviceTab.test.tsx"
Cohesion: 0.11
Nodes (12): registerServiceWorker(), calls, frente, imported, info, ITEMS, recordings, render() (+4 more)

### Community 159 - "chatStream.test.ts"
Cohesion: 0.33
Nodes (3): streamChat(), REPLY, sent

### Community 162 - "public/index.tsx"
Cohesion: 0.15
Nodes (11): ensureCloudflareBypass(), MeContextValue, MeProvider(), MeStatus, ResourceGrant, useMe(), isAccessDenied(), PERMISSION_DENIED_MESSAGE (+3 more)

### Community 163 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

## Knowledge Gaps
- **1152 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1147 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1461 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `public-render.tsx`, `permissions/index.tsx`, `@testing-library/react`, `PresetForm/index.tsx`, `dash-api.ts`, `NowTab.tsx`, `tplink/index.tsx`, `BusLines.test.tsx`, `package.json`, `NowTab.test.tsx`, `VoiceAssistantContext/index.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `voice-assistant/index.test.tsx`, `ErrorBoundary.test.tsx`, `DeviceTab.test.tsx`, `public/index.tsx`, `LineSearch.test.tsx`, `voice-assistant/index.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `service/collect.ts`, `nearby-bus/index.tsx`, `Toast.tsx`, `useToast`, `Topology/index.tsx`, `NetworkMap.tsx`, `nearby-bus/index.test.tsx`, `TypedText.tsx`, `status-platform/index.test.tsx`, `tplink/index.test.tsx`, `instrumentFrontend.ts`, `NearbyBusMap.test.tsx`, `train-status/model.ts`, `useConfirm`, `SensorHistoryChart.tsx`, `DatePicker.tsx`?**
  _High betweenness centrality (0.235) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `cache.ts`, `tuya-tools.test.ts`, `cameras/service/settings.ts`, `status-platform/model.ts`, `service/conversation.ts`, `cloudflare/index.test.ts`, `cameras/service/devices.ts`, `accounts.ts`, `package.json`, `service/collect.ts`, `service/index.ts`, `network.ts`, `authz.ts`, `server/index.ts`, `tuya/service/devices.ts`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `google/index.ts`, `cameras/service/settings.ts`, `package.json`, `safeEnvGet`, `tools/calendar.ts`, `agent.ts`, `assistant/index.ts`, `cron.ts`, `cloudflare/index.test.ts`, `motiva.ts`, `train-status.test.ts`, `tuya/index.ts`, `emtu.ts`, `permissions/index.ts`, `tplink/index.ts`, `service/collect.ts`, `cache.ts`, `gotify.ts`, `status-platform/model.ts`, `google/index.test.ts`, `jobs.test.ts`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1152 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09408033826638477 - nodes in this community are weakly interconnected._
- **Should `train-status/service/fetchers/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14015151515151514 - nodes in this community are weakly interconnected._
- **Should `public-render.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10153846153846154 - nodes in this community are weakly interconnected._