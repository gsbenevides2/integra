import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { SpanKind, trace } from "@opentelemetry/api";

import { withSpan } from "../../../instrumentation/withSpan";
import { RECORDING_FILE } from "../model";
import { CameraDeviceService } from "./devices";

const tracer = trace.getTracer("cameras");

/**
 * Splits the camera's download (Xiongmai media frames) into the raw video
 * (H.265/H.264 Annex B) and G.711 A-law audio. Frame headers: 00 00 01 then
 * FC/FE key frame (16 bytes: codec, fps, size, time, length), FD other frame
 * (8 bytes: length), FA audio (8 bytes: codec, rate, u16 length), F9 info.
 */
export function splitMediaFrames(data: Uint8Array) {
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const video: Uint8Array[] = [];
  const audio: Uint8Array[] = [];
  let codec = 3;
  let fps = 0;
  let i = 0;
  while (i + 8 <= data.length) {
    if (data[i] !== 0 || data[i + 1] !== 0 || data[i + 2] !== 1) {
      i++;
      continue;
    }
    const type = data[i + 3];
    if (type === 0xfc || type === 0xfe) {
      if (i + 16 > data.length) break; // truncated header at the end: keep what came before
      codec = data[i + 4]!;
      fps ||= data[i + 5]!;
      const length = view.getUint32(i + 12, true);
      video.push(data.subarray(i + 16, i + 16 + length));
      i += 16 + length;
    } else if (type === 0xfd) {
      const length = view.getUint32(i + 4, true);
      video.push(data.subarray(i + 8, i + 8 + length));
      i += 8 + length;
    } else if (type === 0xfa || type === 0xf9) {
      const length = view.getUint16(i + 6, true);
      // 0x0e = G.711 A-law, the only audio these cameras record
      if (type === 0xfa && data[i + 4] === 0x0e) audio.push(data.subarray(i + 8, i + 8 + length));
      i += 8 + length;
    } else {
      i++;
    }
  }
  // views into `data`, not concatenated: a second copy of the recording would double its memory
  return { video, audio, format: codec === 2 ? "h264" : "hevc", fps: fps || 15 };
}

async function writeParts(path: string, parts: Uint8Array[]) {
  const sink = Bun.file(path).writer();
  for (const part of parts) sink.write(part);
  await sink.end();
}

