import { db } from "@server/db";
import { cameraDevices, presetThumbnails } from "@server/db/schema";
import { cameraSnapshot } from "@server/modules/frigate/service/frigate";

import { and, eq } from "drizzle-orm";

import type { CameraSettingsInput } from "../model";
import { CameraDeviceService, configPatcher } from "./devices";
import { type DvripClient, DvripError, MSG, RET_NO_FILE } from "./dvrip";

/** Camera.Param DayNightColor; other values (3+) are firmware-specific modes set by the iCSee app. */
export const DAY_NIGHT = { color: "0x00000000", auto: "0x00000001", bw: "0x00000002" } as const;

/** Record Mask bits per time section: 1 = regular, 2 = motion, 4 = alarm. */
const RECORD_MASK = { always: "0x00000007", motion: "0x00000006" } as const;
const WHOLE_DAY = "1 00:00:00-24:00:00";
const UNUSED_SECTION = "0 00:00:00-24:00:00";

const flag = (on: boolean) => (on ? "0x00000001" : "0x00000000");

type Config = Record<string, unknown>;

/** Applies `change` to the first element of a per-channel list config. */
const first = <T>(change: (item: T) => T) => (list: T[]) => [change(list[0]!), ...list.slice(1)];

/**
 * WRITES to the camera, only the fields sent: day/night mode, flip, mirror,
 * brightness/contrast/saturation, motion detection on/off and level (1-6),
 * and the SD recording mode (always, motion only, off; every day, all day).
 * Only called from an explicit user action.
 */
export async function applyCameraSettings(id: string, input: CameraSettingsInput, now = Date.now()) {
  return CameraDeviceService.session(id, "cameras.applySettings", now, async (client) => {
    const { patch, applied, skipped } = configPatcher(client);
    const { dayNight, flip, mirror, brightness, contrast, saturation, motionDetection, motionLevel, recordMode } = input;

    if (dayNight !== undefined || flip !== undefined || mirror !== undefined) {
      await patch<Config[]>(
        "Camera.Param",
        first((c) => ({
          ...c,
          ...(dayNight !== undefined && { DayNightColor: DAY_NIGHT[dayNight] }),
          ...(flip !== undefined && { PictureFlip: flag(flip) }),
          ...(mirror !== undefined && { PictureMirror: flag(mirror) }),
        })),
      );
    }
    if (brightness !== undefined || contrast !== undefined || saturation !== undefined) {
      // per channel, a list of time sections: the first one is the one in use
      await patch<Config[][]>(
        "AVEnc.VideoColor",
        first(
          first((section) => ({
            ...section,
            VideoColorParam: {
              ...(section.VideoColorParam as Config),
              ...(brightness !== undefined && { Brightness: brightness }),
              ...(contrast !== undefined && { Contrast: contrast }),
              ...(saturation !== undefined && { Saturation: saturation }),
            },
          })),
        ),
      );
    }
    if (motionDetection !== undefined || motionLevel !== undefined) {
      await patch<Config[]>(
        "Detect.MotionDetect",
        first((c) => ({
          ...c,
          ...(motionDetection !== undefined && { Enable: motionDetection }),
          ...(motionLevel !== undefined && { Level: motionLevel }),
        })),
      );
    }
    if (recordMode !== undefined) {
      await patch<Config[]>(
        "Record",
        first((c) => {
          if (recordMode === "off") return { ...c, RecordMode: "ClosedRecord" };
          const days = c.TimeSection as string[][];
          return {
            ...c,
            RecordMode: "ConfigRecord",
            TimeSection: days.map((sections) => sections.map((_, i) => (i === 0 ? WHOLE_DAY : UNUSED_SECTION))),
            Mask: (c.Mask as string[][]).map((masks) => masks.map((m, i) => (i === 0 ? RECORD_MASK[recordMode] : m))),
          };
        }),
      );
    }
    return { applied, skipped };
  });
}

export interface Preset {
  Id: number;
  PresetName: string;
}

const readPresets = async (client: DvripClient) =>
  (((await client.getConfig("Uart.PTZPreset")) as Preset[][] | null)?.[0] ?? []) as Preset[];

const ptz = (client: DvripClient, command: "SetPreset" | "ClearPreset" | "GotoPreset", preset: number) =>
  client.command(MSG.PTZ, "OPPTZControl", {
    Command: command,
    Parameter: {
      AUX: { Number: 0, Status: "On" },
      Channel: 0,
      MenuOpts: "Enter",
      POINT: { bottom: 0, left: 0, right: 0, top: 0 },
      Pattern: "SetBegin",
      Preset: preset,
      Step: 5,
      Tour: 0,
    },
  });

export type PresetAction =
  | { action: "save"; name: string }
  | { action: "rename"; presetId: number; name: string }
  | { action: "delete"; presetId: number };

/**
 * WRITES to the camera: saves the current position as a new preset (first
 * free id), renames one or deletes one. Names live in Uart.PTZPreset; a
 * preset the camera left there after ClearPreset is removed from the list.
 * Returns the presets afterwards. Only called from an explicit user action.
 */
