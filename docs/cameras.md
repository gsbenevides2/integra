# Cameras (Xiongmai / iCSee)

`server/modules/cameras` monitors the Xiongmai-based (iCSee/XMEye, "Sofia" firmware) IP cameras on the LAN.

## Discovery (no password)

`discoverCameras()` (`service/discovery.ts`) binds UDP **34569** and broadcasts the DVRIP search probe (msgId 1530, hex `ff00000000000000000000000000fa0500000000`) to `255.255.255.255:34569`, then collects replies for ~4 s. Each reply is a 20-byte DVRIP header followed by a JSON `NetWork.NetCommon` (`HostIP`/`GateWay`/`Submask` as little-endian hex, `MAC`, `HostName`, `SN`, `Version`, `BuildDate`). Every network interface of a camera answers on its own, several times, so replies are grouped by `HostName` and deduplicated by MAC.

`scanCameras()` (`service/network.ts`) matches each answering MAC against the TP-Link registry (`tp_link_center.interfaces`). Every other interface registered under the same TP-Link device that did **not** answer is reported as silent.

- `GET /api/cameras/discovery`: runs a scan and returns the result (API only; the cron uses the same scan).
- Cron `cameras.interfaces` (`3/5 * * * *`): runs a scan and sends a Gotify message once when a registered interface stops answering while the camera still answers through another one (e.g. the cable failed and it fell back to Wi-Fi), and once when it answers again. State lives in Redis (`cameras:silent-interfaces`). A camera that does not answer at all is left to the reserved-IP alert of the TP-Link module.

Register both interfaces of each camera (cable and Wi-Fi, with their MACs) under one TP-Link device so the fallback can be detected.

## Authenticated reads (DVRIP, TCP 34567)

Each Frigate camera page (Tuya dashboard → camera) has an **Aparelho** tab with everything below, in pt-BR. Cameras are stored in `cameras.devices` (schema pushed by the daemon on boot). Each row is tied to the camera's **TP-Link device** (`tplinkDeviceId`), not to an address: Integra tries the IPs of that device's registered interfaces in turn until one answers. A connection failure moves to the next IP; any reply from the camera (a wrong password included) stops there, so a bad password is sent only once. The password is encrypted at rest with the same helper and secret as the TP-Link router password (`ROUTER_PASSWORD_SECRET`) and never returned by the API.

- **Importar do Frigate** (`POST /api/cameras/import-frigate`): reads Frigate's `config.yaml` (`FRIGATE_CONFIG_PATH`, mounted read-only; Frigate's API returns the onvif password masked, so the file is the only source). For each camera with an `onvif` block, its `host` is matched to a TP-Link interface, and `user`/`password` become the DVRIP credentials. The password is stored only after one test login works, reusing the stored "already hashed" flag (new cameras start unhashed), so a wrong one never replaces a good one and counts as one failure. `frigateCamera` links the row to the Frigate camera either way, which is how the **Aparelho** tab finds it (`GET /api/cameras/devices/by-frigate/:name`). **Credenciais** in the tab edits them by hand.
- **"Senha já está em hash"** (`passwordHashed`): the stored password already is the 8-character Sofia hash and is sent as is. This is the case of the "frente" camera, whose Frigate config holds the hash. Otherwise Integra hashes it (`sofiaHash`: md5, then for i in 0..7 `tbl[(h[2i] + h[2i+1]) % 62]`, tbl = `0-9A-Za-z`).
- `GET /api/cameras/devices/:id/info` (opening the tab, **Ler de novo**) logs in (msgId 1000) and reads `SystemInfo` and `StorageInfo` (msgId 1020), the config items in `CONFIG_ITEMS` (network, cloud flags, `AVEnc.Encode`, `NetWork.AlarmServer`, `NetWork.Nat`, `NetWork.PMS`, `NetWork.DisableXmServerConn`, `NetWork.OnvifPwdCheckout`, `Camera.Param`, `AVEnc.VideoColor`, `Detect.MotionDetect`, `Record`, `Uart.PTZPreset`; msgId 1042) and the internal log `OPLogQuery` (msgId 1442, last 7 days, at most 128 entries). The tab turns them into sections (`public/.../CameraPage/device/describe.ts`); **Dados brutos** shows the JSON. Keys containing `pass`/`key`/`pwd`/`token`/`secret` (Wi-Fi key, NTP/alarm-server passwords) are replaced by `***`. An item the firmware does not support (Ret 607: the cloud items on both current cameras) comes back as `{ "error": "...: Ret 607" }`.
- Protocol (`service/dvrip.ts`): header `struct '<BB2xII2xHI'` = (0xFF, 0, session, seq, msgId, len), body JSON + `\n\0`. Each reply carries `msgId + 1`; frames the camera pushes on its own are skipped. Ret 100/515 = OK (603/604 on writes: saved, applies after a restart), 203 = wrong password.
- **Lockout guard:** the camera locks the user after a few wrong passwords. After a Ret 203 Integra refuses new logins to that camera for 15 min (in memory), unless its credentials (user, password or the hash flag) are edited. Only one session per camera runs at a time, so parallel requests cannot both send a wrong password. Nothing is retried automatically.

