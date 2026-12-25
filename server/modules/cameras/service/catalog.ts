import { mkdir, rm, statfs } from "node:fs/promises";
import { join } from "node:path";

import { db } from "@server/db";
import { cameraRecordings } from "@server/db/schema";

import { SpanKind, trace } from "@opentelemetry/api";
import { and, asc, eq, sql } from "drizzle-orm";

import { getLogger, logError, logInfo } from "../../../instrumentation/instrumentLogger";
import { withSpan } from "../../../instrumentation/withSpan";
import { CameraDeviceService } from "./devices";
import { splitMediaFrames, toMp4 } from "./recordings";
import { listRecordings } from "./settings";

const log = getLogger("cameras");
const tracer = trace.getTracer("cameras");

/** Where the mirrored MP4s live; point this at a persistent volume in production. */
export const storageDir = () => process.env.CAMERA_STORAGE_DIR ?? "/tmp/integra-camera-recordings";
/** Start deleting the oldest mirrored recordings once the storage disk is this full. */
const maxUsagePercent = () => Number(process.env.CAMERA_STORAGE_MAX_PERCENT ?? "90");

/** The firmware tags each SD file `[R]` (continuous) or `[M]` (motion) right after the time range. */
const EVENT_TAG = /\[([^\]]*)\]/;

/**
 * Mirrors one camera's SD recordings for `date` (YYYY-MM-DD) that are not in
 * the catalog yet: downloads each (one DVRIP session per file, like the
 * on-demand player does), converts to MP4, and records it. A single file's
 * failure (camera busy, bad frame) is logged and skipped, not fatal to the run.
 */
export async function mirrorCameraDay(id: string, date: string, now = Date.now()) {
  const recordings = await listRecordings(id, date, now);
  if (!recordings) return { mirrored: 0, skipped: 0 };
  const existing = new Set(
    (await db.select({ file: cameraRecordings.file }).from(cameraRecordings).where(eq(cameraRecordings.deviceId, id))).map((r) => r.file),
  );
  let mirrored = 0;
  let skipped = 0;
  for (const rec of recordings) {
    if (existing.has(rec.file)) continue;
    try {
      await mirrorOne(id, rec, now);
      mirrored++;
    } catch (error) {
      skipped++;
      logError(log, `Falha ao espelhar gravação ${rec.file} da câmera ${id}`, error);
    }
  }
  return { mirrored, skipped };
}

async function mirrorOne(id: string, rec: { file: string; begin: string; end: string; size: number }, now: number) {
  await withSpan(tracer, "cameras.mirrorOne", { kind: SpanKind.INTERNAL, attributes: { "camera.id": id, "camera.recording.file": rec.file } }, async () => {
    const raw = await CameraDeviceService.session(id, "cameras.mirrorDownload", now, (client) => client.download({ name: rec.file, begin: rec.begin, end: rec.end }));
    if (!raw) throw new Error("Câmera não encontrada");
    await mkdir(storageDir(), { recursive: true });
    const path = join(storageDir(), `${id}-${crypto.randomUUID()}.mp4`);
    await toMp4(splitMediaFrames(raw), path);
    const hasMotion = EVENT_TAG.exec(rec.file)?.[1] === "M";
    await db
      .insert(cameraRecordings)
      .values({
        deviceId: id,
        file: rec.file,
        begin: new Date(rec.begin.replace(" ", "T")),
        end: new Date(rec.end.replace(" ", "T")),
        sizeKiB: rec.size,
        hasMotion,
        path,
      })
      .onConflictDoNothing();
  });
}

/** Mirrors every registered camera's recordings for today, then enforces retention. */
export async function mirrorAllRecordings(now = Date.now()) {
  const today = new Date(now).toISOString().slice(0, 10);
  for (const { id } of await CameraDeviceService.list()) {
    try {
      const { mirrored, skipped } = await mirrorCameraDay(id, today, now);
      if (mirrored || skipped) logInfo(log, `Câmera ${id}: ${mirrored} gravações espelhadas, ${skipped} com falha`);
    } catch (error) {
      logError(log, `Falha ao listar gravações da câmera ${id}`, error);
    }
  }
  await enforceRetention();
}

/**
 * Deletes the oldest mirrored recordings (by `begin`) while the storage disk
 * is above `maxUsagePercent`. This is the "circular buffer" behavior: no fixed
 * retention window, just react to the disk actually filling up.
 */
export async function enforceRetention() {
  const dir = storageDir();
  let usage: Awaited<ReturnType<typeof statfs>>;
  try {
    usage = await statfs(dir);
  } catch {
    return; // nothing mirrored yet: no directory, nothing to prune
  }
  const threshold = maxUsagePercent();
  let deleted = 0;
  // bounded by the catalog itself: each pass deletes one row, so this can loop
  // at most once per mirrored recording before "no oldest row left" stops it.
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

/** Total size and count of what is mirrored for one camera, for the UI/stats. */
export async function catalogSummary(id: string) {
  const [row] = await db
    .select({ count: sql<number>`count(*)`.mapWith(Number), sizeKiB: sql<number>`coalesce(sum(${cameraRecordings.sizeKiB}), 0)`.mapWith(Number) })
    .from(cameraRecordings)
    .where(eq(cameraRecordings.deviceId, id));
  return row ?? { count: 0, sizeKiB: 0 };
}
