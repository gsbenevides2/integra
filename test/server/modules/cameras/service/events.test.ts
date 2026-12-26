import { afterAll, beforeAll, beforeEach, expect, mock, spyOn, test } from "bun:test";

import { createFakeDb } from "../../../../helpers/tplink-db";

const fake = createFakeDb();
let S: typeof import("@server/modules/cameras/service/events");
let spawnCalls: string[][] = [];
let spawnResult: { stdout: ReadableStream; stderr: ReadableStream; exited: Promise<number> };

beforeAll(async () => {
  mock.module("@server/db", () => ({ db: fake.db }));
  spyOn(Bun, "spawn").mockImplementation(((cmd: string[]) => {
    spawnCalls.push(cmd);
    return spawnResult;
  }) as any);
  S = await import("@server/modules/cameras/service/events");
});
afterAll(() => mock.restore());
beforeEach(() => {
  fake.reset();
  spawnCalls = [];
  spawnResult = {
    stdout: new Response(new Uint8Array([1, 2, 3])).body!,
    stderr: new Response("").body!,
    exited: Promise.resolve(0),
  };
});

const row = (file: string, begin: number, end: number, hasMotion = true, labels: string[] = []) => ({
  deviceId: "d1",
  file,
  begin: new Date(begin * 1000),
  end: new Date(end * 1000),
  sizeKiB: 1,
  hasMotion,
  labels,
  path: `/data/${file}.mp4`,
  downloadedAt: new Date(),
});

test("recordingsSummary groups recordings into local days and hours, newest day first", async () => {
  fake.queue([
    { begin: new Date("2020-01-05T10:30:00Z") },
    { begin: new Date("2020-01-05T10:45:00Z") },
    { begin: new Date("2020-01-04T23:00:00Z") },
  ]);
  const summary = await S.recordingsSummary("d1", "UTC");
  expect(summary).toEqual([
    { day: "2020-01-05", hours: ["10"] },
    { day: "2020-01-04", hours: ["23"] },
  ]);
});

test("motionBuckets returns hasMotion recordings overlapping the range, oldest first", async () => {
  fake.queue([{ begin: new Date(1000 * 1000), end: new Date(1010 * 1000) }]);
  const buckets = await S.motionBuckets("d1", 500, 2000);
  expect(buckets).toEqual([{ start_time: 1000, end_time: 1010 }]);
});

test("listEvents pages the hasMotion recordings newest first", async () => {
  fake.queue([row("b", 200, 210), row("a", 100, 110)]);
  const events = await S.listEvents("d1", { limit: 30, before: 300, after: 50 });
  expect(events).toEqual([
    { file: "b", begin: 200, end: 210, labels: [] },
    { file: "a", begin: 100, end: 110, labels: [] },
  ]);
});

test("listEvents without before/after still pages normally", async () => {
  fake.queue([row("a", 100, 110, true, ["person"])]);
  const events = await S.listEvents("d1", { limit: 10 });
  expect(events).toEqual([{ file: "a", begin: 100, end: 110, labels: ["person"] }]);
});

test("recordingPath returns the mirrored path, or null when the file isn't catalogued", async () => {
  fake.queue([{ path: "/data/a.mp4" }]);
  expect(await S.recordingPath("d1", "a")).toBe("/data/a.mp4");

  fake.queue([]);
  expect(await S.recordingPath("d1", "missing")).toBeNull();
});

test("recordingAt returns the recording covering an instant, or null", async () => {
  fake.queue([row("a", 100, 110)]);
  expect(await S.recordingAt("d1", 105)).toEqual({ file: "a", begin: 100, end: 110, labels: [] });

  fake.queue([]);
  expect(await S.recordingAt("d1", 500)).toBeNull();
});

test("nextRecording returns the next recording after an instant, or null", async () => {
  fake.queue([row("b", 200, 210)]);
  expect(await S.nextRecording("d1", 110)).toEqual({ file: "b", begin: 200, end: 210, labels: [] });

  fake.queue([]);
  expect(await S.nextRecording("d1", 900)).toBeNull();
});

test("recordingThumbnail extracts a single frame with ffmpeg", async () => {
  const jpeg = await S.recordingThumbnail("/data/a.mp4");
  expect(spawnCalls[0]).toEqual(["ffmpeg", "-v", "error", "-y", "-i", "/data/a.mp4", "-vframes", "1", "-f", "image2pipe", "-vcodec", "mjpeg", "-"]);
  expect([...jpeg]).toEqual([1, 2, 3]);
});

test("recordingThumbnail throws with ffmpeg's stderr when it fails", async () => {
  spawnResult = { stdout: new Response("").body!, stderr: new Response("boom").body!, exited: Promise.resolve(1) };
  await expect(S.recordingThumbnail("/data/a.mp4")).rejects.toThrow("Falha ao gerar miniatura: boom");
});
