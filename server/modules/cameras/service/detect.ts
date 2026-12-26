import { SpanKind, trace } from "@opentelemetry/api";
import { addon as ov } from "openvino-node";

import { withSpan } from "../../../instrumentation/withSpan";

const tracer = trace.getTracer("cameras.detect");

const MODEL_PATH = process.env.CAMERA_DETECTION_MODEL ?? "models/yolov8n.onnx";
const INPUT_SIZE = 640;
const FRAME_BYTES = INPUT_SIZE * INPUT_SIZE * 3;
/** One sampled frame every N seconds: enough to catch who/what passed, far cheaper than every frame. */
const FRAME_INTERVAL_SECONDS = 2;
const ANCHOR_COUNT = 8400; // yolov8n's own output grid, for 640x640 input; output is [1, 4 + 80 classes, ANCHOR_COUNT]

// COCO's 80 classes, in the order YOLOv8's output channels use them.
const COCO_CLASSES = [
  "person", "bicycle", "car", "motorcycle", "airplane", "bus", "train", "truck", "boat", "traffic light",
  "fire hydrant", "stop sign", "parking meter", "bench", "bird", "cat", "dog", "horse", "sheep", "cow",
  "elephant", "bear", "zebra", "giraffe", "backpack", "umbrella", "handbag", "tie", "suitcase", "frisbee",
  "skis", "snowboard", "sports ball", "kite", "baseball bat", "baseball glove", "skateboard", "surfboard",
  "tennis racket", "bottle", "wine glass", "cup", "fork", "knife", "spoon", "bowl", "banana", "apple",
  "sandwich", "orange", "broccoli", "carrot", "hot dog", "pizza", "donut", "cake", "chair", "couch",
  "potted plant", "bed", "dining table", "toilet", "tv", "laptop", "mouse", "remote", "keyboard", "cell phone",
  "microwave", "oven", "toaster", "sink", "refrigerator", "book", "clock", "vase", "scissors", "teddy bear",
  "hair drier", "toothbrush",
] as const;

let compiledModel: ReturnType<typeof compile> | undefined;

async function compile() {
  const core = new ov.Core();
  const model = await core.readModel(MODEL_PATH);
  // "AUTO" picks the iGPU when OpenVINO's GPU plugin is available (driver +
  // /dev/dri passed to the container), falling back to CPU on its own otherwise.
  return core.compileModel(model, "AUTO");
}

/**
 * Pulls RGB24 frames, already resized to the model's input, straight out of
 * ffmpeg (no image library needed) — one at a time as they arrive, instead of
 * buffering the whole segment (~150 frames, ~184 MB for a 300s segment) at
 * once: the container this runs in has a 768 MB memory limit. Every yield is
 * the same buffer, overwritten by the next frame. Only keyframes are decoded
 * (~86% less CPU), so a camera whose keyframe interval is longer than
 * FRAME_INTERVAL_SECONDS is effectively sampled at that interval.
 */
async function* extractFrames(path: string): AsyncGenerator<Uint8Array> {
  const proc = Bun.spawn(
    ["ffmpeg", "-v", "error", "-skip_frame", "nokey", "-i", path, "-vf", `fps=1/${FRAME_INTERVAL_SECONDS},scale=${INPUT_SIZE}:${INPUT_SIZE}`, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
    { stdout: "pipe", stderr: "pipe" },
  );
  try {
    const reader = proc.stdout.getReader();
    const frame = new Uint8Array(FRAME_BYTES);
    let filled = 0;
    for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
      for (let offset = 0; offset < chunk.value.length; ) {
        const part = chunk.value.subarray(offset, offset + FRAME_BYTES - filled);
        frame.set(part, filled);
        filled += part.length;
        offset += part.length;
        if (filled === FRAME_BYTES) {
          yield frame;
          filled = 0;
        }
      }
    }
    const code = await proc.exited;
    if (code !== 0) throw new Error(`Falha ao extrair frames: ${(await new Response(proc.stderr).text()).trim()}`);
  } finally {
    // a consumer that throws mid-segment would leave ffmpeg blocked on a full pipe forever
    proc.kill();
  }
}

/** Interleaved HWC uint8 RGB -> planar CHW float32 in [0, 1], the layout YOLOv8's ONNX export expects. */
function toTensorData(frame: Uint8Array, data: Float32Array): Float32Array {
  const plane = INPUT_SIZE * INPUT_SIZE;
  for (let i = 0; i < plane; i++) {
    data[i] = frame[i * 3]! / 255;
    data[plane + i] = frame[i * 3 + 1]! / 255;
    data[2 * plane + i] = frame[i * 3 + 2]! / 255;
  }
  return data;
}

/**
 * The raw [1, 84, 8400] output, channel-major: each of the 80 class channels
 * holds one score per anchor. We only need which labels appear anywhere above
 * the threshold, not boxes, so no NMS: duplicate boxes of the same object
 * would still just add the same label once.
 */
function labelsAbove(output: Float32Array, threshold: number): Set<string> {
  const labels = new Set<string>();
  for (let a = 0; a < ANCHOR_COUNT; a++) {
    let best = 0;
    let bestClass = -1;
    for (let c = 0; c < COCO_CLASSES.length; c++) {
      const score = output[(4 + c) * ANCHOR_COUNT + a]!;
      if (score > best) {
        best = score;
        bestClass = c;
      }
    }
    if (best >= threshold) labels.add(COCO_CLASSES[bestClass]!);
  }
  return labels;
}

/**
 * Object labels found in a recording, sampled every FRAME_INTERVAL_SECONDS and
 * run through YOLOv8n (OpenVINO, GPU-accelerated when available). Only called
 * for segments the cheap motion gate already flagged, replacing Frigate's
 * object detection.
 */
export async function detectObjects(path: string): Promise<string[]> {
  return withSpan(tracer, "cameras.detectObjects", { kind: SpanKind.INTERNAL, attributes: { "camera.recording.path": path } }, async () => {
    const threshold = Number(process.env.CAMERA_DETECTION_CONFIDENCE ?? "0.4");
    const labels = new Set<string>();
    let request: ReturnType<Awaited<ReturnType<typeof compile>>["createInferRequest"]> | undefined;
    const input = new Float32Array(FRAME_BYTES); // reused: infer() is synchronous
    for await (const frame of extractFrames(path)) {
      if (!request) {
        compiledModel ??= compile();
        // A failed compile (model missing, bad LD_LIBRARY_PATH) must not poison every
        // later call with the same rejected promise forever — clear it so the next
        // segment retries from scratch instead of failing immediately forever after.
        const model = await compiledModel.catch((error) => {
          compiledModel = undefined;
          throw error;
        });
        request = model.createInferRequest();
      }
      const tensor = new ov.Tensor(ov.element.f32, [1, 3, INPUT_SIZE, INPUT_SIZE], toTensorData(frame, input));
      const output = Object.values(request.infer([tensor]))[0]!.getData() as Float32Array;
      for (const label of labelsAbove(output, threshold)) labels.add(label);
    }
    return [...labels];
  });
}
