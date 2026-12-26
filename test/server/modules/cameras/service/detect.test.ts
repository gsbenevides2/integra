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
let firstPixels: number[];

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
              infer: (inputs: { data: Float32Array }[]) => {
                inferCalls.push(inputs);
                firstPixels.push(inputs[0]!.data[0]!); // read now: the buffer is reused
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
  firstPixels = [];
});

const kill = mock(() => {});

const mockFfmpeg = (frames: number, exitCode = 0, stderr = "") =>
  spyOn(Bun, "spawn").mockImplementation((() => ({
    stdout: new Response(new Uint8Array(frames * FRAME_BYTES)).body,
    stderr: new Response(stderr).body,
    exited: Promise.resolve(exitCode),
    kill,
  })) as any);

test("detectObjects retries compiling the model after a failed attempt instead of staying stuck", async () => {
  compileShouldFail = true;
  kill.mockClear();
  const spawn = mockFfmpeg(1);
  inferOutputs = [output([])];
  await expect(S.detectObjects("/data/a.mp4")).rejects.toThrow("GPU indisponível");
  expect(kill).toHaveBeenCalledTimes(1); // ffmpeg is not left blocked on the pipe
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
  // an input option: it only skips decoding when it comes before -i
  expect((spawn.mock.calls[0]![0] as unknown as string[]).join(" ")).toContain("-skip_frame nokey -i /data/a.mp4");
  spawn.mockRestore();
});

test("detectObjects reassembles frames split across ffmpeg's output chunks", async () => {
  const bytes = new Uint8Array(2 * FRAME_BYTES);
  bytes.fill(255, FRAME_BYTES); // first frame black, second white
  const cuts = [0, 100, FRAME_BYTES + 7, 2 * FRAME_BYTES];
  const stdout = new ReadableStream({
    start(c) {
      for (let i = 1; i < cuts.length; i++) c.enqueue(bytes.slice(cuts[i - 1], cuts[i]));
      c.close();
    },
  });
  const spawn = spyOn(Bun, "spawn").mockImplementation((() => ({ stdout, stderr: new Response("").body, exited: Promise.resolve(0), kill })) as any);
  await S.detectObjects("/data/a.mp4");
  expect(firstPixels).toEqual([0, 1]);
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
