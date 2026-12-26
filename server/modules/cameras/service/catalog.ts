import { readdir, rm, stat, statfs } from "node:fs/promises";
import { join } from "node:path";

import { db } from "@server/db";
import { cameraRecordings } from "@server/db/schema";

import { SpanKind, trace } from "@opentelemetry/api";
import { and, asc, eq, sql } from "drizzle-orm";

import { getLogger, logError, logInfo } from "../../../instrumentation/instrumentLogger";
import { withSpan } from "../../../instrumentation/withSpan";
import { detectObjects } from "./detect";
import { CameraDeviceService } from "./devices";

const log = getLogger("cameras");
const tracer = trace.getTracer("cameras");

/** Where the continuously-recorded MP4s live; point this at a persistent volume in production. */
export const storageDir = () => process.env.CAMERA_STORAGE_DIR ?? "/tmp/integra-camera-recordings";
/** Start deleting the oldest recordings once the storage disk is this full. */
const maxUsagePercent = () => Number(process.env.CAMERA_STORAGE_MAX_PERCENT ?? "90");

const SEGMENT_FILE = /^(\d{4})(\d{2})(\d{2})_(\d{2})(\d{2})(\d{2})\.mp4$/;

/** A cheap ffmpeg scene-change pass: true if at least one frame changes enough to call it motion. */
async function detectMotion(path: string): Promise<boolean> {
  const threshold = process.env.CAMERA_MOTION_SCENE_THRESHOLD ?? "0.12";
  const proc = Bun.spawn(
    // "pts_time", not the older "pkt_pts_time": this ffprobe (Debian's, 7.x) accepts the
    // latter silently but never actually populates it, so the gate would never fire.
    ["ffprobe", "-v", "error", "-f", "lavfi", "-i", `movie=${path},select='gt(scene\\,${threshold})'`, "-show_entries", "frame=pts_time", "-of", "csv=p=0"],
    { stdout: "pipe", stderr: "pipe" },
  );
  const [out, code] = await Promise.all([new Response(proc.stdout).text(), proc.exited]);
  if (code !== 0) throw new Error(`Falha ao detectar movimento: ${(await new Response(proc.stderr).text()).trim()}`);
  return out.trim().length > 0;
}

/**
 * Catalogs one camera's finished segments (every `<storageDir>/<id>/*.mp4`
 * not in the catalog yet, except the newest — ffmpeg is still writing that
 * one): runs the motion gate, then object detection only when it flags
 * motion, and records the row. A single file's failure is logged and
 * skipped, not fatal to the run.
 */
export async function catalogDeviceSegments(id: string) {
  const dir = join(storageDir(), id);
  let files: string[];
  try {
    files = (await readdir(dir)).filter((f) => SEGMENT_FILE.test(f)).sort();
  } catch {
    return { cataloged: 0, skipped: 0 }; // no recorder has written anything yet
  }
  files.pop(); // newest segment: still being written
  const existing = new Set(
    (await db.select({ file: cameraRecordings.file }).from(cameraRecordings).where(eq(cameraRecordings.deviceId, id))).map((r) => r.file),
  );
  let cataloged = 0;
  let skipped = 0;
  for (const file of files) {
    if (existing.has(file)) continue;
    try {
      await catalogOne(id, file, join(dir, file));
      cataloged++;
    } catch (error) {
      skipped++;
      logError(log, `Falha ao catalogar gravação ${file} da câmera ${id}`, error);
    }
  }
  return { cataloged, skipped };
}

async function catalogOne(id: string, file: string, path: string) {
  await withSpan(tracer, "cameras.catalogOne", { kind: SpanKind.INTERNAL, attributes: { "camera.id": id, "camera.recording.file": file } }, async () => {
    const match = SEGMENT_FILE.exec(file)!;
    const [, year, month, day, hour, minute, second] = match;
    // No "Z": parsed as the process's own local time, same as ffmpeg's `-strftime 1`
    // names the file — both read the container's TZ, so they always agree.
    const begin = new Date(`${year}-${month}-${day}T${hour}:${minute}:${second}`);
    // Last write = end of a finished segment. Not begin + SEGMENT_SECONDS: files
    // recorded with another length (or cut short by a restart) would get it wrong.
    const { size, mtime: end } = await stat(path);
    // Detection failing (model missing, OpenVINO/ffprobe broken) must not keep
    // the segment out of the catalog forever — it'd never be retried sanely
    // (the cron just fails the same way every 5 min) and, worse, never be
    // counted by enforceRetention, so the disk fills up unbounded. Catalog it
    // with no motion/labels instead and let the next successful run catch up.
    let hasMotion = false;
    let labels: string[] = [];
    try {
      hasMotion = await detectMotion(path);
      labels = hasMotion ? await detectObjects(path) : [];
    } catch (error) {
      logError(log, `Falha ao detectar movimento/objetos em ${file} da câmera ${id}`, error);
    }
    await db
      .insert(cameraRecordings)
      .values({ deviceId: id, file, begin, end, sizeKiB: Math.round(size / 1024), hasMotion, labels, path })
      .onConflictDoNothing();
  });
}

/** Catalogs every registered camera's finished segments, then enforces retention. */
export async function catalogAllSegments() {
  for (const { id } of await CameraDeviceService.list()) {
    try {
      const { cataloged, skipped } = await catalogDeviceSegments(id);
      if (cataloged || skipped) logInfo(log, `Câmera ${id}: ${cataloged} gravações catalogadas, ${skipped} com falha`);
    } catch (error) {
      logError(log, `Falha ao catalogar gravações da câmera ${id}`, error);
    }
  }
  await enforceRetention();
}

/**
 * Deletes the oldest recordings (by `begin`) while the storage disk is above
 * `maxUsagePercent`. This is the "circular buffer" behavior: no fixed
 * retention window, just react to the disk actually filling up.
 */
export async function enforceRetention() {
  const dir = storageDir();
  let usage: Awaited<ReturnType<typeof statfs>>;
  try {
    usage = await statfs(dir);
  } catch {
    return; // nothing catalogued yet: no directory, nothing to prune
  }
  const threshold = maxUsagePercent();
  let deleted = 0;
  // bounded by the catalog itself: each pass deletes one row, so this can loop
  // at most once per catalogued recording before "no oldest row left" stops it.
  while (100 * (1 - usage.bavail / usage.blocks) > threshold) {
    const [oldest] = await db.select().from(cameraRecordings).orderBy(asc(cameraRecordings.begin)).limit(1);
    if (!oldest) break; // disk full of something else; nothing left to prune
    await rm(oldest.path, { force: true });
    await db.delete(cameraRecordings).where(and(eq(cameraRecordings.deviceId, oldest.deviceId), eq(cameraRecordings.file, oldest.file)));
    deleted++;
    usage = await statfs(dir);
  }
  if (deleted > 0) logInfo(log, `Retenção circular: ${deleted} gravações antigas removidas (disco acima de ${threshold}%)`);
}

/** Total size and count of what is catalogued for one camera, for the UI/stats. */
export async function catalogSummary(id: string) {
  const [row] = await db
    .select({ count: sql<number>`count(*)`.mapWith(Number), sizeKiB: sql<number>`coalesce(sum(${cameraRecordings.sizeKiB}), 0)`.mapWith(Number) })
    .from(cameraRecordings)
    .where(eq(cameraRecordings.deviceId, id));
  return row ?? { count: 0, sizeKiB: 0 };
}
