import { readdir, rm, utimes, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeAll, expect, mock, spyOn, test } from "bun:test";

let S: typeof import("@server/modules/cameras/service/recorder");
let CameraDeviceService: typeof import("@server/modules/cameras/service/devices").CameraDeviceService;
let spawnCalls: string[][] = [];
let spawned: { exitCode: number | null; kill: ReturnType<typeof mock> }[] = [];
let ensureGo2rtcCalls = 0;
let storageDir: string;

beforeAll(async () => {
  storageDir = join(tmpdir(), `camera-recorder-test-${crypto.randomUUID()}`);
  mock.module("@server/modules/cameras/service/live", () => ({
    ensureGo2rtc: async () => void ensureGo2rtcCalls++,
    RTSP_PORT: "18554",
  }));
  mock.module("@server/modules/cameras/service/catalog", () => ({ storageDir: () => storageDir }));
  spyOn(Bun, "spawn").mockImplementation(((cmd: string[]) => {
    spawnCalls.push(cmd);
    const proc = { exitCode: null, kill: mock(() => {}) };
    spawned.push(proc);
    return proc;
  }) as any);
  S = await import("@server/modules/cameras/service/recorder");
  ({ CameraDeviceService } = await import("@server/modules/cameras/service/devices"));
});
afterEach(() => {
  spawnCalls = [];
  spawned = [];
  ensureGo2rtcCalls = 0;
  S.stopRecorders();
});

test("ensureRecorders starts go2rtc and one ffmpeg per camera, into its own directory", async () => {
  const list = spyOn(CameraDeviceService, "list").mockResolvedValue([{ id: "c1", name: "Câmera Frente" }] as any);
  await S.ensureRecorders();
  expect(ensureGo2rtcCalls).toBe(1);
  expect(spawnCalls.length).toBe(1);
  const cmd = spawnCalls[0]!;
  expect(cmd[0]).toBe("ffmpeg");
  expect(cmd).toContain("rtsp://127.0.0.1:18554/C%C3%A2mera%20Frente");
  expect(cmd.at(-1)).toBe(join(storageDir, "c1", "%Y%m%d_%H%M%S.mp4"));
  expect(await readdir(join(storageDir, "c1"))).toEqual([]); // directory created, ready for ffmpeg to write into
  list.mockRestore();
});

test("ensureRecorders does not restart an already-running recorder", async () => {
  const list = spyOn(CameraDeviceService, "list").mockResolvedValue([{ id: "c1", name: "frente" }] as any);
  await S.ensureRecorders();
  await S.ensureRecorders();
  expect(spawnCalls.length).toBe(1);
  list.mockRestore();
});

test("ensureRecorders restarts a recorder whose ffmpeg already exited", async () => {
  const list = spyOn(CameraDeviceService, "list").mockResolvedValue([{ id: "c1", name: "frente" }] as any);
  await S.ensureRecorders();
  spawned[0]!.exitCode = 1; // camera hiccup, go2rtc restart, whatever killed it
  await S.ensureRecorders();
  expect(spawnCalls.length).toBe(2);
  list.mockRestore();
});

test("ensureRecorders restarts a recorder stuck without exiting (stale segment)", async () => {
  const list = spyOn(CameraDeviceService, "list").mockResolvedValue([{ id: "c1", name: "frente" }] as any);
  await S.ensureRecorders();
  const dir = join(storageDir, "c1");
  const stalePath = join(dir, "20260101_000000.mp4");
  await writeFile(stalePath, "stale");
  const old = new Date(Date.now() - 999_999_999);
  await utimes(stalePath, old, old);
  await S.ensureRecorders();
  expect(spawned[0]!.kill).toHaveBeenCalled();
  expect(spawnCalls.length).toBe(2);
  list.mockRestore();
});

test("ensureRecorders treats an unreadable directory as not stale (leaves a running recorder alone)", async () => {
  const list = spyOn(CameraDeviceService, "list").mockResolvedValue([{ id: "c1", name: "frente" }] as any);
  await S.ensureRecorders();
  await rm(join(storageDir, "c1"), { recursive: true, force: true }); // removed from under it
  await S.ensureRecorders();
  expect(spawned[0]!.kill).not.toHaveBeenCalled();
  expect(spawnCalls.length).toBe(1);
  list.mockRestore();
});

test("ensureRecorders logs and moves on when starting a camera's recorder fails", async () => {
  const list = spyOn(CameraDeviceService, "list").mockResolvedValue([{ id: "c1", name: "frente" }] as any);
  const mkdirSpy = spyOn(await import("node:fs/promises"), "mkdir").mockRejectedValueOnce(new Error("disk full"));
  await expect(S.ensureRecorders()).resolves.toBeUndefined();
  expect(spawnCalls.length).toBe(0);
  mkdirSpy.mockRestore();
  list.mockRestore();
});

test("ensureRecorders kills the recorder of a camera that was removed", async () => {
  const list = spyOn(CameraDeviceService, "list").mockResolvedValue([{ id: "c1", name: "frente" }] as any);
  await S.ensureRecorders();
  const kill = spawned[0]!.kill;
  list.mockResolvedValue([]);
  await S.ensureRecorders();
  expect(kill).toHaveBeenCalled();
  list.mockRestore();
});