Reading never writes to a camera.

## Telemetry

Every DVRIP session is a `dvrip session` span (`server.address`, `server.port`), with a child per request named after the message and the config item (`dvrip LOGIN`, `dvrip CONFIG_GET NetWork.Upnp`, `dvrip PTZ OPPTZControl`, `dvrip PLAYBACK DownloadStart` with `dvrip.file` and `dvrip.bytes`...) carrying `dvrip.msg_id` and the camera's `dvrip.ret`; a bad Ret marks the span as an error. They sit under the service span of the action (`cameras.readInfo`, `cameras.preset.save`, `cameras.recordingDownload`...); a recording job is a `cameras.recording` span with `cameras.recordingConvert` for ffmpeg. Discovery is `cameras.discover`, and each alarm the cameras push is a `cameras.alarm` server span.

## Camera alarms (TCP 15002)

At boot Integra listens on TCP `CAMERA_ALARM_SERVER_PORT` (default 15002) for the cameras' alarm-center protocol (`NetWork.AlarmServer`, protocol `GENERAL`): the camera connects and pushes JSON alarm messages, DVRIP-framed (`service/alarms.ts`). Only `NetAbort` (a rede caiu), `NetIPConflict` (conflito de IP) and `LoginFailed` (falha de login) are forwarded to Gotify, and only from a connection whose source IP belongs to an interface in the TP-Link registry (named after that device). The protocol has no authentication, so the `Address` inside the message is not trusted and anything from an unknown IP is logged and dropped. A connection buffering more than 64 KiB is cut, and at most 16 connections are accepted at once. Everything else is logged and dropped. Motion detection already has `MessageEnable` on, and motion is Frigate's job.

**Ativar alarmes** (`POST /api/cameras/devices/:id/alarms`, behind a confirmation) **writes** to the camera:

1. `NetWork.AlarmServer` entry #1: `Enable`, `Alarm`, protocol `GENERAL`, `Server.Address` = `CAMERA_ALARM_SERVER_HOST` (little-endian hex), `Server.Port` = `CAMERA_ALARM_SERVER_PORT`. The other entries are kept as they are.
2. `Alarm.NetAbort`, `Alarm.NetIPConflict`, `Alarm.LoginFailed`: `Enable` and `EventHandler.MessageEnable` on. A config the firmware lacks is skipped and reported: `Alarm.LoginFailed` is Ret 607 on "frente".

Deploy: set `CAMERA_ALARM_SERVER_HOST=192.168.0.3`. With the host networking below the port is open on the host directly (on a bridge network it would need `ports: ["15002:15002"]`).

Not verified end to end yet: the message format comes from the protocol's DVRIP framing and the parser also accepts bare JSON; check the `Camera alarm` log records after enabling it on one camera.

## Network settings (writes)

**Ajustes de rede** (`POST /api/cameras/devices/:id/network-settings`, behind a confirmation that lists exactly what will be written) applies only the fields sent:

