import { db } from "@server/db";
import { cameraRecordings } from "@server/db/schema";

import { and, asc, desc, eq, gt, gte, lt, lte } from "drizzle-orm";

/**
 * Read side of the recordings catalog (`cameras.recordings`), replacing
 * Frigate's events/recordings-summary/motion APIs: "events" are the catalog's
 * own `hasMotion` recordings (the firmware's own event tag), at their real
 * length — no fixed segment size, no object detection, just what the camera
 * already flagged.
 */

export interface CatalogRecording {
  file: string;
  begin: number;
  end: number;
  /** Object labels (COCO classes) ML found in the segment; empty when there was no motion to scan. */
  labels: string[];
}

const toUnix = (d: Date) => Math.floor(d.getTime() / 1000);
const toRecording = (r: typeof cameraRecordings.$inferSelect): CatalogRecording => ({
  file: r.file,
  begin: toUnix(r.begin),
  end: toUnix(r.end),
  labels: r.labels,
});

/** Every local day (and hour) with at least one recording, newest day first. */
export async function recordingsSummary(deviceId: string, timezone: string): Promise<{ day: string; hours: string[] }[]> {
  const rows = await db.select({ begin: cameraRecordings.begin }).from(cameraRecordings).where(eq(cameraRecordings.deviceId, deviceId));
  const parts = new Intl.DateTimeFormat("sv", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  });
  const days = new Map<string, Set<string>>();
  for (const { begin } of rows) {
    const byType = new Map(parts.formatToParts(begin).map((p) => [p.type, p.value]));
    const day = `${byType.get("year")}-${byType.get("month")}-${byType.get("day")}`;
    const hours = days.get(day) ?? new Set<string>();
    hours.add(byType.get("hour")!);
    days.set(day, hours);
  }
  return [...days].sort((a, b) => b[0].localeCompare(a[0])).map(([day, hours]) => ({ day, hours: [...hours].sort() }));
}

/** hasMotion recordings overlapping [after, before), for the timeline's motion bars. */
export async function motionBuckets(deviceId: string, after: number, before: number): Promise<{ start_time: number; end_time: number }[]> {
  const rows = await db
    .select({ begin: cameraRecordings.begin, end: cameraRecordings.end })
    .from(cameraRecordings)
    .where(
      and(
        eq(cameraRecordings.deviceId, deviceId),
        eq(cameraRecordings.hasMotion, true),
        gt(cameraRecordings.end, new Date(after * 1000)),
        lt(cameraRecordings.begin, new Date(before * 1000)),
      ),
    )
    .orderBy(asc(cameraRecordings.begin));
  return rows.map((r) => ({ start_time: toUnix(r.begin), end_time: toUnix(r.end) }));
}

/** hasMotion recordings, newest first; `before`/`after` page through them like Frigate's events did. */
export async function listEvents(
  deviceId: string,
  { limit, before, after }: { limit: number; before?: number; after?: number },
): Promise<CatalogRecording[]> {
  const conditions = [eq(cameraRecordings.deviceId, deviceId), eq(cameraRecordings.hasMotion, true)];
  if (before !== undefined) conditions.push(lt(cameraRecordings.begin, new Date(before * 1000)));
  if (after !== undefined) conditions.push(gte(cameraRecordings.begin, new Date(after * 1000)));
  const rows = await db
    .select()
    .from(cameraRecordings)
    .where(and(...conditions))
    .orderBy(desc(cameraRecordings.begin))
    .limit(limit);
  return rows.map(toRecording);
}

/** The mirrored path of one catalog recording, by its camera file name. */
export async function recordingPath(deviceId: string, file: string): Promise<string | null> {
  const [r] = await db
    .select({ path: cameraRecordings.path })
    .from(cameraRecordings)
    .where(and(eq(cameraRecordings.deviceId, deviceId), eq(cameraRecordings.file, file)));
  return r?.path ?? null;
}

/** The recording covering `time` (any kind, for continuous playback), or null. */
export async function recordingAt(deviceId: string, time: number): Promise<CatalogRecording | null> {
  const [r] = await db
    .select()
    .from(cameraRecordings)
    .where(and(eq(cameraRecordings.deviceId, deviceId), lte(cameraRecordings.begin, new Date(time * 1000)), gt(cameraRecordings.end, new Date(time * 1000))))
    .limit(1);
  return r ? toRecording(r) : null;
}

/** The next recording (any kind) starting after `after`, or null — chains continuous playback past gaps. */
export async function nextRecording(deviceId: string, after: number): Promise<CatalogRecording | null> {
  const [r] = await db
    .select()
    .from(cameraRecordings)
    .where(and(eq(cameraRecordings.deviceId, deviceId), gt(cameraRecordings.begin, new Date(after * 1000))))
    .orderBy(asc(cameraRecordings.begin))
    .limit(1);
  return r ? toRecording(r) : null;
}

/** A single JPEG frame from a mirrored recording, for an event's thumbnail. */
export async function recordingThumbnail(path: string): Promise<Uint8Array> {
  const proc = Bun.spawn(["ffmpeg", "-v", "error", "-y", "-i", path, "-vframes", "1", "-f", "image2pipe", "-vcodec", "mjpeg", "-"], {
    stdout: "pipe",
    stderr: "pipe",
  });
  const [out, code] = await Promise.all([new Response(proc.stdout).arrayBuffer(), proc.exited]);
  if (code !== 0) throw new Error(`Falha ao gerar miniatura: ${(await new Response(proc.stderr).text()).trim()}`);
  return new Uint8Array(out);
}