export async function changePreset(id: string, change: PresetAction, now = Date.now()) {
  let saved: number | undefined;
  const presets = await CameraDeviceService.session(id, `cameras.preset.${change.action}`, now, async (client) => {
    const presets = await readPresets(client);
    const save = (list: Preset[]) => client.setConfig("Uart.PTZPreset", [list]);
    if (change.action === "save") {
      const used = new Set(presets.map((p) => p.Id));
      let presetId = 1;
      while (used.has(presetId)) presetId++;
      await ptz(client, "SetPreset", presetId);
      saved = presetId;
      const after = await readPresets(client);
      const named = after.some((p) => p.Id === presetId)
        ? after.map((p) => (p.Id === presetId ? { ...p, PresetName: change.name } : p))
        : [...after, { Id: presetId, PresetName: change.name }];
      await save(named);
    } else {
      if (!presets.some((p) => p.Id === change.presetId)) throw new DvripError(`Posição ${change.presetId} não existe na câmera`);
      if (change.action === "rename") {
        await save(presets.map((p) => (p.Id === change.presetId ? { ...p, PresetName: change.name } : p)));
      } else {
        await ptz(client, "ClearPreset", change.presetId);
        const after = await readPresets(client);
        if (after.some((p) => p.Id === change.presetId)) await save(after.filter((p) => p.Id !== change.presetId));
      }
    }
    return readPresets(client);
  });
  if (saved !== undefined) await captureThumbnail(id, saved).catch(() => null); // the preset is saved either way
  if (presets && change.action === "delete") {
    await db.delete(presetThumbnails).where(and(eq(presetThumbnails.deviceId, id), eq(presetThumbnails.presetId, change.presetId)));
  }
  return presets;
}

/** The presets with when their thumbnail was taken (null: none yet). Read-only. */
export async function listPresets(id: string, now = Date.now()) {
  const presets = await CameraDeviceService.session(id, "cameras.presets", now, readPresets);
  if (!presets) return null;
  const thumbs = await db
    .select({ presetId: presetThumbnails.presetId, takenAt: presetThumbnails.takenAt })
    .from(presetThumbnails)
    .where(eq(presetThumbnails.deviceId, id));
  return presets.map((p) => ({ ...p, thumbnailAt: thumbs.find((t) => t.presetId === p.Id)?.takenAt.getTime() ?? null }));
}

/** Moves the camera to a preset. Only called from an explicit user action. */
export async function gotoPreset(id: string, presetId: number, now = Date.now()) {
  return CameraDeviceService.session(id, "cameras.preset.goto", now, async (client) => {
    await ptz(client, "GotoPreset", presetId);
    return { ok: true };
  });
}

/** Same vocabulary the frontend already sends for Frigate's ONVIF-backed continuous PTZ. */
export type ContinuousPtzCommand = "MOVE_UP" | "MOVE_DOWN" | "MOVE_LEFT" | "MOVE_RIGHT" | "ZOOM_IN" | "ZOOM_OUT" | "STOP";

const DIRECTION_COMMANDS = {
  MOVE_UP: "DirectionUp",
  MOVE_DOWN: "DirectionDown",
  MOVE_LEFT: "DirectionLeft",
  MOVE_RIGHT: "DirectionRight",
  ZOOM_IN: "ZoomTile",
  ZOOM_OUT: "ZoomWide",
} as const;

/**
 * Xiongmai tells start from stop by `Preset` alone (python-dvr's ptz_step):
 * 65535 moves until told otherwise, -1 stops. `Pattern` is "SetBegin" for both.
 */
const directionPtz = (client: DvripClient, command: string, action: "start" | "stop") =>
  client.command(MSG.PTZ, "OPPTZControl", {
    Command: command,
    Parameter: {
      AUX: { Number: 0, Status: "On" },
      Channel: 0,
      MenuOpts: "Enter",
      POINT: { bottom: 0, left: 0, right: 0, top: 0 },
      Pattern: "SetBegin",
      Preset: action === "start" ? 65535 : -1,
      Step: 5,
      Tour: 0,
    },
  });

/** The last PTZ command sent to each camera. */
const ptzQueues = new Map<string, Promise<unknown>>();

/**
 * WRITES to the camera: starts a continuous pan/tilt/zoom move, or stops it.
 * The UI holds a direction button down (start) and releases it (STOP); since a
 * STOP doesn't say which direction was moving, it stops every axis — a Stop on
 * an idle one is a no-op for the camera. Commands of one camera run in order: a
 * STOP sent while the move is still logging in would be refused (one session
 * per camera) and the camera would never stop. Only called from an explicit
 * user action.
 */