- `upnp`: `NetWork.Upnp.Enable` set to the value sent (off on both cameras on 2026-12-13).
- `cloud`: `NetWork.Nat.NatEnable` set to the value sent (`false` turns it off). On these firmwares that is the XMeye/iCSee cloud (`secu100.net`), so **the iCSee/XMEye app loses remote access**; LAN access (Frigate, Integra) is unaffected. `NetWork.XMHeartBeat`, `NetWork.TUTKIOTC`, `NetWork.CloudStorage` and `NetWork.PMS` (the push-notification channel to `push.umeye.cn`, on by default from the factory) follow the same value where supported (Ret 607 on both current cameras for the first three, so skipped). `NetWork.DisableXmServerConn` (`DisableAll`/`DisableDSS`/`DisableNAT`/`DisableRPS`), a second, more direct kill switch for the same XM cloud connection, is set to the opposite of `cloud`.
- `onvifPassword`: `NetWork.OnvifPwdCheckout.Enable` set to the value sent. Off, the camera's ONVIF service (port 8899, used by e.g. Frigate) accepts any credentials; confirmed via live read on 2026-12-23 that "frente" had it off while "tras" had it on.
- `ntpServer` (default `a.st1.ntp.br` in the form): `NetWork.NetNTP.Enable = true`, `Server.Name` and every entry of `NtpServerList` replaced (the list keeps its length). Time zone and update period are left alone.

Not wired into a toggle: `NetWork.NetIPFilter` (`Enable`/`Banned`/`Trusted`), the camera's own IP allow/deny list — live-confirmed supported and currently off on both cameras, but needs a dedicated IP-list UI and risks locking out the LAN if misconfigured, so it is left for a future, deliberate change rather than a blind addition here.

Only a camera reply (Ret 607 and the like) counts as "not supported"; a connection failure is an error, and its message lists what had already been written. Nothing reboots, updates firmware or resets the camera. Not exercised against a real camera yet (it writes); "Ler configuração" shows the result.

## Users and passwords (writes, not exercised against a real camera yet)

`service/users.ts` manages the camera's own DVRIP user accounts (separate from the Integra-stored DVRIP credentials used to log in, edited in **Credenciais**). Message IDs and payload shapes follow the [OpenIPC python-dvr](https://github.com/OpenIPC/python-dvr/blob/master/dvrip.py) reference implementation, the most complete public documentation of this part of the protocol; **none of this has been tried against a real camera**, so treat every call as unverified until logged in with the result once.

