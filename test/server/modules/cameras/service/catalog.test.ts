import { mkdir, rm as realRm, utimes } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterAll, beforeAll, beforeEach, expect, mock, spyOn, test } from "bun:test";

import { createFakeDb } from "../../../../helpers/tplink-db";

const fake = createFakeDb();
let S: typeof import("@server/modules/cameras/service/catalog");
let CameraDeviceService: typeof import("@server/modules/cameras/service/devices").CameraDeviceService;
let storageDir: string;

let statfsImpl: () => Promise<{ blocks: number; bavail: number }>;

/** Paths whose ffprobe scene-change pass should report motion. */
let motionPaths: Set<string>;
let detectObjectsImpl: (path: string) => Promise<string[]>;
let ffprobeFails: boolean;

beforeAll(async () => {
  storageDir = join(tmpdir(), `camera-catalog-test-${crypto.randomUUID()}`);
  process.env.CAMERA_STORAGE_DIR = storageDir;
  mock.module("@server/db", () => ({ db: fake.db }));
  const realFs = await import("node:fs/promises");
  mock.module("node:fs/promises", () => ({ ...realFs, statfs: () => statfsImpl() }));
  mock.module("@server/modules/cameras/service/detect", () => ({ detectObjects: (path: string) => detectObjectsImpl(path) }));
  spyOn(Bun, "spawn").mockImplementation(((cmd: string[]) => {
    if (ffprobeFails) return { stdout: new Response("").body, stderr: new Response("boom").body, exited: Promise.resolve(1) };
    const movieArg = cmd[6] ?? "";
    const path = /^movie=(.*),select=/.exec(movieArg)?.[1] ?? "";
    return { stdout: new Response(motionPaths.has(path) ? "1.0\n" : "").body, stderr: new Response("").body, exited: Promise.resolve(0) };
  }) as any);
  S = await import("@server/modules/cameras/service/catalog");
  ({ CameraDeviceService } = await import("@server/modules/cameras/service/devices"));
});
afterAll(async () => {
  mock.restore();
  delete process.env.CAMERA_STORAGE_DIR;
  await realRm(storageDir, { recursive: true, force: true });
});
beforeEach(() => {
  fake.reset();
  statfsImpl = async () => ({ blocks: 100, bavail: 50 }); // 50% used: well under any threshold
  motionPaths = new Set();
  detectObjectsImpl = async () => [];
  ffprobeFails = false;
});

const deviceDir = (id: string) => join(storageDir, id);
const writeSegment = async (id: string, name: string) => {
  const dir = deviceDir(id);
  await mkdir(dir, { recursive: true });
  await Bun.write(join(dir, name), "mp4-bytes!");
};

test("catalogDeviceSegments catalogs finished segments, skipping the one still being written", async () => {
  await writeSegment("c1", "20260101_000000.mp4");
  await writeSegment("c1", "20260101_000500.mp4"); // newest: still being written by ffmpeg, skipped
  await utimes(join(deviceDir("c1"), "20260101_000000.mp4"), new Date("2026-01-01T00:05:02Z"), new Date("2026-01-01T00:05:02Z"));
  motionPaths.add(join(deviceDir("c1"), "20260101_000000.mp4"));
  detectObjectsImpl = async () => ["person"];
  fake.queue([]); // nothing catalogued yet
  const result = await S.catalogDeviceSegments("c1");
  expect(result).toEqual({ cataloged: 1, skipped: 0 });
  const [insert] = fake.calls.filter((c) => c.method === "values").map((c) => c.args[0] as any);
  expect(insert).toMatchObject({ deviceId: "c1", file: "20260101_000000.mp4", hasMotion: true, labels: ["person"] });
  expect(insert.begin.toISOString()).toBe("2026-01-01T00:00:00.000Z");
  expect(insert.end.toISOString()).toBe("2026-01-01T00:05:02.000Z"); // the file's last write, whatever the segment length
});

test("catalogDeviceSegments skips files already catalogued and files without motion get no labels", async () => {
  await writeSegment("c2", "20260101_000000.mp4");
  await writeSegment("c2", "20260101_000500.mp4");
  await writeSegment("c2", "20260101_001000.mp4"); // newest: skipped
  fake.queue([{ file: "20260101_000000.mp4" }]); // already catalogued
  const result = await S.catalogDeviceSegments("c2");
  expect(result).toEqual({ cataloged: 1, skipped: 0 });
  const [insert] = fake.calls.filter((c) => c.method === "values").map((c) => c.args[0] as any);
  expect(insert).toMatchObject({ file: "20260101_000500.mp4", hasMotion: false, labels: [] });
});