export function continuousPtz(id: string, command: ContinuousPtzCommand, now = Date.now()) {
  const send = () =>
    CameraDeviceService.session(id, "cameras.ptz.move", now, async (client) => {
      if (command === "STOP") {
        for (const dir of Object.values(DIRECTION_COMMANDS)) await directionPtz(client, dir, "stop");
      } else {
        await directionPtz(client, DIRECTION_COMMANDS[command], "start");
      }
      return { ok: true };
    });
  const run = (ptzQueues.get(id) ?? Promise.resolve()).then(send, send);
  ptzQueues.set(id, run);
  return run;
}

const THUMBNAIL_HEIGHT = 180;

/** Stores Frigate's current frame of the camera as the preset's thumbnail (the camera must be at the preset). */
export async function captureThumbnail(id: string, presetId: number) {
  const [camera] = await db.select({ frigate: cameraDevices.frigateCamera }).from(cameraDevices).where(eq(cameraDevices.id, id));
  if (!camera) return null;
  if (!camera.frigate) throw new Error("Câmera sem ligação com o Frigate");
  const jpeg = Buffer.from(await cameraSnapshot(camera.frigate, THUMBNAIL_HEIGHT));
  await db
    .insert(presetThumbnails)
    .values({ deviceId: id, presetId, jpeg, takenAt: new Date() })
    .onConflictDoUpdate({ target: [presetThumbnails.deviceId, presetThumbnails.presetId], set: { jpeg, takenAt: new Date() } });
  return { ok: true };
}

export async function presetThumbnail(id: string, presetId: number) {
  const [row] = await db
    .select({ jpeg: presetThumbnails.jpeg })
    .from(presetThumbnails)
    .where(and(eq(presetThumbnails.deviceId, id), eq(presetThumbnails.presetId, presetId)));
  return row?.jpeg ?? null;
}

/**
 * WRITES to the camera: erases every partition of the SD card
 * (OPStorageManager "Clear"). Irreversible; only called after the user typed
 * the confirmation.
 */
export async function formatStorage(id: string, now = Date.now()) {
  return CameraDeviceService.session(id, "cameras.formatStorage", now, async (client) => {
    const disks = (await client.command(MSG.SYSINFO, "StorageInfo", undefined)).StorageInfo as
      | { PlysicalNo: number; Partition?: unknown[] }[]
      | undefined;
    const partitions = (disks ?? []).flatMap((disk) => (disk.Partition ?? []).map((_, part) => ({ disk, part })));
    if (partitions.length === 0) throw new DvripError("A câmera não tem cartão SD");
    let cleared = 0;
    try {
      for (const { disk, part } of partitions) {
        await client.command(MSG.STORAGE, "OPStorageManager", { Action: "Clear", PartNo: part, SerialNo: disk.PlysicalNo - 1, Type: "Data" });
        cleared++;
      }
    } catch (error) {
      throw new DvripError(`${(error as Error).message} (partições já apagadas: ${cleared} de ${partitions.length})`);
    }
    return { cleared };
  });
}

/**
 * WRITES to the camera: reboots it (OPMachine "Reboot"). Only called from an
 * explicit user action, behind a confirmation; causes a brief outage (SD
 * recording and Frigate's view of the camera stop until it comes back). Not
 * exercised against a real camera yet.
 */
export async function rebootCamera(id: string, now = Date.now()) {
  return CameraDeviceService.session(id, "cameras.reboot", now, async (client) => {
    await client.reboot();
    return { ok: true };
  });
}

export interface Recording {
  begin: string;
  end: string;
  /** KiB */
  size: number;
  /** The camera's file name, to download it. */
  file: string;
}

/** Most entries one day can need (5-min files) plus margin; also caps a misbehaving camera. */
const MAX_RECORDINGS = 400;

/**
 * The recordings on the SD card for one day (YYYY-MM-DD), oldest first. The
 * camera answers a page at a time, so the query is repeated from the last end
 * time until nothing new comes back.
 */
export async function listRecordings(id: string, date: string, now = Date.now()) {
  return CameraDeviceService.session(id, "cameras.recordings", now, async (client) => {
    const recordings: Recording[] = [];
    let from = `${date} 00:00:00`;
    while (recordings.length < MAX_RECORDINGS) {
      let reply;
      try {
        reply = await client.command(MSG.FILE_QUERY, "OPFileQuery", {
          BeginTime: from,
          EndTime: `${date} 23:59:59`,
          Channel: 0,
          DriverTypeMask: "0x0000FFFF",
          Event: "*",
          Type: "h264",
        });
      } catch (error) {
        if (error instanceof DvripError && error.ret === RET_NO_FILE) break;
        throw error;
      }
      const page = ((reply.OPFileQuery as { BeginTime: string; EndTime: string; FileLength: string; FileName: string }[] | undefined) ?? []).filter(
        (f) => f.BeginTime >= from && !recordings.some((r) => r.begin === f.BeginTime),
      );
      if (page.length === 0) break;
      recordings.push(...page.map((f) => ({ begin: f.BeginTime, end: f.EndTime, size: Number.parseInt(f.FileLength, 16), file: f.FileName })));
      from = page.at(-1)!.EndTime;
    }
    return recordings;
  });
}
