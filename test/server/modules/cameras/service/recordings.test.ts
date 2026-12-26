import {
  KEEP_RECORDINGS,
  prepareRecording,
  recordingJob,
  recordingPath,
  serveFile,
  splitMediaFrames,
  toMp4,
} from "@server/modules/cameras/service/recordings";

import { afterAll, expect, mock, spyOn, test } from "bun:test";

// A static import of devices.ts here would resolve (and bind its "@server/db")
// before any file's own mock.module("@server/db", ...) runs — it's the first
// thing evaluated in the whole test process. Dynamic + mocked, same as the
// other cameras test files, to not win that race with an unmocked @server/db.
mock.module("@server/db", () => ({ db: {} }));
const { CameraDeviceService } = await import("@server/modules/cameras/service/devices");

const frame = (type: number, header: number[], payload: number[]) => [0, 0, 1, type, ...header, ...payload];
const u32 = (n: number) => [n & 0xff, (n >> 8) & 0xff, 0, 0];

test("splitMediaFrames keeps video and A-law audio, skipping headers, info and junk", () => {
  const data = new Uint8Array([
    9, 9, // junk before the first frame
    ...frame(0xfc, [3, 12, 240, 135, 0, 0, 0, 0, ...u32(3)], [0xa, 0xb, 0xc]),
    ...frame(0xfa, [0x0e, 2, 2, 0], [0x55, 0x56]),
    ...frame(0xfa, [0x0a, 2, 1, 0], [0x77]), // other audio codec: dropped
    ...frame(0xf9, [1, 0, 1, 0], [0x88]),
    0, 0, 1, 0x99, // unknown marker
    ...frame(0xfd, u32(2), [0xd, 0xe]),
    ...frame(0xfc, [3, 25, 0, 0, 0, 0, 0, 0, ...u32(1)], [0xf]), // later key frame: fps kept
  ]);
  const { video, audio, format, fps } = splitMediaFrames(data);
  expect([...Buffer.concat(video)]).toEqual([0xa, 0xb, 0xc, 0xd, 0xe, 0xf]);
  expect([...Buffer.concat(audio)]).toEqual([0x55, 0x56]);
  expect({ format, fps }).toEqual({ format: "hevc", fps: 12 });

  // a key frame cut off at the end keeps what came before
  const cut = splitMediaFrames(new Uint8Array([...frame(0xfd, u32(1), [0xd]), 0, 0, 1, 0xfc, 3, 12, 0, 0, 0, 0]));
  expect([...Buffer.concat(cut.video)]).toEqual([0xd]);

  const h264 = splitMediaFrames(new Uint8Array(frame(0xfe, [2, 0, 0, 0, 0, 0, 0, 0, ...u32(1)], [1])));
  expect({ format: h264.format, fps: h264.fps }).toEqual({ format: "h264", fps: 15 });
});

let ffmpegExit = 0;
/** What the first `-i` file held when ffmpeg was called (the dir is removed afterwards). */
let videoInput: number[] = [];
const spawn = spyOn(Bun, "spawn").mockImplementation(((cmd: string[]) => {
  const input = Bun.file(cmd[cmd.indexOf("-i") + 1]!);
  const done = async () => {
    videoInput = [...new Uint8Array(await input.arrayBuffer())];
    if (ffmpegExit) return ffmpegExit;
    await Bun.write(cmd.at(-1)!, "mp4-bytes!");
    return 0;
  };
  return { exited: done(), stderr: new Response("bad input").body };
}) as any);
afterAll(() => spawn.mockRestore());

const tmp = (name: string) => `${process.env.TMPDIR ?? "/tmp"}/rec-test-${crypto.randomUUID()}-${name}`;

test("toMp4 runs ffmpeg with the audio when there is some, and reports its failure", async () => {
  spawn.mockClear();
  const out = tmp("a.mp4");
  await toMp4({ video: [Buffer.from([1]), Buffer.from([3])], audio: [Buffer.from([2])], format: "hevc", fps: 12 }, out);
  expect(videoInput).toEqual([1, 3]);
  expect(await Bun.file(out).text()).toBe("mp4-bytes!");
  let args = spawn.mock.calls[0]![0] as unknown as string[];
  expect(args).toEqual(expect.arrayContaining(["-framerate", "12", "-f", "hevc", "alaw", "aac", "hvc1", "+faststart", out]));

  await toMp4({ video: [Buffer.from([1])], audio: [], format: "h264", fps: 15 }, tmp("b.mp4"));
  args = spawn.mock.calls[1]![0] as unknown as string[];
  expect(args).not.toContain("alaw");
  expect(args).not.toContain("hvc1");

  ffmpegExit = 1;
  await expect(toMp4({ video: [Buffer.from([1])], audio: [], format: "hevc", fps: 12 }, tmp("c.mp4"))).rejects.toThrow(
    "Falha ao converter a gravação: bad input",
  );
  ffmpegExit = 0;
});