/** Remuxes the split streams into `out`, an MP4 a browser plays (video copied, audio to AAC). */
export async function toMp4({ video, audio, format, fps }: ReturnType<typeof splitMediaFrames>, out: string) {
  const dir = await mkdtemp(join(tmpdir(), "camera-rec-"));
  try {
    await writeParts(join(dir, "video"), video);
    const withAudio = audio.length > 0;
    if (withAudio) await writeParts(join(dir, "audio"), audio);
    const proc = Bun.spawn(
      [
        "ffmpeg", "-v", "error", "-y",
        "-framerate", String(fps), "-f", format, "-i", join(dir, "video"),
        ...(withAudio ? ["-f", "alaw", "-ar", "8000", "-ac", "1", "-i", join(dir, "audio"), "-c:a", "aac"] : []),
        "-c:v", "copy", ...(format === "hevc" ? ["-tag:v", "hvc1"] : []),
        "-movflags", "+faststart", "-f", "mp4", out,
      ],
      { stdout: "ignore", stderr: "pipe" },
    );
    if ((await proc.exited) !== 0) throw new Error(`Falha ao converter a gravação: ${(await new Response(proc.stderr).text()).trim()}`);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

export type RecordingJobStatus = "queued" | "downloading" | "converting" | "ready" | "error";

/** What the page polls: where the download stands (bytes received of the expected size). */
export interface RecordingJob {
  status: RecordingJobStatus;
  received: number;
  total: number;
  error?: string;
}

interface Job extends RecordingJob {
  path?: string;
  /** Last use, for keeping only the most recent files. */
  usedAt: number;
}

/** Converted files kept on disk (~34 MB each for 5 minutes). */
export const KEEP_RECORDINGS = 6;
const DIR = join(tmpdir(), "integra-recordings");

const jobs = new Map<string, Job>();
/** One download at a time per camera: the camera holds a single DVRIP session for it. */
const queues = new Map<string, Promise<void>>();
const key = (id: string, file: string) => `${id}\n${file}`;
const view = ({ status, received, total, error }: Job): RecordingJob => ({ status, received, total, ...(error && { error }) });

/** The job of one recording, if it was ever prepared. */
export function recordingJob(id: string, file: string) {
  const job = jobs.get(key(id, file));
  return job ? view(job) : null;
}

/**
 * Starts pulling one SD recording from the camera in the background (queued
 * behind the camera's other downloads) and converting it to MP4; the page polls
 * `recordingJob` and then fetches `recordingPath`. Asking again for a file that
 * is queued, in progress or ready reuses it; a failed one starts over. `total`
 * is the size from the list (bytes), for the progress bar. Read-only.
 */
export function prepareRecording(id: string, file: string, total: number, now = Date.now()) {
  const existing = jobs.get(key(id, file));
  if (existing && existing.status !== "error") return view(existing);
  const job: Job = { status: "queued", received: 0, total, usedAt: now };
  jobs.set(key(id, file), job);
  const run = (queues.get(id) ?? Promise.resolve()).then(() => runJob(id, file, job));
  queues.set(id, run);
  return view(job);
}

async function runJob(id: string, file: string, job: Job) {
  // nothing here may throw past the catch: the camera's queue chains on this promise
  try {
    const match = RECORDING_FILE.exec(file);
    if (!match) throw new Error(`Nome de gravação inválido: ${file}`);
    const [, day, h1, m1, s1, h2, m2, s2] = match;
    await withSpan(tracer, "cameras.recording", { kind: SpanKind.INTERNAL, attributes: { "camera.id": id, "camera.recording.file": file } }, async (span) => {
      job.status = "downloading";
      const raw = await CameraDeviceService.session(id, "cameras.recordingDownload", Date.now(), (client) =>
        client.download({ name: file, begin: `${day} ${h1}:${m1}:${s1}`, end: `${day} ${h2}:${m2}:${s2}` }, (bytes) => (job.received = bytes)),
      );
      if (!raw) throw new Error("Câmera não encontrada");
      job.status = "converting";
      span.setAttribute("camera.recording.bytes", raw.length);
      await mkdir(DIR, { recursive: true });
      const path = join(DIR, `${crypto.randomUUID()}.mp4`);
      await withSpan(tracer, "cameras.recordingConvert", {}, () => toMp4(splitMediaFrames(raw), path));
      Object.assign(job, { path, status: "ready", usedAt: Date.now() });
    });
    await prune();
  } catch (error) {
    Object.assign(job, { status: "error", error: (error as Error).message });
  }
}

/** Drops the least recently used converted files beyond KEEP_RECORDINGS. */
async function prune() {
  const ready = [...jobs].filter(([, job]) => job.path).sort(([, a], [, b]) => b.usedAt - a.usedAt);
  for (const [k, job] of ready.slice(KEEP_RECORDINGS)) {
    jobs.delete(k);
    await rm(job.path!, { force: true });
  }
}

/** The converted MP4 of a ready recording (and marks it used), or null. */
export function recordingPath(id: string, file: string, now = Date.now()) {
  const job = jobs.get(key(id, file));
  if (!job?.path) return null;
  job.usedAt = now;
  return job.path;
}

/**
 * Serves a file with HTTP Range support (Safari only plays video that way, and
 * seeking needs it): 206 with the requested slice, 200 for the whole file.
 */
export async function serveFile(path: string, range: string | null, headers: Record<string, string>) {
  const file = Bun.file(path);
  const size = file.size;
  const match = range && /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!match || (!match[1] && !match[2])) return new Response(file.stream(), { headers: { ...headers, "accept-ranges": "bytes", "content-length": String(size) } });
  // "bytes=-500" is the last 500 bytes
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (start >= size || start > end) return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
  return new Response(file.slice(start, end + 1).stream(), {
    status: 206,
    headers: { ...headers, "accept-ranges": "bytes", "content-range": `bytes ${start}-${end}/${size}`, "content-length": String(end - start + 1) },
  });
}
