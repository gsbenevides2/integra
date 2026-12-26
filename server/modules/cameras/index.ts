import { authz } from "@server/shared/authz";

import Elysia, { status } from "elysia";
import { z } from "zod";

import {
  cameraBody,
  cameraPasswordBody,
  cameraSettingsBody,
  cameraUserBody,
  cameraUserUpdateBody,
  catalogFileQuery,
  eventsQuery,
  formatBody,
  motionQuery,
  networkSettingsBody,
  presetBody,
  ptzBody,
  recordingAfterQuery,
  recordingAtQuery,
  recordingFileQuery,
  recordingPrepareBody,
  recordingsQuery,
  recordingsSummaryQuery,
} from "./model";
import { CameraDeviceService } from "./service/devices";
import {
  listEvents,
  motionBuckets,
  nextRecording,
  recordingAt,
  recordingPath as catalogRecordingPath,
  recordingsSummary,
  recordingThumbnail,
} from "./service/events";
import { cameraLiveStream, cameraSnapshot } from "./service/live";
import { scanCameras } from "./service/network";
import { prepareRecording, recordingJob, recordingPath, serveFile } from "./service/recordings";
import {
  applyCameraSettings,
  captureThumbnail,
  changePreset,
  continuousPtz,
  formatStorage,
  gotoPreset,
  listPresets,
  listRecordings,
  presetThumbnail,
  rebootCamera,
} from "./service/settings";
import { addUser, changePassword, deleteUser, listGroups, listUsers, modifyUser } from "./service/users";

/** A camera call: a failure is 503 with its message, an unknown camera 404. */
async function cameraCall<T>(call: Promise<T | null>) {
  const result = await call.catch((error: Error) => error);
  if (result instanceof Error) return status(503, { error: result.message });
  return result ?? status(404, { error: "Câmera não encontrada" });
}

