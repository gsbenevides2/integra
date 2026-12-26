import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { SpanKind, trace } from "@opentelemetry/api";

import { withSpan } from "../../../instrumentation/withSpan";
import { CameraDeviceService } from "./devices";

const tracer = trace.getTracer("cameras.live");

const GO2RTC_BIN = process.env.GO2RTC_BIN ?? "go2rtc";
/** Not Frigate's own go2rtc ports (1984/8554): both run on the same host network. */
const API_PORT = process.env.GO2RTC_API_PORT ?? "11984";
const API_BASE = `http://127.0.0.1:${API_PORT}`;
/** Loopback-only: lets the continuous recorder (recorder.ts) pull one relayed RTSP connection per camera instead of opening a second one straight to the (often flaky) camera. */
export const RTSP_PORT = process.env.GO2RTC_RTSP_PORT ?? "18554";

let proc: ReturnType<typeof Bun.spawn> | undefined;
let starting: Promise<void> | undefined;

const READY_TIMEOUT_MS = 10_000;
const READY_POLL_MS = 100;

/** Polls go2rtc's own API until it actually answers: its process starts well before its HTTP server is listening. */
async function waitUntilReady(deadline = Date.now() + READY_TIMEOUT_MS): Promise<void> {
  try {
    if ((await fetch(new URL("/api/streams", API_BASE))).ok) return;
  } catch {
    // not listening yet
  }
  if (Date.now() >= deadline) throw new Error("go2rtc não respondeu a tempo");
  await Bun.sleep(READY_POLL_MS);
  return waitUntilReady(deadline);
}

/**
 * Writes go2rtc's config (one stream per registered camera, its DVRIP
 * credentials turned into an RTSP URL) and (re)starts it, bound to localhost
 * only — JSON is valid YAML, so no extra parser/dependency is needed.
 */
async function writeConfig(): Promise<string> {
  const streams: Record<string, string[]> = {};
  for (const { id } of await CameraDeviceService.list()) {
    const source = await CameraDeviceService.rtspSources(id);
    if (source && source.urls.length > 0) streams[source.name] = source.urls;
  }
  // mkdtemp's directory is already 0700 (owner-only), but the config has every
  // camera's RTSP credentials in it — restrict the file itself too, defense in depth.
  const dir = await mkdtemp(join(tmpdir(), "go2rtc-"));
  const path = join(dir, "go2rtc.yaml");
  await writeFile(
    path,
    JSON.stringify({
      api: { listen: `127.0.0.1:${API_PORT}` },
      rtsp: { listen: `127.0.0.1:${RTSP_PORT}` }, // loopback relay for recorder.ts's ffmpeg, one connection per camera
      streams,
    }),
    { mode: 0o600 },
  );
  return path;
}

/** Starts go2rtc once, lazily, on first live-view request. Exported for tests only. */
export async function ensureGo2rtc(): Promise<void> {
  if (proc && !proc.killed) return;
  if (!starting) {
    starting = (async () => {
      const config = await writeConfig();
      // stderr -> inherit: a go2rtc that never becomes ready (bad config, port in
      // use) would otherwise fail silently.
      proc = Bun.spawn([GO2RTC_BIN, "-config", config], { stdout: "ignore", stderr: "inherit" });
      try {
        await waitUntilReady();
      } catch (error) {
        // Never ready: don't leave it registered as if it were — every later
        // ensureGo2rtc would just return early forever, and recorder.ts's ffmpeg
        // would keep pointing at a relay that was never actually listening.
        proc.kill();
        proc = undefined;
        throw error;
      }
    })().finally(() => (starting = undefined));
  }
  await starting;
}

/** Stops the sidecar (tests only; it otherwise runs for the life of the process). */
export function stopGo2rtc(): void {
  proc?.kill();
  proc = undefined;
}

const MAX_QUEUED_BYTES = 8 * 1024 * 1024;

/**
 * Live fragmented MP4 straight from our own go2rtc (no Frigate/ONVIF): same
 * MSE-over-websocket handshake `frigateLiveStream` uses, since go2rtc is the
 * thing Frigate was proxying all along.
 */
export async function cameraLiveStream(name: string, signal: AbortSignal) {
  await ensureGo2rtc();
  return withSpan(tracer, "cameras.live.stream", { kind: SpanKind.CLIENT, attributes: { "camera.name": name } }, async () => {
    const url = new URL("/api/ws", API_BASE);
    url.protocol = "ws:";
    url.searchParams.set("src", name);
    const ws = new WebSocket(url.href);
    ws.binaryType = "arraybuffer";

    let mime: string | undefined;
    let controller!: ReadableStreamDefaultController<Uint8Array>;
    let done = false;
    const close = () => ws.close();
    signal.addEventListener("abort", close);
    const body = new ReadableStream<Uint8Array>(
      {
        start: (c) => void (controller = c),
        cancel: () => {
          done = true;
          close();
        },
      },
      { highWaterMark: MAX_QUEUED_BYTES, size: (chunk) => chunk?.byteLength ?? 0 },
    );
    const ready = new Promise<string>((resolve, reject) => {
      ws.onopen = () =>
        ws.send(JSON.stringify({ type: "mse", value: "avc1.640029,avc1.64002a,avc1.640033,hvc1.1.6.L153.B0,mp4a.40.2,mp4a.40.5,flac,opus" }));
      ws.onmessage = ({ data }) => {
        if (typeof data === "string") {
          const msg = JSON.parse(data) as { type: string; value: string };
          if (msg.type === "mse") {
            mime = msg.value;
            resolve(msg.value);
          } else if (msg.type === "error") reject(new Error(msg.value));
        } else if (!done) {
          if ((controller.desiredSize ?? 0) < 0) {
            done = true;
            controller.close();
            close();
          } else controller.enqueue(new Uint8Array(data as ArrayBuffer));
        }
      };
      ws.onerror = () => reject(new Error("go2rtc ws error"));
      ws.onclose = () => {
        signal.removeEventListener("abort", close);
        reject(new Error("go2rtc ws closed"));
        if (!done) {
          done = true;
          controller.close();
        }
      };
    });
    await ready;
    return { mime: mime!, body };
  });
}

/** A single current JPEG frame, straight from go2rtc (replaces Frigate's latest.jpg). */
export async function cameraSnapshot(name: string): Promise<Uint8Array> {
  await ensureGo2rtc();
  const url = new URL("/api/frame.jpeg", API_BASE);
  url.searchParams.set("src", name);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Câmera ${name} indisponível`);
  return new Uint8Array(await res.arrayBuffer());
}