- `GET /devices/:id/users` / `GET /devices/:id/groups` (msgId 1472 / 1474): the camera's users and groups (name, group, permissions). Read-only; no password is ever sent back by the camera.
- `POST /devices/:id/users` (msgId 1482, `cameraUserBody`): creates a user in an existing group (default `"user"`), inheriting that group's `AuthorityList`. The password is sent as the Sofia hash; Integra never stores it.
- `PUT /devices/:id/users/:name` (msgId 1484): renames a user and/or changes its memo, group (picking up the new group's permissions) or sharable flag. Does not touch the password.
- `DELETE /devices/:id/users/:name` (msgId 1486): removes a user; refuses a `Reserved` account (e.g. `admin`) to avoid locking the camera's own login out.
- `POST /devices/:id/users/:name/password` (msgId 1488, `cameraPasswordBody`): changes one user's password, both the old and new one sent as the Sofia hash. Integra never stores either.

**Known caveat, not yet confirmed on this hardware:** a public report (the [`Icsee-android`](https://github.com/voidnullvalue/Icsee-android) reimplementation) says some Xiongmai firmwares answer `Ret 100` (OK) to a password change on the **admin** account without the password actually taking effect — a firmware-level default-account issue, not something a client-side fix can paper over. A successful reply from `/password` is therefore not a hard guarantee; log in with the new password before relying on it, especially for the account Integra itself uses to reach the camera (nothing here updates the stored `cameras.devices` row automatically).

**Usuários** in the **Aparelho** tab (`forms.tsx` `UsersForm`) lists users/groups, creates a user (name, password, group), changes a password (prompts for the old and new one) and removes a non-reserved user; it shows the same unverified-firmware warning as above. Editing an existing user's name/memo/group (`PUT .../users/:name`) has no UI yet, only the API.

## Reboot (write, not exercised against a real camera yet)

**Reiniciar** in the top action bar (`POST /devices/:id/reboot`, behind a confirmation) sends `OPMachine` `{"Action":"Reboot"}` (msgId 1450, shared with `OPTimeSetting` on this firmware family; the `Name` field tells them apart). These firmwares ack the command with Ret 100 but defer the actual reboot by ~10 s and **cancel it** if the control connection is torn down before then (again per OpenIPC's python-dvr) — so `DvripClient.reboot()` keeps the TCP connection open (up to 12 s) until the camera closes it on its own, instead of logging out right away as every other write does; `withDvrip`'s own logout-on-exit is skipped when the socket is already closed by then. Brief outage: SD recording and Frigate's view of the camera stop until it comes back.

## Image, motion, recording, presets and SD card (writes)

Reversible settings (image, motion, recording mode) are controls in the **Aparelho** tab that write on change: the control moves at once, goes back if the write fails (or the camera lacks the item), and the toast offers **Desfazer** (writes the previous value; not offered when the previous value was a mode set by the app). Format, alarms, network settings and deleting a preset still ask first. Only what changed is written (read-modify-write, other fields kept). Same rules as above: a camera reply counts as "not supported", any other failure says what was already written. **Not exercised against a real camera yet** (they write); the reads they build on were checked on "frente" on 2026-12-13.

- **Imagem e movimento / Gravação no cartão** (`POST /api/cameras/devices/:id/settings`, one field per change):
  - `dayNight`: `Camera.Param[0].DayNightColor` = 0 colorido, 1 automático, 2 preto e branco. Other values (3 on "frente") are modes set by the iCSee app; the tab shows them as "Modo N" and keeps them unless another mode is chosen.
  - `flip` / `mirror`: `PictureFlip` / `PictureMirror` (`0x1` on).
  - `brightness`, `contrast`, `saturation` (0-100): `AVEnc.VideoColor[0][0].VideoColorParam` (the time section in use).
  - `motionDetection`, `motionLevel` (1-6): `Detect.MotionDetect[0].Enable` / `Level`. Frigate does its own detection; this is the camera's (used by its app and SD recording).
  - `recordMode`: `Record[0]`. `always`/`motion` = `ConfigRecord`, every day one section `00:00-24:00`, mask `0x7` (regular+motion+alarm) or `0x6` (motion+alarm); `off` = `ClosedRecord`. Any other schedule shows as "Agenda personalizada".
- **Posições** (in the **Ao vivo** tab, next to the joystick; a camera without a linked device falls back to Frigate's preset buttons): `GET /devices/:id/presets` reads `Uart.PTZPreset` from the camera, so the list has the real names right away, independent of Frigate. Clicking one sends `OPPTZControl` (msgId 1400) `GotoPreset` (`POST /devices/:id/presets/:presetId/goto`). **Salvar aqui** (`POST /devices/:id/presets`) sends `SetPreset` with the first free id at the current position, names it, and stores Frigate's current frame (180 px high) in `cameras.preset_thumbnails` as its thumbnail; the toast's **Desfazer** deletes it. Renaming (`PUT .../:presetId`) is done in place in the list and only rewrites the names; deleting (`DELETE .../:presetId`, asks first) sends `ClearPreset`, drops the entry if the camera kept it, and drops the thumbnail. Presets saved before thumbnails existed get one ~5 s after the first visit (`POST .../:presetId/thumbnail`); thumbnails are served from `GET .../:presetId/thumbnail.jpg?t=<takenAt>`. Frigate reads the presets over ONVIF at startup: after a change the panel offers **Atualizar no Frigate** (`POST /api/frigate/restart`, asks first: every camera stops recording and detecting for ~30 s).
- **Ver gravações** (`GET /devices/:id/recordings?date=YYYY-MM-DD`): `OPFileQuery` (msgId 1440), paged from the last end time, at most 400 files (5-min files on these cameras), shown grouped by hour (most recent first). Watching (▶) or saving (⬇) one is a background job, because the camera sends only ~1 MB/s (a 5-minute file, ~34 MB, takes ~40 s) and an HTTP request that long would hit Bun's 10 s idle timeout:
  - `POST /devices/:id/recordings/prepare` (`{ file, size }`, size in KiB from the list) queues the download; one at a time per camera, since the camera holds one DVRIP session for it. Asking again reuses a queued, running or ready job; a failed one starts over.
  - The server sends `OPPlayBack` `Claim` (msgId 1424), then `DownloadStart` (1420), which gets no JSON reply: the file arrives as binary frames (1426) ended by an empty one, with a 30 s idle limit. Those are Xiongmai media frames (`00 00 01 FC/FE` key frame with a 16-byte header carrying codec and fps, `FD` other frames, `FA` audio, `F9` info), split into raw H.265 (or H.264) and G.711 A-law and remuxed by `ffmpeg` (installed in the image) into an MP4: video copied (`hvc1`, plays in Safari and Chrome on macOS), audio to AAC.
  - The page polls `GET /devices/:id/recordings/job?file=` (queued, downloading with bytes received of total, converting, ready, error) and shows it in the row; once ready it plays or saves `GET /devices/:id/recordings/file.mp4?file=[&download=true]`, served with Range support (seeking, Safari). While one plays, the next one is fetched and plays when this one ends.
  - The last 6 converted files are kept in the container's temp folder (least recently used dropped).
  - Checked on "frente" on 2026-12-13: an 18 s file converted in 4 s (12 fps 1920×1080, audio in sync); a 5-minute file took ~40 s to download.
- **Formatar cartão** (`POST /devices/:id/storage/format`, body `{ "confirm": "FORMATAR" }`, the user types FORMATAR): `OPStorageManager` (msgId 1460) `Clear` for every partition in `StorageInfo`. Irreversible.

## Network requirement for discovery: the container must be on the cameras' LAN

(Authenticated reads are plain TCP and work from the bridge network too.)

The cameras send their replies **as broadcasts to port 34569**, not back to the sender, and binding any other port receives nothing. Verified on the server on 2026-12-13 with a throwaway container from the same image:

| Container network | Replies received |
| --- | --- |
| `nova` (Docker bridge, current deployment) | 0 |
| `network_mode: host` | 22 |

So with the current deployment the scan returns an empty list and the cron never alerts (it does not fail either). The chosen deployment is **host networking**:

```yaml
services:
  integra:
    network_mode: host # replaces `networks:` and `ports:`
    environment:
      HOST: 10.0.12.1 # gateway of the `nova` bridge: only Traefik (and the host) reach port 3000
      CAMERA_ALARM_SERVER_HOST: 192.168.0.3
      FRIGATE_CONFIG_PATH: /frigate/config.yml
    volumes:
      - /home/gsbenevides2/Docker/Projetos/frigate/config/config.yaml:/frigate/config.yml:ro # Importar do Frigate
```

- `HOST` keeps the HTTP port off the LAN. Without it Integra listens on every interface, and anyone on the LAN could reach `192.168.0.3:3000` directly, past Authentik, and send the `x-authentik-*` headers themselves. Tested: Traefik in `nova` reaches `10.0.12.1:3000`; the LAN gets connection refused.
- Traefik: `dynamic/integra.yaml` points to `http://10.0.12.1:3000` instead of `http://integra.local:3000`.
- The camera alarm listener (TCP 15002) and the discovery socket (UDP 34569) still listen on every interface, as they must; the alarm listener accepts only IPs registered in the TP-Link module.
- `DATABASE_URL`/`REDIS_URL` and `extra_hosts` already use the host IP, so they keep working.

The alternative, a second macvlan network on the LAN interface, gives the container its own LAN IP, but the host cannot reach a macvlan IP without an extra shim interface (database, Redis and every `extra_hosts` entry point at the host). Not used.

Changing the deployment is a manual step on the server; nothing in this repository applies it.

## Replacing Frigate (recordings + motion, phase 1 of several)

Frigate currently does two things for the cameras: records continuously to disk and detects motion/objects. We are replacing it with a native module, built in phases (see the full plan in the PR that introduced this section).

**Phase 1, superseded 2026-12-26** — no longer reads the SD card at all: the first version of this phase mirrored the camera's own SD recordings on a schedule (`mirrorAllRecordings`, DVRIP `download`). Now it's a true continuous recorder, same idea as Frigate's own `record` role:

- `server/modules/cameras/service/recorder.ts` (`ensureRecorders`, cron `cameras.record.supervise` every minute) keeps one long-lived `ffmpeg -c copy -f segment` per camera running, reading `go2rtc`'s own loopback RTSP relay (`live.ts`'s `RTSP_PORT`, not the camera directly — go2rtc already holds that connection for live view) and writing `%Y%m%d_%H%M%S.mp4` segments straight into `<CAMERA_STORAGE_DIR>/<deviceId>/`. Dead/missing recorders are respawned on the next tick; a camera that's gone has its recorder killed.
- `catalogAllSegments` (`server/modules/cameras/service/catalog.ts`), cron `cameras.catalog` every minute: for each camera, catalogs every finished segment not yet in `cameras.recordings` (the newest file is skipped — ffmpeg is still writing it), parsing `begin`/`end` from the file name. So the history runs up to about 2 minutes behind live: segments are 60 s (`CAMERA_SEGMENT_SECONDS`).
- **Motion gate**: `detectMotion` runs one `ffprobe` scene-change pass per segment (`select='gt(scene,T)'`, `CAMERA_MOTION_SCENE_THRESHOLD`) — `hasMotion` is a real signal now, not the firmware's file-name tag.
- **Object detection** (`server/modules/cameras/service/detect.ts`), only on segments `hasMotion` flags: samples a frame every 2s via ffmpeg (decoding keyframes only, so a camera with a longer keyframe interval is sampled at that interval), runs YOLOv8n through OpenVINO (`openvino-node`, device `"AUTO"` — uses the iGPU when the container has `/dev/dri` and the Intel GPU runtime, falls back to CPU on its own otherwise), stores the COCO labels found in `cameras.recordings.labels`.
- **Circular retention** (unchanged): `enforceRetention()` checks `statfs` on `CAMERA_STORAGE_DIR` (env, defaults to a temp dir — point it at a real volume, e.g. `/mnt/disco5`, in production) after every catalog run; above `CAMERA_STORAGE_MAX_PERCENT` (default 90), it deletes the oldest recordings (by `begin`) until it drops back under the threshold.
- **GPU note**: the image is `oven/bun:1-slim` (glibc), not `-alpine` — OpenVINO's own native addon, and Intel's GPU compute runtime, only ship glibc builds. The **Dockerfile doesn't install that runtime yet**: `intel-opencl-icd` is an Ubuntu/Intel-repo package name, not in Debian's own repos — installing it means either adding Intel's apt repo for the host's exact Debian release or installing their `.deb` releases by hand, which needs picking against the real host, not guessed here. Until that's done (and the container run with `--device /dev/dri`), detection runs on CPU — same `"AUTO"` call, no code change needed either way.

**Phase 3, partial — continuous PTZ is now DVRIP-native**: `continuousPtz` (`settings.ts`) sends `OPPTZControl` directly (`DirectionUp/Down/Left/Right`, `ZoomTile`/`ZoomWide`, `Pattern: "SetBegin"`, with `Preset: 65535` to start and `-1` to stop) — no more Frigate/ONVIF for this. `POST /api/cameras/devices/:id/ptz`, same `MOVE_*`/`ZOOM_*`/`STOP` vocabulary the UI already used. `LiveTab.tsx` now resolves the camera's `deviceId` (same `by-frigate` lookup `PresetPanel` already did) and calls the new route when linked, falling back to Frigate's for a camera that isn't. **A brand-new route has no grant yet** — the owner needs to grant `POST /api/cameras/devices/:id/ptz` to themselves on the Permissões page before the D-pad works, same as any newly added route.

**Phase 3, live view**: `server/modules/cameras/service/live.ts` runs its own `go2rtc` sidecar (binary baked into the image, Dockerfile) — not Frigate's. `ensureGo2rtc()` lazily writes a config (one stream per registered camera, RTSP URL built from `rtspSources()`, same path format Frigate's own config uses for this firmware) and spawns it bound to `127.0.0.1` only. Its RTSP server socket is on too, but loopback-only (`GO2RTC_RTSP_PORT`, default `18554` — not Frigate's own `:8554`): `recorder.ts`'s continuous recording reads from it instead of opening a second connection straight to the camera. `GET /api/cameras/devices/:id/stream` bridges its MSE websocket to fMP4, the exact protocol `frigateLiveStream` already spoke to Frigate's go2rtc — so `LiveVideo.tsx` needed no changes, just a different URL when the camera is linked to a device. Verified against both real cameras (read-only: pulled a live frame and a live MSE segment through a throwaway `go2rtc` container on the server) before wiring the frontend.

**Phase 4, started — snapshot**: `GET /api/cameras/devices/:id/snapshot.jpg` reuses go2rtc's own `/api/frame.jpeg` for a live still (no Frigate, no extra DVRIP round trip). `CameraCard` (dashboard thumbnails) and `LiveTab`'s poster now use it, and `CameraCard` does the same `by-frigate` deviceId lookup `LiveTab`/`PresetPanel` already did.

Still not done: object tagging beyond the firmware's own `hasMotion` flag (skipped for now, per a deliberate call to keep Phase 2's events at 5-minute-segment granularity rather than per-timestamp), migrating Events/History/Timeline off Frigate (`EventsTab`/`HistoryTab`/`Timeline.tsx` — review segments, hourly motion buckets, clip chunking — a materially bigger rewrite than the rest of Phase 4, not started), then retiring Frigate.