export const camerasRoutes = new Elysia({
  prefix: "/api/cameras",
  detail: { tags: ["Cameras"] },
})
  .use(authz)
  .get("/discovery", () => scanCameras(), {
    detail: {
      summary: "Discover cameras",
      description:
        "Broadcasts the Xiongmai/iCSee search probe (UDP 34569, no password) for ~4 s and returns each camera with the interfaces that answered, matched against the TP-Link registry, plus the registered interfaces that stayed silent.",
    },
  })
  .post(
    "/import-frigate",
    async () => {
      const result = await CameraDeviceService.importFromFrigate().catch(
        (error: Error) => error,
      );
      return result instanceof Error
        ? status(503, { error: result.message })
        : result;
    },
    {
      detail: {
        summary: "Import cameras from Frigate",
        description:
          "Reads Frigate's config.yaml (FRIGATE_CONFIG_PATH, read-only), matches each camera's onvif host to a TP-Link interface and registers or updates its DVRIP credentials. The password is stored only after a test login works; the Frigate link is saved either way.",
      },
    },
  )
  .get(
    "/devices/by-frigate/:name",
    async ({ params }) =>
      (await CameraDeviceService.byFrigate(params.name)) ??
      status(404, { error: "Câmera não ligada ao Frigate" }),
    {
      detail: {
        summary: "Camera of a Frigate camera",
        description:
          "The registered camera linked to a Frigate camera (password never returned).",
      },
    },
  )
  .get("/devices", () => CameraDeviceService.list(), {
    detail: {
      summary: "List cameras",
      description:
        "Lists the cameras registered for DVRIP access (passwords are never returned).",
    },
  })
  .post("/devices", ({ body }) => CameraDeviceService.create(body), {
    body: cameraBody,
    detail: {
      summary: "Register camera",
      description:
        "Registers a camera's DVRIP credentials; the password is stored encrypted.",
    },
  })
  .put(
    "/devices/:id",
    ({ params, body }) => CameraDeviceService.update(params.id, body),
    {
      body: cameraBody.partial(),
      detail: {
        summary: "Update camera",
        description:
          "Updates a camera's DVRIP credentials. Changing them lifts a wrong-password block.",
      },
    },
  )
  .delete(
    "/devices/:id",
    ({ params }) => CameraDeviceService.delete(params.id),
    {
      detail: {
        summary: "Delete camera",
        description: "Removes a registered camera.",
      },
    },
  )
  .post(
    "/devices/:id/alarms",
    ({ params }) => cameraCall(CameraDeviceService.enableAlarms(params.id)),
    {
      detail: {
        summary: "Enable camera alarms",
        description:
          "WRITES to the camera: points NetWork.AlarmServer at Integra (CAMERA_ALARM_SERVER_HOST, TCP CAMERA_ALARM_SERVER_PORT) and enables Alarm.NetAbort, Alarm.NetIPConflict and Alarm.LoginFailed (when supported). Those events are then forwarded to Gotify.",
      },
    },
  )
  .post(
    "/devices/:id/network-settings",
    ({ params, body }) =>
      cameraCall(CameraDeviceService.applyNetworkSettings(params.id, body)),
    {
      body: networkSettingsBody,
      detail: {
        summary: "Apply camera network settings",
        description:
          "WRITES to the camera, only the fields sent: UPnP on/off, cloud/P2P on/off (NetWork.Nat and, where supported, XMHeartBeat/TUTKIOTC/CloudStorage/PMS/DisableXmServerConn), ONVIF password requirement on/off (NetWork.OnvifPwdCheckout) and/or every NTP server replaced. No reboot, firmware or reset.",
      },
    },
  )
  .post(
    "/devices/:id/settings",
    ({ params, body }) => cameraCall(applyCameraSettings(params.id, body)),
    {
      body: cameraSettingsBody,
      detail: {
        summary: "Apply camera image, motion and recording settings",
        description:
          "WRITES to the camera, only the fields sent: day/night mode, flip, mirror, brightness/contrast/saturation (Camera.Param, AVEnc.VideoColor), motion detection and level (Detect.MotionDetect), SD recording mode (Record).",
      },
    },
  )
  .get(
    "/devices/:id/presets",
    ({ params }) => cameraCall(listPresets(params.id)),
    {
      detail: {
        summary: "List PTZ presets",
        description:
          "The presets saved on the camera (Uart.PTZPreset), with when each thumbnail was taken (null: none yet).",
      },
    },
  )
  .post(
    "/devices/:id/presets/:presetId/goto",
    ({ params }) => cameraCall(gotoPreset(params.id, Number(params.presetId))),
    {
      detail: {
        summary: "Go to PTZ preset",
        description: "Moves the camera to a preset (OPPTZControl GotoPreset).",
      },
    },
  )
  .get(
    "/devices/:id/stream",
    async ({ params, request }) => {
      const source = await CameraDeviceService.rtspSources(params.id);
      if (!source) return status(404, { error: "Câmera não encontrada" });
      const live = await cameraLiveStream(source.name, request.signal).catch(() => {
        throw status(502, { error: "Stream falhou" });
      });
      return new Response(live.body, { headers: { "content-type": live.mime, "cache-control": "no-store" } });
    },
    {
      detail: {
        summary: "Camera Live Stream",
        description: "Fragmented MP4 straight from our own go2rtc sidecar (MSE over websocket), no Frigate/ONVIF.",
      },
    },
  )
  .get(
    "/devices/:id/snapshot.jpg",
    async ({ params }) => {
      const source = await CameraDeviceService.rtspSources(params.id);
      if (!source) return status(404, { error: "Câmera não encontrada" });
      const jpeg = await cameraSnapshot(source.name).catch(() => null);
      if (!jpeg) return status(502, { error: "Câmera indisponível" });
      return new Response(new Uint8Array(jpeg), { headers: { "content-type": "image/jpeg", "cache-control": "no-store" } });
    },
    {
      detail: {
        summary: "Camera Snapshot",
        description: "A single current JPEG frame, straight from our own go2rtc sidecar (no Frigate).",
      },
    },
  )
  .post(
    "/devices/:id/ptz",
    ({ params, body }) => cameraCall(continuousPtz(params.id, body.command)),
    {
      body: ptzBody,
      detail: {
        summary: "Continuous PTZ",
        description: "WRITES to the camera: moves, zooms or stops it (OPPTZControl Direction*/ZoomTile/ZoomWide, DVRIP-native, no Frigate/ONVIF).",
      },
    },
  )
  .post(
    "/devices/:id/presets/:presetId/thumbnail",
    ({ params }) =>
      cameraCall(captureThumbnail(params.id, Number(params.presetId))),
    {
      detail: {
        summary: "Capture preset thumbnail",
        description:
          "Stores Frigate's current frame as the preset's thumbnail; call it once the camera is at the preset.",
      },
    },
  )
  .get(
    "/devices/:id/presets/:presetId/thumbnail.jpg",
    async ({ params }) => {
      const jpeg = await presetThumbnail(params.id, Number(params.presetId));
      if (!jpeg) return status(404, { error: "Sem miniatura" });
      return new Response(new Uint8Array(jpeg), {
        headers: { "content-type": "image/jpeg", "cache-control": "private, max-age=31536000, immutable" },
      });
    },
    {
      detail: {
        summary: "Preset thumbnail",
        description: "The preset's stored thumbnail (JPEG); the URL carries ?t=<takenAt> so a new one is fetched again.",
      },
    },
  )
  .post(
    "/devices/:id/presets",
    ({ params, body }) =>
      cameraCall(changePreset(params.id, { action: "save", name: body.name })),
    {
      body: presetBody,
      detail: {
        summary: "Save PTZ preset",
        description:
          "WRITES to the camera: saves the current position as a new preset with this name.",
      },
    },
  )
  .put(
    "/devices/:id/presets/:presetId",
    ({ params, body }) =>
      cameraCall(
        changePreset(params.id, {
          action: "rename",
          presetId: Number(params.presetId),
          name: body.name,
        }),
      ),
    {
      body: presetBody,
      detail: {
        summary: "Rename PTZ preset",
        description: "WRITES to the camera: renames a preset.",
      },
    },
  )
  .delete(
    "/devices/:id/presets/:presetId",
    ({ params }) =>
      cameraCall(
        changePreset(params.id, {
          action: "delete",
          presetId: Number(params.presetId),
        }),
      ),
    {
      detail: {
        summary: "Delete PTZ preset",
        description: "WRITES to the camera: deletes a preset.",
      },
    },
  )
  .get(
    "/devices/:id/recordings",
    ({ params, query }) => cameraCall(listRecordings(params.id, query.date)),
    {
      query: recordingsQuery,
      detail: {
        summary: "List SD recordings",
        description:
          "Recordings on the camera's SD card for one day (begin, end, size in KiB).",
      },
    },
  )
  .get(
    "/devices/:id/recordings/summary",
    ({ params, query }) => recordingsSummary(params.id, query.timezone),
    {
      query: recordingsSummaryQuery,
      detail: {
        summary: "Catalog Recordings Summary",
        description: "Every local day (and hour) with a mirrored recording, newest day first. Replaces Frigate's recordings/summary.",
      },
    },
  )
  .get(
    "/devices/:id/motion",
    ({ params, query }) => motionBuckets(params.id, query.after, query.before),
    {
      query: motionQuery,
      detail: {
        summary: "Catalog Motion Activity",
        description: "hasMotion recordings overlapping the range, at their real length (no fixed bucket size). Replaces Frigate's motion activity.",
      },
    },
  )
  .get(
    "/devices/:id/events",
    ({ params, query }) => listEvents(params.id, query),
    {
      query: eventsQuery,
      detail: {
        summary: "Catalog Events",
        description: "hasMotion recordings, newest first — our events, since there is no object detection. Replaces Frigate's events.",
      },
    },
  )
  .get(
    "/devices/:id/recordings/at",
    async ({ params, query }) => (await recordingAt(params.id, query.time)) ?? status(404, { error: "Sem gravação nesse instante" }),
    {
      query: recordingAtQuery,
      detail: {
        summary: "Recording At",
        description: "The mirrored recording (any kind) covering an instant, for the history player.",
      },
    },
  )
  .get(
    "/devices/:id/recordings/next",
    async ({ params, query }) => (await nextRecording(params.id, query.after)) ?? status(404, { error: "Sem próxima gravação" }),
    {
      query: recordingAfterQuery,
      detail: {
        summary: "Next Recording",
        description: "The next mirrored recording (any kind) after an instant, chaining playback across gaps.",
      },
    },
  )
  .get(
    "/devices/:id/recordings/clip.mp4",
    async ({ params, query, request }) => {
      const path = await catalogRecordingPath(params.id, query.file);
      if (!path) return status(404, { error: "Gravação não encontrada" });
      return serveFile(path, request.headers.get("range"), { "content-type": "video/mp4" });
    },
    {
      query: catalogFileQuery,
      detail: {
        summary: "Catalog Recording MP4",
        description: "A mirrored recording as MP4, with Range support. Replaces Frigate's events clip.mp4.",
      },
    },
  )
  .get(
    "/devices/:id/recordings/thumbnail.jpg",
    async ({ params, query }) => {
      const path = await catalogRecordingPath(params.id, query.file);
      if (!path) return status(404, { error: "Gravação não encontrada" });
      const jpeg = await recordingThumbnail(path).catch(() => null);
      if (!jpeg) return status(502, { error: "Falha ao gerar miniatura" });
      return new Response(new Uint8Array(jpeg), { headers: { "content-type": "image/jpeg" } });
    },
    {
      query: catalogFileQuery,
      detail: {
        summary: "Catalog Recording Thumbnail",
        description: "A single frame of a mirrored recording, for the events grid. Replaces Frigate's events thumbnail.jpg.",
      },
    },
  )
  .post(
    "/devices/:id/recordings/prepare",
    ({ params, body }) => prepareRecording(params.id, body.file, body.size * 1024),
    {
      body: recordingPrepareBody,
      detail: {
        summary: "Prepare SD recording",
        description:
          "Starts pulling one recording from the SD card in the background (OPPlayBack over DVRIP, one at a time per camera) and converting it to MP4 (H.265 copied, audio to AAC). Poll /recordings/job, then fetch /recordings/file.mp4. A camera sends ~1 MB/s: a 5-minute file takes ~40 s.",
      },
    },
  )
  .get(
    "/devices/:id/recordings/job",
    ({ params, query }) => recordingJob(params.id, query.file) ?? status(404, { error: "Gravação não preparada" }),
    {
      query: recordingFileQuery,
      detail: {
        summary: "SD recording job",
        description: "Where a prepared recording stands: queued, downloading (bytes received of total), converting, ready or error.",
      },
    },
  )
  .get(
    "/devices/:id/recordings/file.mp4",
    ({ params, query, request }) => {
      const path = recordingPath(params.id, query.file);
      if (!path) return status(404, { error: "Gravação não preparada" });
      const name = `${query.file.split("/")[2]}_${query.file.split("/").at(-1)!.replace(/\[.*$/, "")}.mp4`;
      return serveFile(path, request.headers.get("range"), {
        "content-type": "video/mp4",
        "content-disposition": `${query.download ? "attachment" : "inline"}; filename="${name}"`,
      });
    },
    {
      query: recordingFileQuery.extend({ download: z.stringbool().optional().meta({ title: "Save instead of play" }) }),
      detail: {
        summary: "SD recording MP4",
        description: "A prepared recording as MP4, with Range support (seeking, Safari). download=true makes the browser save it.",
      },
    },
  )
  .post(
    "/devices/:id/reboot",
    ({ params }) => cameraCall(rebootCamera(params.id)),
    {
      detail: {
        summary: "Reboot camera",
        description:
          "WRITES to the camera: reboots it (OPMachine Reboot). Brief outage (SD recording and Frigate's view of the camera stop until it comes back). Not exercised against a real camera yet.",
      },
    },
  )
  .post(
    "/devices/:id/storage/format",
    ({ params }) => cameraCall(formatStorage(params.id)),
    {
      body: formatBody,
      detail: {
        summary: "Format SD card",
        description:
          'WRITES to the camera: erases the SD card. Irreversible; the body must carry confirm: "FORMATAR".',
      },
    },
  )
  .get(
    "/devices/:id/users",
    ({ params }) => cameraCall(listUsers(params.id)),
    {
      detail: {
        summary: "List camera users",
        description: "The camera's own DVRIP users (name, group, permissions). No password is ever returned. Not exercised against a real camera yet.",
      },
    },
  )
  .get(
    "/devices/:id/groups",
    ({ params }) => cameraCall(listGroups(params.id)),
    {
      detail: {
        summary: "List camera user groups",
        description: "The camera's own DVRIP user groups (name, memo, permissions). Not exercised against a real camera yet.",
      },
    },
  )
  .post(
    "/devices/:id/users",
    ({ params, body }) => cameraCall(addUser(params.id, body)),
    {
      body: cameraUserBody,
      detail: {
        summary: "Create camera user",
        description:
          'WRITES to the camera: creates a DVRIP user in the group given (default "user", must already exist on the camera). Not exercised against a real camera yet.',
      },
    },
  )
  .put(
    "/devices/:id/users/:name",
    ({ params, body }) => cameraCall(modifyUser(params.id, params.name, body)),
    {
      body: cameraUserUpdateBody,
      detail: {
        summary: "Update camera user",
        description: "WRITES to the camera: renames a user and/or changes its memo, group or sharable flag. Password is not touched here. Not exercised against a real camera yet.",
      },
    },
  )
  .delete(
    "/devices/:id/users/:name",
    ({ params }) => cameraCall(deleteUser(params.id, params.name)),
    {
      detail: {
        summary: "Delete camera user",
        description: "WRITES to the camera: removes a DVRIP user. Not exercised against a real camera yet.",
      },
    },
  )
  .post(
    "/devices/:id/users/:name/password",
    ({ params, body }) => cameraCall(changePassword(params.id, params.name, body)),
    {
      body: cameraPasswordBody,
      detail: {
        summary: "Change camera user password",
        description:
          "WRITES to the camera: changes one user's password. Integra never stores either password from this call. Not exercised against a real camera yet; on some Xiongmai firmwares the admin account has been reported to answer OK without the password actually changing, so confirm by logging in with the new one.",
      },
    },
  )
  .get(
    "/devices/:id/info",
    ({ params }) => cameraCall(CameraDeviceService.readInfo(params.id)),
    {
      detail: {
        summary: "Read camera configuration",
        description:
          "Logs in over DVRIP (TCP 34567) and reads SystemInfo, network config (DHCP, NetCommon, Wi-Fi, UPnP, NTP), cloud/P2P flags, AVEnc.Encode, image (Camera.Param, AVEnc.VideoColor), motion detection, SD recording (Record, StorageInfo), PTZ presets and the internal log (OPLogQuery). Read-only; secrets are redacted.",
      },
    },
  );
