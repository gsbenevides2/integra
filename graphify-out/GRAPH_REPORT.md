# Graph Report - integra  (2026-12-21)

## Corpus Check
- 563 files · ~284,350 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .lock 1, .toml 1)

## Summary
- 3673 nodes · 8961 edges · 165 communities (145 shown, 20 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 208 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bcc6ac8d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- forms.tsx
- tuyaRoutes
- train-status/model.ts
- MeContext.tsx
- permissions/index.tsx
- instrumentFrontend.ts
- @testing-library/react
- LampControls.tsx
- dash-api.ts
- audio.ts
- nearby-bus/index.tsx
- tuya/index.tsx
- guard.ts
- accounts.ts
- schema.ts
- package.json
- status-platform/service/fetchers/index.ts
- cameras/service/settings.ts
- frigate/index.ts
- service/alarm.ts
- dependencies
- VoiceAssistantContext/index.tsx
- voice.ts
- SensorService
- authz.ts
- tuya-db.ts
- recordings.ts
- GmailService
- GlobalDrawerContext/index.tsx
- StatusHistory/index.tsx
- voice-assistant/index.test.tsx
- permissions/index.ts
- router.ts
- service/client.ts
- tuya-tools.test.ts
- agent.ts
- assistant/model.ts
- assistant/index.test.ts
- network.test.ts
- sw.test.ts
- assistant/index.ts
- openinference.ts
- safeEnvGet
- helpers/auth.ts
- TpLinkClient
- describe.ts
- NowTab.tsx
- voice-assistant/index.tsx
- service/calendar.ts
- HistoryTab.tsx
- openapi.ts
- devDependencies
- service/index.ts
- server/index.ts
- cameras/service/devices.ts
- LiveVideo.test.tsx
- 2. Inventário de endpoints (extraído do `libapp.so`)
- tuya/index.ts
- nearby-bus/model.ts
- provider.test.tsx
- tplink/index.ts
- server-metrics.test.ts
- NearbyBusMap.tsx
- PlatformFormModal/index.tsx
- pulsar/index.ts
- syncSettings
- network.ts
- dvrip.ts
- instrumentLogger.ts
- CameraPage/index.test.tsx
- frigate/index.test.ts
- routerTelemetry.ts
- birthday/index.tsx
- renderWithProviders
- compilerOptions
- service/images.ts
- Topology/index.tsx
- NetworkMap.tsx
- nearby-bus/index.test.tsx
- Backend
- getConnectedDevices
- MessageMarkdown.tsx
- FakeAudioContext
- tplink/index.test.ts
- tplink/index.test.tsx
- imageUpload.test.ts
- status-platform/index.test.tsx
- cron.test.ts
- Routes
- What You Must Do When Invoked
- withSpan
- PresetPanel.test.tsx
- jobs.test.ts
- microphone.ts
- train-status/index.test.tsx
- tuya/service/devices.ts
- cron.ts
- Ciclo de uma rodada
- scripts
- train-status/index.tsx
- stacking.test.ts
- public-render.tsx
- Triggers
- SensorHistoryChart.tsx
- Flow
- ssh.test.ts
- service/gmail.ts
- CameraDeviceService
- Development Workflow
- Integra — Complete Overview
- Tuya
- graphify reference: extra exports and benchmark
- server/index.test.ts
- db/auth.ts
- `server/shared/` — cross-module services
- elevenlabs-voices.ts
- discovery.test.ts
- check-coverage.ts
- train-status/client.ts
- state.ts
- google/index.ts
- TpLinkSettingsService
- wakeWord.ts
- db/sync.ts
- Cameras (Xiongmai / iCSee)
- Configuration
- Environment
- graphify reference: query, path, explain
- TuyaEventBus
- Integra
- cameras/index.ts
- tuya-recharts.tsx
- AGENTS.md
- service/conversation.ts
- Example: Authentik Login Failed
- build-web.ts
- Architecture
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- LampControls.test.tsx
- agent.test.ts
- watch.sh
- HistoryService
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- docker-meta.sh
- prepare-release.sh
- release.sh
- extraction-spec.md
- global.d.ts
- typedText.test.tsx
- passwordCrypto.ts
- metrics.ts
- react
- DatePicker.tsx
- NowTab.test.tsx
- LineSearch.test.tsx
- drizzle-kit
- BusLines.test.tsx
- useToast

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
- `Probe()` --calls--> `useMe()`  [EXTRACTED]
  test/public/components/me.test.tsx → public/components/MeContext.tsx
- `Bad()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `Trigger()` --calls--> `useToast()`  [EXTRACTED]
  test/public/components/feedback.test.tsx → public/components/ToastContext.tsx
- `make()` --indirect_call--> `key()`  [INFERRED]
  test/server/modules/tuya/service/pulsar/client.test.ts → server/modules/cameras/service/recordings.ts
- `mk()` --calls--> `TpLinkClient`  [EXTRACTED]
  test/server/modules/tplink/service/client.test.ts → server/modules/tplink/service/client.ts

## Import Cycles
- None detected.

## Communities (165 total, 20 thin omitted)

### Community 0 - "forms.tsx"
Cohesion: 0.07
Nodes (51): ConfirmContext, ConfirmContextValue, ConfirmOptions, ConfirmState, DEFAULT_STATE, useConfirm(), useConfirmState(), getCamerasEdenClient() (+43 more)

### Community 1 - "tuyaRoutes"
Cohesion: 0.15
Nodes (5): tuyaRoutes, DeviceCommand, getDevicesMacs(), DeviceService, PresetService

### Community 2 - "train-status/model.ts"
Cohesion: 0.09
Nodes (36): happy-dom, MONITORED_LINE_CODES, ProcessedTrainLine, TrainCompany, TrainLineData, TrainLineStatus, CCRResponse, fetchCCRLines() (+28 more)

### Community 3 - "MeContext.tsx"
Cohesion: 0.09
Nodes (24): Me, MeContext, MeContextValue, MeProvider(), MeStatus, ResourceGrant, isAccessDenied(), PERMISSION_DENIED_MESSAGE (+16 more)

### Community 4 - "permissions/index.tsx"
Cohesion: 0.07
Nodes (30): Content(), initialsOf(), useMe(), Toast, ToastAction, ToastContext, ToastContextValue, ToastType (+22 more)

### Community 5 - "instrumentFrontend.ts"
Cohesion: 0.05
Nodes (48): CRASH_COPIED_LABEL, CRASH_COPY_LABEL, CRASH_DESCRIPTION, CRASH_EVENT_NAME, CRASH_RELOAD_LABEL, CRASH_SESSION_LABEL, CRASH_TITLE, CRASH_TRACE_LABEL (+40 more)

### Community 6 - "@testing-library/react"
Cohesion: 0.11
Nodes (30): @testing-library/react, Call, fail(), Handler, mockTuyaFetch(), btn(), device(), field() (+22 more)

### Community 7 - "LampControls.tsx"
Cohesion: 0.08
Nodes (48): Props, RingPicker(), Props, Slider(), DeviceCard(), LampControls(), Tab, TABS (+40 more)

### Community 8 - "dash-api.ts"
Cohesion: 0.07
Nodes (28): ApiCall, fail(), Handler, Reply, useApi(), calls, rows, submit() (+20 more)

### Community 9 - "audio.ts"
Cohesion: 0.10
Nodes (24): acquireElevenLabsSlot(), AudioService, DEFAULT_ELEVENLABS_MODEL, DEFAULT_TTS_MODEL, DEFAULT_VOICE, ELEVENLABS_API_URL, ELEVENLABS_OUTPUT_FORMAT, ELEVENLABS_RETRY_DELAYS_MS (+16 more)

### Community 10 - "nearby-bus/index.tsx"
Cohesion: 0.15
Nodes (23): LineCard(), money(), etaLabel(), FALLBACK_LINE_COLOR, LINE_COLORS, lineBranch(), lineColor(), placeName() (+15 more)

### Community 11 - "tuya/index.tsx"
Cohesion: 0.08
Nodes (52): Button(), Props, Variant, variantClasses, Input(), Props, Modal(), Props (+44 more)

### Community 12 - "guard.ts"
Cohesion: 0.12
Nodes (39): zod, BirthdayRow, MONTHS, cronTools(), defaultAccount(), gmailTools(), requireScope(), resolveLabel() (+31 more)

### Community 13 - "accounts.ts"
Cohesion: 0.14
Nodes (17): google, googleAccounts, AccountRow, clientFromRow(), GoogleAccountClient, GoogleAccountService, GoogleAccountSummary, oauthCredentials() (+9 more)

### Community 14 - "schema.ts"
Cohesion: 0.06
Nodes (46): DiskUsage(), usageColor(), cloudflare, drizzle-orm, bypassToken, cloudflare, cronJobSettings, crons (+38 more)

### Community 15 - "package.json"
Cohesion: 0.07
Nodes (33): IMPORT_GROUPS, REACT_FIRST_IMPORT_GROUPS, module, patchedDependencies, @tuya/tuya-connector-nodejs@2.1.2, private, type, bun-types (+25 more)

### Community 16 - "status-platform/service/fetchers/index.ts"
Cohesion: 0.12
Nodes (29): AtlassianIncidentResponse, AtlassianStatusResponse, fetchFromAtlassianStatuspage(), CloudflareStatusResponse, fetchFromCloudflareStatus(), fetchFromGenericHttp(), fetchFromIncidentIoStatus(), IncidentIoIncidentsResponse (+21 more)

### Community 17 - "cameras/service/settings.ts"
Cohesion: 0.13
Nodes (25): camerasRoutes, CameraSettingsInput, cameraReplied(), configPatcher(), connect(), DvripClient, DvripError, applyCameraSettings() (+17 more)

### Community 18 - "frigate/index.ts"
Cohesion: 0.22
Nodes (18): cameraName, frigateRoutes, proxyFrigate(), unavailable(), CAMERA_FEATURES, cameraLiveConfig(), cameraSnapshot(), frigateFetch() (+10 more)

### Community 19 - "service/alarm.ts"
Cohesion: 0.09
Nodes (34): CalendarEvent, checkTrainLinesAlarm(), ALARM_STATE_KEY, AlarmChange, AlarmLine, AlarmLineState, AlarmWindow, alarmWindowKey() (+26 more)

### Community 20 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, cloudflare, crypto-js, drizzle-kit, drizzle-orm, elysia, @elysia/eden, @elysia/openapi (+32 more)

### Community 21 - "VoiceAssistantContext/index.tsx"
Cohesion: 0.08
Nodes (33): streamChat(), AssistantImage, addUsage(), AssistantMessage, CHAT_ROUTE_KEY, CHIME_ECHO_MS, errorMessage(), LISTEN_TIMEOUTS (+25 more)

### Community 22 - "voice.ts"
Cohesion: 0.10
Nodes (14): FAKE_SAMPLE_RATE, FakePort, FakeRecognizer, FakeVoskClient, FakeWorkletNode, installVoiceFakes(), Listener, realMediaDevices (+6 more)

### Community 24 - "authz.ts"
Cohesion: 0.07
Nodes (36): grantCreatorOrRollback(), ALL_ACTIONS, ALL_READABLE, allowsDevOverride(), AUTH_NAME_HEADER, AUTH_UID_HEADER, AUTH_USERNAME_HEADER, authz (+28 more)

### Community 25 - "tuya-db.ts"
Cohesion: 0.14
Nodes (16): mockTuyaFetch(), setTuyaEnv(), TuyaCall, tuyaEnv, chain, fakeDbCalls, fakeDbResults, installFakeDb() (+8 more)

### Community 26 - "recordings.ts"
Cohesion: 0.13
Nodes (21): DIR, Job, jobs, KEEP_RECORDINGS, prepareRecording(), prune(), queues, recordingJob (+13 more)

### Community 27 - "GmailService"
Cohesion: 0.15
Nodes (10): googleRoutes, cleanAccessCodeEmails(), Classification, classificationSchema, destinationFor(), extractPayslips(), PAYSLIP_SENDERS, findHeader() (+2 more)

### Community 28 - "GlobalDrawerContext/index.tsx"
Cohesion: 0.05
Nodes (48): DASHBOARD_LIST, DashboardData, DEFAULT_STATE, GlobalDrawerContext, GlobalDrawerContextValue, GlobalDrawerProvider(), useGlobalDrawer(), getCronsEdenClient() (+40 more)

### Community 29 - "StatusHistory/index.tsx"
Cohesion: 0.11
Nodes (29): availabilityTone(), FALLBACK_VISUAL, formatClock(), formatDateTime(), formatDuration(), formatDurationLong(), formatPercent(), formatRange() (+21 more)

### Community 30 - "voice-assistant/index.test.tsx"
Cohesion: 0.09
Nodes (19): controlledStream(), holdChat(), ALLOWED, CAMERA_IMAGE, chatImages, clearReply, config, CONFIGURER (+11 more)

### Community 31 - "permissions/index.ts"
Cohesion: 0.18
Nodes (18): LAST_MANAGER, meRoutes, NOT_FOUND_USER, permissionsRoutes, resourceGrantBody, routeGrantBody, createResourceGrant(), deleteResourceGrant() (+10 more)

### Community 32 - "router.ts"
Cohesion: 0.12
Nodes (30): addDHCPEntry(), addFirewallRule(), getAvailableFirewallRuleStackId(), HOST_CONNECTION, isAlreadyExistsResponse(), KnownHost, listDHCPEntry(), listFirewallChains() (+22 more)

### Community 33 - "service/client.ts"
Cohesion: 0.18
Nodes (16): COMMON_HEADERS, log, TPLINK_SERVICE_ATTRS, TpLinkClientOptions, tracer, aesDecrypt(), aesEncrypt(), md5Hex() (+8 more)

### Community 34 - "tuya-tools.test.ts"
Cohesion: 0.08
Nodes (24): tuya, tuyaDeviceKind, tuyaDevices, tuyaDeviceStateHistory, tuyaPresets, tuyaSensorKind, tuyaSensorReadings, tuyaSensors (+16 more)

### Community 35 - "agent.ts"
Cohesion: 0.09
Nodes (23): @openrouter/agent, assistantUserSettings, AssistantSettings, EmitStreamEvent, AssistantAgent, buildInstructions(), DEFAULT_MODEL, guardActionClaims() (+15 more)

### Community 36 - "assistant/model.ts"
Cohesion: 0.15
Nodes (15): ChatRequestBody, AssistantConfig, ChatBody, ChatReply, ConversationDetail, ConversationSummary, MAX_ATTACHED_IMAGES, MAX_AUDIO_BYTES (+7 more)

### Community 37 - "assistant/index.test.ts"
Cohesion: 0.11
Nodes (15): ImageGenerationService, row, spies, spies, makeContext(), provideEnv(), RunnableTool, runTool() (+7 more)

### Community 38 - "network.test.ts"
Cohesion: 0.12
Nodes (13): DiscoveredCamera, DISCOVERY_PORT, hexToIp(), parseReply(), PROBE, tracer, CABO, fake (+5 more)

### Community 39 - "sw.test.ts"
Cohesion: 0.08
Nodes (18): dropOtherVersions(), ExtendableEventLike, FetchEventLike, OWNED_CACHES, ServiceWorkerScope, staleWhileRevalidate(), sw, cacheNames (+10 more)

### Community 40 - "assistant/index.ts"
Cohesion: 0.12
Nodes (12): StoredImage, logWarn(), assistantRoutes, log, toChatRequest(), toSummary(), VOSK_MODEL_FILE, ChatRequest (+4 more)

### Community 41 - "openinference.ts"
Cohesion: 0.10
Nodes (42): headerAttributes(), InstrumentedInit, instrumentFetch(), peekBody(), PreconnectOptions, httpClientDuration, asArray(), asNumber() (+34 more)

### Community 42 - "safeEnvGet"
Cohesion: 0.13
Nodes (13): node-ssh, DEFAULT_IMAGE_MODEL, GeneratedImage, ImagesResponse, OPENROUTER_IMAGES_URL, tracer, ChatCompletionResponse, MessageContent (+5 more)

### Community 43 - "helpers/auth.ts"
Cohesion: 0.07
Nodes (20): authzTestOverride, installTestAuthz(), TEST_USER, url(), seen, checkIfIsValid, cloudflareRoutes, createToken (+12 more)

### Community 44 - "TpLinkClient"
Cohesion: 0.25
Nodes (3): TpLinkClient, withSpan(), getStatus()

### Community 45 - "describe.ts"
Cohesion: 0.13
Nodes (17): CameraDescription, DAY_NIGHT_BY_HEX, DAY_NIGHT_LABELS, DayNight, describeCamera(), firstOf(), hexToIp(), Items (+9 more)

### Community 46 - "NowTab.tsx"
Cohesion: 0.09
Nodes (35): getMotivaTrilhosEdenClient(), LegCard(), LINE_COLORS, eta(), LineDiagram(), shortName(), STATUS_STYLE, PLACES (+27 more)

### Community 47 - "voice-assistant/index.tsx"
Cohesion: 0.06
Nodes (47): Drawer(), Props, IconButton(), typeClasses, typeIcons, ASSISTANT_PAGE_ID, AssistantState, useVoiceAssistant() (+39 more)

### Community 48 - "service/calendar.ts"
Cohesion: 0.11
Nodes (22): allDayNextDay(), calendarTools(), resolveDay(), resolveRange(), saoPauloDate(), toView(), uniqueBy(), BRAZILIAN_HOLIDAYS_CALENDAR_ID (+14 more)

### Community 49 - "HistoryTab.tsx"
Cohesion: 0.13
Nodes (19): dayLabel(), dayRange(), DaySummary, FrigateEvent, getJson(), HistoryTab(), hourOf(), unix() (+11 more)

### Community 50 - "openapi.ts"
Cohesion: 0.13
Nodes (19): author, email, name, url, description, displayName, license, name (+11 more)

### Community 51 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, bun-plugin-tailwind, bun-types, eslint, eslint-config-prettier, @eslint/css, @eslint/js, @eslint/json (+16 more)

### Community 52 - "service/index.ts"
Cohesion: 0.12
Nodes (27): Catalog, createRouteGrant(), GrantStatus, listResourceGrantRows(), listRouteGrantRows(), listUserGrants(), log, managerUserIds() (+19 more)

### Community 53 - "server/index.ts"
Cohesion: 0.12
Nodes (15): elysia, @elysia/static, builtAssets(), app, devOverrideWarning, server, voskAssetRoutes, authentikRoutes (+7 more)

### Community 54 - "cameras/service/devices.ts"
Cohesion: 0.11
Nodes (15): cameraDevices, camerasSchema, presetThumbnails, NetworkSettingsInput, blockedUntil, CONFIG_ITEMS, inFlight, LOGIN_BLOCK_MS (+7 more)

### Community 55 - "LiveVideo.test.tsx"
Cohesion: 0.15
Nodes (3): FakeBuffer, FakeSource, sources

### Community 56 - "2. Inventário de endpoints (extraído do `libapp.so`)"
Cohesion: 0.12
Nodes (15): 1. Hosts e papel, 2. Inventário de endpoints (extraído do `libapp.so`), 3. Parâmetros identificados, 4. Integrações de pagamento, 5. O que ainda falta para fechar 100%, Auth / assinatura, Campanha / ads (`campanha.cittamobi.com.br`), CittaMobi (br.com.cittabus) — Mapa da API (+7 more)

### Community 57 - "tuya/index.ts"
Cohesion: 0.15
Nodes (17): DEVICE_AS_SENSOR, SENSOR_AS_DEVICE, applyPresetBody, commandBody, deviceBody, deviceUpdateBody, historyQuery, includeHiddenQuery (+9 more)

### Community 58 - "nearby-bus/model.ts"
Cohesion: 0.06
Nodes (57): nearbyBusRoutes, Arrival, CATALOG_URL, DayType, DEFAULT_SPEED_KMH, LINE_CODE, MAX_ARRIVALS, NEARBY_BUS_LINES (+49 more)

### Community 59 - "provider.test.tsx"
Cohesion: 0.12
Nodes (20): sse(), replyEvents(), replyStreamBody(), ALLOWED, calls, chatEvents, config, detailReply (+12 more)

### Community 60 - "tplink/index.ts"
Cohesion: 0.14
Nodes (10): tplinkRoutes, deviceBody, deviceHistoryQuery, interfaceBody, routerStatusHistoryQuery, TpLinkChecksService, TpLinkDeviceService, getRouterClient() (+2 more)

### Community 61 - "server-metrics.test.ts"
Cohesion: 0.10
Nodes (21): serverMetricsRoutes, collectServerMetrics(), collectSpeedtest(), DiscoSchema, historyQuery, MemoriaSchema, RedeSchema, SistemaStatus (+13 more)

### Community 62 - "NearbyBusMap.tsx"
Cohesion: 0.20
Nodes (17): dot(), easeInOut(), EXTRA_LINE_COLOR, htmlMarker(), importMaps(), loadGoogleMaps(), MAP_STYLES, NearbyBusMap() (+9 more)

### Community 63 - "PlatformFormModal/index.tsx"
Cohesion: 0.21
Nodes (17): getStatusPlatformEdenClient(), Card(), Props, CardSkeleton(), HistoryModal(), isValidPlatform(), PlatformFields(), PlatformFormModal() (+9 more)

### Community 64 - "pulsar/index.ts"
Cohesion: 0.06
Nodes (38): crypto-js, ws, key(), IConfig, LoggerLevel, TuyaMessageSubscribeWebsocket, getTuyaEnvConfig(), IEnvConfig (+30 more)

### Community 65 - "syncSettings"
Cohesion: 0.17
Nodes (12): meter, syncTpLinkData(), CircuitBreakerState, CONFIG, errorStates, getCircuitBreakerState(), log, recordError() (+4 more)

### Community 66 - "network.ts"
Cohesion: 0.15
Nodes (17): discoverCameras(), DiscoveredInterface, CameraStatus, checkCameraInterfaces(), scanCameras(), summarySchema, SUPPORT_SENDERS, watchSupportTickets() (+9 more)

### Community 67 - "dvrip.ts"
Cohesion: 0.13
Nodes (21): DOWNLOAD_IDLE_MS, DVRIP_PORT, DvripCredentials, encodeFrame(), MSG_NAMES, Reply, RET_OK, RET_WRONG_PASSWORD (+13 more)

### Community 68 - "instrumentLogger.ts"
Cohesion: 0.11
Nodes (25): @opentelemetry/exporter-logs-otlp-proto, @opentelemetry/sdk-logs, getLogger(), LogAttrs, logError(), logInfo(), setupLoggerProvider(), log (+17 more)

### Community 69 - "CameraPage/index.test.tsx"
Cohesion: 0.10
Nodes (9): pick(), d(), devices, order(), calls, devices, online, NOT_LINKED (+1 more)

### Community 70 - "frigate/index.test.ts"
Cohesion: 0.19
Nodes (5): env, FakeWebSocket, get(), login, sent

### Community 71 - "routerTelemetry.ts"
Cohesion: 0.11
Nodes (26): @elysia/opentelemetry, @opentelemetry/api-logs, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/resources, @opentelemetry/sdk-metrics, @opentelemetry/semantic-conventions, elysiaOtel, appResource (+18 more)

### Community 72 - "birthday/index.tsx"
Cohesion: 0.05
Nodes (37): getBirthdayEdenClient(), EventFormModal(), EventFormValues, Props, birthdayDashboard, EventRow, MONTHS, WEEKDAYS (+29 more)

### Community 73 - "renderWithProviders"
Cohesion: 0.09
Nodes (16): renderWithProviders(), calls, frente, imported, info, ITEMS, recordings, render() (+8 more)

### Community 74 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, baseUrl, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, jsx, lib, module (+10 more)

### Community 75 - "service/images.ts"
Cohesion: 0.19
Nodes (10): buildInput(), IMAGE_EXTENSIONS, IMAGE_ROUTE, IMAGE_URL_TTL_SECONDS, MAX_IMAGE_BYTES, ORPHAN_GRACE_MS, S3_ATTRS, toDataUrl() (+2 more)

### Community 76 - "Topology/index.tsx"
Cohesion: 0.13
Nodes (20): buildTopology(), hexOnly(), join(), shortConnection(), Topology, TopologyDevice, TopologyEdge, TopologyKind (+12 more)

### Community 77 - "NetworkMap.tsx"
Cohesion: 0.10
Nodes (28): along(), Dir, dist(), DOT_R, ends(), Entry, Label, labelFor() (+20 more)

### Community 78 - "nearby-bus/index.test.tsx"
Cohesion: 0.14
Nodes (5): calls, GeoCb, mapReply, realGeo, reply

### Community 79 - "Backend"
Cohesion: 0.12
Nodes (16): AI / LLM observability — `server/instrumentation/openinference.ts`, Backend, Cron jobs — `server/cron.ts`, Database queries — `server/instrumentation/instrumentDb.ts`, Database — `server/db/sync.ts`, Frontend — `public/instrumentFrontend.ts`, HTTP requests — `server/instrumentation/instrumentHttpServer.ts`, Instrumentation (+8 more)

### Community 80 - "getConnectedDevices"
Cohesion: 0.21
Nodes (9): getConnectedDevices(), getConnectedEasyMeshDevices(), getConnectedWifiDevices(), getConnectedWiredDevices(), getVendorCached(), listKnownHosts(), mergeConnectedDevices(), preferKnown() (+1 more)

### Community 81 - "MessageMarkdown.tsx"
Cohesion: 0.33
Nodes (5): COMPONENTS, MessageMarkdown, REMARK_PLUGINS, react-markdown, remark-gfm

### Community 82 - "FakeAudioContext"
Cohesion: 0.17
Nodes (3): FakeAudioContext, FakeBufferSource, node()

### Community 83 - "tplink/index.test.ts"
Cohesion: 0.08
Nodes (23): createFakeDb(), fake, okClient, row, seenCreds, creds(), fake, restartNetwork (+15 more)

### Community 84 - "tplink/index.test.tsx"
Cohesion: 0.13
Nodes (8): calls, devices(), iface(), online, realRecharts, reset(), snaps, status

### Community 85 - "imageUpload.test.ts"
Cohesion: 0.18
Nodes (10): MAX_UPLOAD_DIMENSION, prepareImage(), UPLOAD_JPEG_QUALITY, uploadImage(), bitmapSize, calls, converted, drawn (+2 more)

### Community 86 - "status-platform/index.test.tsx"
Cohesion: 0.11
Nodes (14): malformed(), calls, Cfg, resourceOptions, routeOptions, users, calls, history() (+6 more)

### Community 87 - "cron.test.ts"
Cohesion: 0.22
Nodes (8): fns, mods, prevEnv, prevTuya, prune, real, realSettings, settingsState

### Community 88 - "Routes"
Cohesion: 0.14
Nodes (13): `GET /app/ccr/v1/home/alert?state={UF}`, `GET /app/ccr/v1/home/slots?state={UF}`, `GET /app/ccr/v1/lines/ccr-line/{lineId}`, `GET /app/ccr/v1/lines/concessions?state={UF}`, `GET /app/ccr/v1/lines/status/{UF}`, `GET /app/ccr/v1/location/state?lat={lat}&lng={lng}`, `GET /app/ccr/v1/stations?state={UF}`, `GET /int/ccr/next-train/concessionaire/{concessionaire}/track/{track}/departure/{station}` (+5 more)

### Community 89 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 90 - "withSpan"
Cohesion: 0.16
Nodes (11): headerAttributes(), instrumentGaxios(), patch(), recordBody(), serializeBody(), recordSpanError(), withSpan(), cjs (+3 more)

### Community 91 - "PresetPanel.test.tsx"
Cohesion: 0.15
Nodes (9): calls, linked, LIST, render(), restart, saved, send, thumb (+1 more)

### Community 92 - "jobs.test.ts"
Cohesion: 0.11
Nodes (18): googleapis, chain, installDb(), real, restoreDb(), state, label(), spies (+10 more)

### Community 93 - "microphone.ts"
Cohesion: 0.12
Nodes (21): CHUNK_SIZE, ChunkListener, closeDevice(), Device, listeners, liveContexts, Microphone, openDevice() (+13 more)

### Community 94 - "train-status/index.test.tsx"
Cohesion: 0.16
Nodes (11): fakeRecharts(), history, realRecharts, speedtest, calls, history(), historyFn(), iso() (+3 more)

### Community 95 - "tuya/service/devices.ts"
Cohesion: 0.09
Nodes (29): @tuya/tuya-connector-nodejs, DATA_CENTERS, getDeviceDetail(), getDevicesStatus(), getDeviceStatus(), sendDeviceCommands(), tuya, TuyaCloudDevice (+21 more)

### Community 96 - "cron.ts"
Cohesion: 0.12
Nodes (21): CronJobEntry, isEnabled(), jobDefinitions, jobRegistry, log, registerCrons(), tracedCronJob(), tracer (+13 more)

### Community 97 - "Ciclo de uma rodada"
Cohesion: 0.17
Nodes (11): 1. Ler a nova rodada, 2. Investigar o código, 3. Classificar cada pergunta, 4. Perguntar ao dono, 5. Escrever e postar a resposta, 6. Mudar o status para Refining, Ciclo de uma rodada, Ouvir novas rodadas (+3 more)

### Community 98 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, assistant:model, assistant:voices, build:web, db:studio, db:sync, dev, lint (+3 more)

### Community 99 - "train-status/index.tsx"
Cohesion: 0.17
Nodes (16): getTrainStatusEdenClient(), Card(), Props, STATUS_DOT, STATUS_LABEL, CardSkeleton(), HEALTHY_STATUSES, HistoryModal() (+8 more)

### Community 102 - "public-render.tsx"
Cohesion: 0.15
Nodes (9): ensureCloudflareBypass(), ConfirmDialog(), ConfirmProvider(), ToastContainer(), ToastProvider(), root, registerServiceWorker(), nav (+1 more)

### Community 103 - "Triggers"
Cohesion: 0.33
Nodes (6): 1. HTTP routes, 2. Cron jobs, 3. Tuya Pulsar (the one always-on connection), Reacting to a device/sensor change from other code, Triggers, What's gone, and why

### Community 104 - "SensorHistoryChart.tsx"
Cohesion: 0.25
Nodes (15): formatTime(), isConnected(), Point, RouterStatusChart(), bucketCount(), downsample(), evenTicks(), formatTime() (+7 more)

### Community 106 - "Flow"
Cohesion: 0.12
Nodes (16): Agent, Conversation history, Failures, Flow, Follow-ups and ending, Images, Kiosk notes, Personal instructions (+8 more)

### Community 107 - "ssh.test.ts"
Cohesion: 0.18
Nodes (5): FakeSSH, keys, realNodeSsh, saved, state

### Community 108 - "service/gmail.ts"
Cohesion: 0.32
Nodes (7): RFC-2047, buildRawMessage(), EmailContent, EmailLabel, EmailSummary, encodeHeader(), SendInput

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
Cohesion: 0.11
Nodes (17): MANAGER_ROUTE_KEY, listRoutes(), guardedRoutes(), alarmServer, envKeys, gaxios, log, once (+9 more)

### Community 115 - "db/auth.ts"
Cohesion: 0.29
Nodes (6): auth, authResourceAction, authResourceGrants, authResourceType, authRouteGrants, authUsers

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

### Community 120 - "train-status/client.ts"
Cohesion: 0.22
Nodes (6): trainStatusRoutes, checkTrainLinesStatus(), FailureSummary, newestFirst(), TrainStatusService, buildSegments()

### Community 121 - "state.ts"
Cohesion: 0.18
Nodes (14): DEVICE_FIELDS, DeviceChangeEvent, DeviceField, diffDeviceState(), SensorChangeEvent, tuyaEvents, DeviceState, statesEqual() (+6 more)

### Community 122 - "google/index.ts"
Cohesion: 0.29
Nodes (10): eventBody, eventQuery, gmailAccountQuery, gmailModifyBody, gmailQuery, gmailSendBody, isoTimestamp, messageParams (+2 more)

### Community 124 - "wakeWord.ts"
Cohesion: 0.22
Nodes (10): isWakePhrase(), loadModel(), MODEL_URL, startWakeWord(), WAKE_COOLDOWN_MS, WAKE_PHRASES, WakeWordEngine, WASM_URL (+2 more)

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

### Community 131 - "Integra"
Cohesion: 0.29
Nodes (7): Documentation, Features, Integra, License, Quick Start, Scripts, Tech Stack

### Community 132 - "cameras/index.ts"
Cohesion: 0.29
Nodes (10): cameraCall(), cameraBody, cameraSettingsBody, formatBody, networkSettingsBody, presetBody, RECORDING_FILE, recordingFileQuery (+2 more)

### Community 133 - "tuya-recharts.tsx"
Cohesion: 0.27
Nodes (6): Box(), calls(), chart(), mockRecharts(), real, restoreRecharts()

### Community 134 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Definition of done (run all, fix until green), graphify, Pull requests

### Community 135 - "service/conversation.ts"
Cohesion: 0.16
Nodes (15): assistant, assistantConversations, assistantMessages, StoredAction, AssistantAction, AssistantUsage, addUsage(), Conversation (+7 more)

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

### Community 142 - "LampControls.test.tsx"
Cohesion: 0.33
Nodes (4): last(), Over, ring(), setup()

### Community 143 - "agent.test.ts"
Cohesion: 0.18
Nodes (5): FakeOpenRouter, Message, requests, RunnableTool, spies

### Community 156 - "passwordCrypto.ts"
Cohesion: 0.44
Nodes (6): arrayBufferToHex(), decryptRouterPassword(), encryptRouterPassword(), getSecret(), hexToArrayBuffer(), uint8ArrayToHex()

### Community 158 - "metrics.ts"
Cohesion: 0.17
Nodes (11): instrumentDb(), parseStatement(), runTraced(), traceQuery(), cacheRequests, cronDuration, cronRuns, dbDuration (+3 more)

### Community 159 - "react"
Cohesion: 0.07
Nodes (40): Props, SegmentedControl(), BusLines(), DAY_OPTIONS, EXTRA_LINES_KEY, savedExtraLines(), getNearbyBusEdenClient(), EmtuTab() (+32 more)

### Community 160 - "DatePicker.tsx"
Cohesion: 0.33
Nodes (9): DatePicker(), iso(), MONTHS, pad(), parse(), Props, show(), WEEKDAYS (+1 more)

### Community 161 - "NowTab.test.tsx"
Cohesion: 0.38
Nodes (6): base(), calls, legs, line(), r, stop()

### Community 163 - "LineSearch.test.tsx"
Cohesion: 0.40
Nodes (3): catalog, field(), type()

### Community 168 - "BusLines.test.tsx"
Cohesion: 0.52
Nodes (6): calls, catalog, defaults(), lookup(), overview(), reply

### Community 173 - "useToast"
Cohesion: 0.07
Nodes (40): Option, Props, Select(), useToast(), getTplinkEdenClient(), Device, DeviceDrawerContent(), EditDeviceForm() (+32 more)

## Knowledge Gaps
- **1147 isolated node(s):** `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script`, `IMPORT_GROUPS`, `REACT_FIRST_IMPORT_GROUPS` (+1142 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1456 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `forms.tsx`, `MeContext.tsx`, `permissions/index.tsx`, `instrumentFrontend.ts`, `tuya-recharts.tsx`, `LampControls.tsx`, `@testing-library/react`, `dash-api.ts`, `nearby-bus/index.tsx`, `tuya/index.tsx`, `schema.ts`, `package.json`, `LampControls.test.tsx`, `VoiceAssistantContext/index.tsx`, `typedText.test.tsx`, `GlobalDrawerContext/index.tsx`, `StatusHistory/index.tsx`, `voice-assistant/index.test.tsx`, `DatePicker.tsx`, `NowTab.test.tsx`, `LineSearch.test.tsx`, `BusLines.test.tsx`, `useToast`, `NowTab.tsx`, `voice-assistant/index.tsx`, `HistoryTab.tsx`, `LiveVideo.test.tsx`, `nearby-bus/model.ts`, `provider.test.tsx`, `NearbyBusMap.tsx`, `PlatformFormModal/index.tsx`, `CameraPage/index.test.tsx`, `birthday/index.tsx`, `renderWithProviders`, `Topology/index.tsx`, `NetworkMap.tsx`, `nearby-bus/index.test.tsx`, `MessageMarkdown.tsx`, `tplink/index.test.tsx`, `status-platform/index.test.tsx`, `PresetPanel.test.tsx`, `train-status/index.test.tsx`, `train-status/index.tsx`, `public-render.tsx`, `SensorHistoryChart.tsx`, `useStickToBottom.test.tsx`?**
  _High betweenness centrality (0.235) - this node is a cross-community bridge._
- **Why does `drizzle-orm` connect `schema.ts` to `router.ts`, `network.ts`, `agent.ts`, `instrumentLogger.ts`, `tuya-tools.test.ts`, `service/conversation.ts`, `birthday/index.tsx`, `accounts.ts`, `package.json`, `cameras/service/settings.ts`, `service/index.ts`, `cameras/service/devices.ts`, `authz.ts`, `state.ts`, `tuya/service/devices.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Why does `zod` connect `guard.ts` to `cameras/index.ts`, `package.json`, `frigate/index.ts`, `GmailService`, `permissions/index.ts`, `agent.ts`, `assistant/model.ts`, `safeEnvGet`, `NowTab.tsx`, `service/calendar.ts`, `server/index.ts`, `tuya/index.ts`, `nearby-bus/model.ts`, `tplink/index.ts`, `server-metrics.test.ts`, `PlatformFormModal/index.tsx`, `network.ts`, `birthday/index.tsx`, `jobs.test.ts`, `cron.ts`, `train-status/client.ts`, `google/index.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `docker-meta.sh script`, `prepare-release.sh script`, `release.sh script` to the rest of the system?**
  _1147 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06502732240437159 - nodes in this community are weakly interconnected._
- **Should `train-status/model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09061224489795919 - nodes in this community are weakly interconnected._
- **Should `MeContext.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09475806451612903 - nodes in this community are weakly interconnected._