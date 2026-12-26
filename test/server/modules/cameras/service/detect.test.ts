import { beforeAll, beforeEach, expect, mock, spyOn, test } from "bun:test";

const INPUT_SIZE = 640;
const ANCHOR_COUNT = 8400;
const FRAME_BYTES = INPUT_SIZE * INPUT_SIZE * 3;

/** A zeroed [1, 84, 8400] output with a few class scores set, matching YOLOv8's own layout. */
function output(scores: { anchor: number; classIndex: number; score: number }[]) {
  const data = new Float32Array(84 * ANCHOR_COUNT);
  for (const { anchor, classIndex, score } of scores) data[(4 + classIndex) * ANCHOR_COUNT + anchor] = score;
  return data;
}

let S: typeof import("@server/modules/cameras/service/detect");
let readModelCalls = 0;
let compileModelCalls = 0;
let compileShouldFail = false;
let inferOutputs: Float32Array[];
let inferCalls: unknown[][];

beforeAll(async () => {
  mock.module("openvino-node", () => ({
    addon: {
      element: { f32: "f32" },
      Tensor: class {
        constructor(
          public type: string,
          public shape: number[],
          public data: Float32Array,
        ) {}
      },
      Core: class {
        async readModel(path: string) {
          readModelCalls++;
          return { path };
        }
        async compileModel() {
          compileModelCalls++;
          if (compileShouldFail) throw new Error("GPU indisponível");
          return {
            createInferRequest: () => ({
              infer: (inputs: unknown[]) => {
                inferCalls.push(inputs);
                return { predictions: { getData: () => inferOutputs.shift() ?? new Float32Array(84 * ANCHOR_COUNT) } };
              },
            }),
          };
        }
      },
    },
  }));
  S = await import("@server/modules/cameras/service/detect");
});
beforeEach(() => {
  inferOutputs = [];
  inferCalls = [];
});

const mockFfmpeg = (frames: number, exitCode = 0, stderr = "") =>
  spyOn(Bun, "spawn").mockImplementation((() => ({
    stdout: new Response(new Uint8Array(frames * FRAME_BYTES)).body,
    stderr: new Response(stderr).body,
    exited: Promise.resolve(exitCode),
  })) as any);

test("detectObjects retries compiling the model after a failed attempt instead of staying stuck", async () => {
  compileShouldFail = true;
  const spawn = mockFfmpeg(1);
  inferOutputs = [output([])];
  await expect(S.detectObjects("/data/a.mp4")).rejects.toThrow("GPU indisponível");
  compileShouldFail = false;
  expect(await S.detectObjects("/data/b.mp4")).toEqual([]);
  spawn.mockRestore();
});

test("detectObjects runs one inference per sampled frame and unions the labels found", async () => {
  const spawn = mockFfmpeg(2);
  inferOutputs = [
    output([{ anchor: 10, classIndex: 0, score: 0.9 }]), // person
    output([{ anchor: 20, classIndex: 2, score: 0.8 }]), // car
  ];
  const labels = await S.detectObjects("/data/a.mp4");
  expect(labels.sort()).toEqual(["car", "person"]);
  expect(inferCalls.length).toBe(2);
  spawn.mockRestore();
});

test("detectObjects ignores scores below the confidence threshold", async () => {
  process.env.CAMERA_DETECTION_CONFIDENCE = "0.5";
  const spawn = mockFfmpeg(1);
  inferOutputs = [output([{ anchor: 0, classIndex: 0, score: 0.3 }])];
  expect(await S.detectObjects("/data/a.mp4")).toEqual([]);
  delete process.env.CAMERA_DETECTION_CONFIDENCE;
  spawn.mockRestore();
});

test("detectObjects skips inference entirely when ffmpeg yields no frames", async () => {
  const spawn = mockFfmpeg(0);
  expect(await S.detectObjects("/data/a.mp4")).toEqual([]);
  expect(inferCalls.length).toBe(0);
  spawn.mockRestore();
});

test("detectObjects throws when ffmpeg's frame extraction fails", async () => {
  const spawn = mockFfmpeg(0, 1, "boom");
  await expect(S.detectObjects("/data/a.mp4")).rejects.toThrow("boom");
  spawn.mockRestore();
});

test("detectObjects compiles the model once and reuses it across calls", async () => {
  const spawn = mockFfmpeg(1);
  inferOutputs = [output([]), output([])];
  await S.detectObjects("/data/a.mp4");
  const [readBefore, compileBefore] = [readModelCalls, compileModelCalls];
  await S.detectObjects("/data/b.mp4");
  expect(readModelCalls).toBe(readBefore);
  expect(compileModelCalls).toBe(compileBefore);
  spawn.mockRestore();
});