// the camera: download reports progress and resolves when `release` is called
const downloads: { name: string; begin: string; end: string }[] = [];
let release = () => {};
let downloadFails = false;
const session = spyOn(CameraDeviceService, "session").mockImplementation((async (id: string, _span: string, _now: number, fn: any) => {
  if (id === "nope") return null;
  return fn(
    {
      download: async (file: { name: string; begin: string; end: string }, onProgress: (n: number) => void) => {
        downloads.push(file);
        onProgress(4);
        await new Promise<void>((r) => (release = r));
        if (downloadFails) throw new Error("DVRIP timeout");
        onProgress(8);
        return Buffer.from(frame(0xfd, u32(1), [1]));
      },
    },
    { name: "frente", host: "h" },
  );
}) as any);
afterAll(() => session.mockRestore());

const file = (h: number) => `/idea0/2026-12-13/001/${String(h).padStart(2, "0")}.00.00-${String(h).padStart(2, "0")}.05.00[R][@1][0].h264`;
const until = async (check: () => boolean) => {
  for (let i = 0; i < 200 && !check(); i++) await Bun.sleep(2);
  expect(check()).toBe(true);
};

test("a prepared recording downloads in the background with progress, one at a time per camera", async () => {
  expect(recordingJob("c1", file(0))).toBeNull();
  expect(prepareRecording("c1", file(0), 8)).toEqual({ status: "queued", received: 0, total: 8 });
  expect(prepareRecording("c1", file(1), 8).status).toBe("queued"); // waits for the first
  await until(() => recordingJob("c1", file(0))?.received === 4);
  expect(recordingJob("c1", file(0))!.status).toBe("downloading");
  expect(downloads).toEqual([{ name: file(0), begin: "2026-12-13 00:00:00", end: "2026-12-13 00:05:00" }]);
  expect(recordingJob("c1", file(1))!.status).toBe("queued");
  expect(prepareRecording("c1", file(0), 8).status).toBe("downloading"); // asking again reuses it

  release();
  await until(() => recordingJob("c1", file(0))?.status === "ready");
  expect(recordingJob("c1", file(0))).toEqual({ status: "ready", received: 8, total: 8 });
  expect(await Bun.file(recordingPath("c1", file(0))!).text()).toBe("mp4-bytes!");
  expect(recordingPath("c1", file(5))).toBeNull();

  // the second one starts once the first is done; a failure can be retried
  await until(() => downloads.length === 2);
  downloadFails = true;
  release();
  await until(() => recordingJob("c1", file(1))?.status === "error");
  expect(recordingJob("c1", file(1))!.error).toBe("DVRIP timeout");
  downloadFails = false;
  expect(prepareRecording("c1", file(1), 8).status).toBe("queued");
  await until(() => downloads.length === 3);
  release();
  await until(() => recordingJob("c1", file(1))?.status === "ready");

  // a name the regex rejects fails its job without blocking the camera's queue
  prepareRecording("c3", "/bad", 8);
  await until(() => recordingJob("c3", "/bad")?.status === "error");
  expect(recordingJob("c3", "/bad")!.error).toBe("Nome de gravação inválido: /bad");

  prepareRecording("nope", file(0), 8);
  await until(() => recordingJob("nope", file(0))?.status === "error");
  expect(recordingJob("nope", file(0))!.error).toBe("Câmera não encontrada");
});

test(`only the ${KEEP_RECORDINGS} most recently used files are kept`, async () => {
  const paths: string[] = [];
  for (let h = 10; h < 10 + KEEP_RECORDINGS + 2; h++) {
    prepareRecording("c2", file(h), 8);
    await until(() => downloads.at(-1)?.name === file(h));
    release();
    await until(() => recordingJob("c2", file(h))?.status === "ready");
    paths.push(recordingPath("c2", file(h))!);
  }
  await until(() => recordingJob("c2", file(10)) === null);
  expect(await Bun.file(paths[0]!).exists()).toBe(false);
  expect(recordingPath("c2", file(10 + KEEP_RECORDINGS + 1))).not.toBeNull();
});

test("serveFile answers ranges with 206, the whole file with 200, and bad ranges with 416", async () => {
  const path = tmp("serve.bin");
  await Bun.write(path, "0123456789");
  const headers = { "content-type": "video/mp4" };
  const whole = await serveFile(path, null, headers);
  expect(whole.status).toBe(200);
  expect(whole.headers.get("accept-ranges")).toBe("bytes");
  expect(await whole.text()).toBe("0123456789");
  expect((await serveFile(path, "items=1-2", headers)).status).toBe(200);
  expect((await serveFile(path, "bytes=-", headers)).status).toBe(200);

  const part = await serveFile(path, "bytes=2-4", headers);
  expect(part.status).toBe(206);
  expect(part.headers.get("content-range")).toBe("bytes 2-4/10");
  expect(await part.text()).toBe("234");
  expect(await (await serveFile(path, "bytes=7-", headers)).text()).toBe("789");
  expect(await (await serveFile(path, "bytes=-3", headers)).text()).toBe("789");
  expect(await (await serveFile(path, "bytes=8-99", headers)).text()).toBe("89");
  expect((await serveFile(path, "bytes=20-", headers)).status).toBe(416);
  expect((await serveFile(path, "bytes=5-2", headers)).status).toBe(416);
});
