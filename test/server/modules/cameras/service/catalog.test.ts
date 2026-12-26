import { mkdtemp, rm as realRm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterAll, afterEach, beforeAll, beforeEach, expect, mock, spyOn, test } from "bun:test";

import { createFakeDb } from "../../../../helpers/tplink-db";

const fake = createFakeDb();
let S: typeof import("@server/modules/cameras/service/catalog");
let CameraDeviceService: typeof import("@server/modules/cameras/service/devices").CameraDeviceService;
let storageDir: string;

let statfsImpl: () => Promise<{ blocks: number; bavail: number }>;

beforeAll(async () => {
  storageDir = await mkdtemp(join(tmpdir(), "camera-catalog-test-"));
  process.env.CAMERA_STORAGE_DIR = storageDir;
  mock.module("@server/db", () => ({ db: fake.db }));
  const realFs = await import("node:fs/promises");
  mock.module("node:fs/promises", () => ({ ...realFs, statfs: () => statfsImpl() }));
  S = await import("@server/modules/cameras/service/catalog");
  ({ CameraDeviceService } = await import("@server/modules/cameras/service/devices"));
  spyOn(CameraDeviceService, "session").mockImplementation((async (id: string, _s: string, _n: number, fn: any) => {
    if (id === "nope") return null;
    return fn(client, { name: "frente", host: "h" });
  }) as any);
});
afterAll(async () => {
  mock.restore();
  delete process.env.CAMERA_STORAGE_DIR;
  await realRm(storageDir, { recursive: true, force: true });
});
beforeEach(() => {
  // Re-asserted per test: another cameras test file's own mock.module("@server/db", ...)
  // can interleave with this one's, racing for which fake backs the shared "@server/db".
  mock.module("@server/db", () => ({ db: fake.db }));
  fake.reset();
  statfsImpl = async () => ({ blocks: 100, bavail: 50 }); // 50% used: well under any threshold
});

const frame = (type: number, header: number[], payload: number[]) => [0, 0, 1, type, ...header, ...payload];
const u32 = (n: number) => [n & 0xff, (n >> 8) & 0xff, 0, 0];
const rawRecording = Buffer.from(frame(0xfd, u32(1), [1]));

const spawn = spyOn(Bun, "spawn").mockImplementation(((cmd: string[]) => ({
  exited: Bun.write(cmd.at(-1)!, "mp4-bytes!").then(() => 0),
  stderr: new Response("").body,
})) as any);
afterAll(() => spawn.mockRestore());

const DATE = "2026-01-01";
const regular = `/idea0/${DATE}/001/00.00.00-00.05.00[R][@1][0].h264`;
const motion = `/idea0/${DATE}/001/00.05.00-00.10.00[M][@2][0].h264`;
const page = (files: string[], date = DATE) => ({
  Ret: 100,
  OPFileQuery: files.map((f, i) => ({ BeginTime: `${date} 00:0${i}:00`, EndTime: `${date} 00:0${i + 5}:00`, FileLength: "400", FileName: f })),
});

let pages: unknown[] = [];
let downloads = 0;
let downloadFails = false;
const client = {
  command: async () => pages.shift() ?? { Ret: 100, OPFileQuery: [] },
  download: async () => {
    downloads++;
    if (downloadFails) throw new Error("DVRIP timeout");
    return rawRecording;
  },
};
afterEach(() => {
  pages = [];
  downloads = 0;
  downloadFails = false;
});

test("mirrorCameraDay downloads only recordings not already in the catalog, tagging motion from the file name", async () => {
  pages = [page([regular, motion])];
  fake.queue([]); // nothing mirrored yet
  const result = await S.mirrorCameraDay("c1", "2026-01-01");
  expect(result).toEqual({ mirrored: 2, skipped: 0 });
  expect(downloads).toBe(2);
  const inserts = fake.calls.filter((c) => c.method === "values").map((c) => c.args[0] as any);
  expect(inserts.map((v) => ({ file: v.file, hasMotion: v.hasMotion }))).toEqual([
    { file: regular, hasMotion: false },
    { file: motion, hasMotion: true },
  ]);
});

test("mirrorCameraDay skips files already mirrored and counts a download failure as skipped", async () => {
  pages = [page([regular, motion])];
  fake.queue([{ file: regular }]); // already mirrored
  downloadFails = true;
  const result = await S.mirrorCameraDay("c1", "2026-01-01");
  expect(result).toEqual({ mirrored: 0, skipped: 1 });
  expect(downloads).toBe(1); // only the motion file was attempted
});

test("mirrorCameraDay returns zero for a camera that no longer exists", async () => {
  expect(await S.mirrorCameraDay("nope", "2026-01-01")).toEqual({ mirrored: 0, skipped: 0 });
});

test("mirrorAllRecordings mirrors every registered camera and enforces retention", async () => {
  const list = spyOn(CameraDeviceService, "list").mockResolvedValue([{ id: "c1" }, { id: "c2" }] as any);
  const today = new Date().toISOString().slice(0, 10);
  // an empty page between the two terminates camera 1's pagination loop before it reaches camera 2's data
  pages = [page([`/idea0/${today}/001/a[R][@1][0].h264`], today), { Ret: 100, OPFileQuery: [] }, page([`/idea0/${today}/001/b[R][@2][0].h264`], today)];
  fake.queue([], []); // neither camera has anything mirrored yet
  await S.mirrorAllRecordings();
  expect(downloads).toBe(2);
  list.mockRestore();
});

test("mirrorAllRecordings logs and moves on when one camera's listing fails", async () => {
  const list = spyOn(CameraDeviceService, "list").mockResolvedValue([{ id: "c1" }] as any);
  const session = spyOn(CameraDeviceService, "session").mockRejectedValueOnce(new Error("DVRIP timeout"));
  await expect(S.mirrorAllRecordings()).resolves.toBeUndefined();
  expect(downloads).toBe(0);
  list.mockRestore();
  session.mockRestore();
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
  fake.queue([{ deviceId: "c1", file: regular, path }]);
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
