import { mkdir, readdir, stat } from "node:fs/promises";
import { join } from "node:path";

import { getLogger, logError } from "../../../instrumentation/instrumentLogger";
import { storageDir } from "./catalog";
import { CameraDeviceService } from "./devices";
import { ensureGo2rtc, RTSP_PORT } from "./live";

const log = getLogger("cameras");

const FFMPEG_BIN = process.env.FFMPEG_BIN ?? "ffmpeg";
/**
 * How long each recorded file covers; catalog.ts reads this back to derive a
 * segment's `end`. Also how far behind live the history is: the file being
 * written can't be played yet.
 */
export const SEGMENT_SECONDS = Number(process.env.CAMERA_SEGMENT_SECONDS ?? "60");

const recorders = new Map<string, ReturnType<typeof Bun.spawn>>();

/**
 * One long-lived `ffmpeg` per camera, reading go2rtc's own loopback RTSP relay
 * (not the camera directly — go2rtc already holds that connection for live
 * view, and most of these cameras only tolerate one or two RTSP clients) and
 * segmenting straight to disk, like Frigate's own `record` role did.
 */
function spawnRecorder(id: string, name: string, dir: string) {
  const proc = Bun.spawn(
    [
      FFMPEG_BIN, "-nostdin", "-v", "error", "-rtsp_transport", "tcp",
      "-i", `rtsp://127.0.0.1:${RTSP_PORT}/${encodeURIComponent(name)}`,
      // video copied as-is; audio re-encoded because these cameras send PCM
      // A-law (G.711), which MP4 containers reject outright.
      "-c:v", "copy", "-c:a", "aac",
      "-f", "segment", "-segment_time", String(SEGMENT_SECONDS), "-reset_timestamps", "1", "-strftime", "1",
      join(dir, "%Y%m%d_%H%M%S.mp4"),
    ],
    // stderr -> inherit (not ignore): an ffmpeg that fails to write a usable
    // file, like the PCM A-law case, shows up in the server's own logs.
    { stdout: "ignore", stderr: "inherit" },
  );
  recorders.set(id, proc);
}

/** True when the newest segment hasn't grown in over 2 segment lengths — ffmpeg stuck without exiting. */
async function isStale(dir: string): Promise<boolean> {
  try {
    const files = (await readdir(dir)).sort();
    const newest = files.at(-1);
    if (!newest) return false;
    const { mtimeMs } = await stat(join(dir, newest));
    return Date.now() - mtimeMs > SEGMENT_SECONDS * 1000 * 2;
  } catch {
    return false;
  }
}

/**
 * Makes sure every registered camera has a recorder running, (re)starting one
 * for cameras that don't have a live process yet (new camera, the previous
 * one exited — camera hiccup, go2rtc restart after a credential change — or
 * it's stuck without exiting and hasn't written anything in a while). Drops
 * recorders of cameras that no longer exist. Meant to be polled by a cron
 * tick, not awaited by anything latency-sensitive.
 */
export async function ensureRecorders(): Promise<void> {
  await ensureGo2rtc();
  const devices = await CameraDeviceService.list();
  const ids = new Set(devices.map((d) => d.id));
  for (const [id, proc] of recorders) {
    if (!ids.has(id)) {
      proc.kill();
      recorders.delete(id);
    }
  }
  for (const { id, name } of devices) {
    const proc = recorders.get(id);
    const dir = join(storageDir(), id);
    if (proc && proc.exitCode === null) {
      if (!(await isStale(dir))) continue;
      proc.kill();
    }
    try {
      await mkdir(dir, { recursive: true });
      spawnRecorder(id, name, dir);
    } catch (error) {
      logError(log, `Falha ao iniciar gravação contínua da câmera ${id}`, error);
    }
  }
}

/** Stops every recorder (tests only; it otherwise runs for the life of the process). */
export function stopRecorders(): void {
  for (const proc of recorders.values()) proc.kill();
  recorders.clear();
}