test("catalogDeviceSegments counts a failure (bad db insert) as skipped and keeps going", async () => {
  await writeSegment("c7", "20260101_000000.mp4");
  await writeSegment("c7", "20260101_000500.mp4");
  fake.queue([], new Error("db down")); // "already catalogued" select ok, then the insert itself fails
  const result = await S.catalogDeviceSegments("c7");
  expect(result).toEqual({ cataloged: 0, skipped: 1 });
});

test("catalogDeviceSegments still catalogs a segment whose detection failed (bad ffprobe exit), with no motion/labels", async () => {
  ffprobeFails = true;
  await writeSegment("c3", "20260101_000000.mp4");
  await writeSegment("c3", "20260101_000500.mp4");
  fake.queue([]);
  const result = await S.catalogDeviceSegments("c3");
  expect(result).toEqual({ cataloged: 1, skipped: 0 });
  const [insert] = fake.calls.filter((c) => c.method === "values").map((c) => c.args[0] as any);
  expect(insert).toMatchObject({ file: "20260101_000000.mp4", hasMotion: false, labels: [] });
});

test("catalogDeviceSegments returns zero when no recorder has written anything for the camera yet", async () => {
  expect(await S.catalogDeviceSegments("never-recorded")).toEqual({ cataloged: 0, skipped: 0 });
});

test("catalogAllSegments catalogs every registered camera and enforces retention", async () => {
  const list = spyOn(CameraDeviceService, "list").mockResolvedValue([{ id: "c4" }, { id: "c5" }] as any);
  await writeSegment("c4", "20260101_000000.mp4");
  await writeSegment("c4", "20260101_000500.mp4");
  await writeSegment("c5", "20260101_000000.mp4");
  await writeSegment("c5", "20260101_000500.mp4");
  fake.queue([], []); // neither camera has anything catalogued yet
  await S.catalogAllSegments();
  const inserts = fake.calls.filter((c) => c.method === "values");
  expect(inserts.length).toBe(2);
  list.mockRestore();
});

test("catalogAllSegments logs and moves on when one camera's catalog query fails", async () => {
  const list = spyOn(CameraDeviceService, "list").mockResolvedValue([{ id: "c6" }] as any);
  await writeSegment("c6", "20260101_000000.mp4");
  await writeSegment("c6", "20260101_000500.mp4");
  fake.queue(new Error("boom")); // the "already catalogued" select blows up
  await expect(S.catalogAllSegments()).resolves.toBeUndefined();
  list.mockRestore();
});

test("enforceRetention does nothing when the storage directory does not exist yet", async () => {
  statfsImpl = () => Promise.reject(new Error("ENOENT"));
  await expect(S.enforceRetention()).resolves.toBeUndefined();
});

test("enforceRetention deletes the oldest recordings until usage drops below the threshold", async () => {
  const path = join(storageDir, "old.mp4");
  await Bun.write(path, "x");
  let calls = 0;
  statfsImpl = async () => (++calls === 1 ? { blocks: 100, bavail: 5 } : { blocks: 100, bavail: 50 }); // 95% then 50%
  fake.queue([{ deviceId: "c1", file: "20260101_000000.mp4", path }]);
  await S.enforceRetention();
  expect(await Bun.file(path).exists()).toBe(false);
  expect(fake.calls.some((c) => c.method === "delete")).toBe(true);
});

test("enforceRetention stops if the disk is full of something else (nothing left in the catalog)", async () => {
  statfsImpl = async () => ({ blocks: 100, bavail: 1 }); // 99% used, stays that way
  fake.queue([]); // no rows to prune
  await expect(S.enforceRetention()).resolves.toBeUndefined();
});

test("catalogSummary reports the count and size for a camera, defaulting to zero", async () => {
  fake.queue([{ count: 2, sizeKiB: 50 }]);
  expect(await S.catalogSummary("c1")).toEqual({ count: 2, sizeKiB: 50 });
  fake.queue([]);
  expect(await S.catalogSummary("c1")).toEqual({ count: 0, sizeKiB: 0 });
});
