/**
 * Downloads the YOLOv8n ONNX model used for camera motion-clip object
 * detection (person/car/animal...). Not committed (~13 MB): run this once
 * locally, and the Docker build runs it too.
 *
 *   bun run camera:model
 *
 * Mirror, not the Ultralytics release itself (which ships .pt weights, not
 * .onnx): https://huggingface.co/Kalray/yolov8 (Apache-2.0 upstream code;
 * Ultralytics' own YOLOv8 weights are AGPL-3.0 — fine for this personal,
 * non-redistributed home server, but swap the model if that ever changes).
 */
import { mkdir, rename } from "node:fs/promises";
import { dirname } from "node:path";

const MODEL_URL = "https://huggingface.co/Kalray/yolov8/resolve/main/yolov8n.onnx";
const OUTPUT = "models/yolov8n.onnx";
// Written here first, then renamed into place: a crash or killed build mid-download
// must never leave a partial file where OUTPUT's own exists() check would find it.
const PARTIAL = `${OUTPUT}.partial`;

if ((await Bun.file(OUTPUT).exists()) && !process.argv.includes("--force")) {
  console.log(`${OUTPUT} already exists (use --force to download again)`);
} else {
  console.log(`Downloading ${MODEL_URL}...`);
  const response = await fetch(MODEL_URL);
  if (!response.ok) throw new Error(`Download failed: ${response.status}`);
  await mkdir(dirname(OUTPUT), { recursive: true });
  await Bun.write(PARTIAL, response);
  await rename(PARTIAL, OUTPUT);
  console.log(`Wrote ${OUTPUT}`);
}
