import { DvripError, MSG } from "@server/modules/cameras/service/dvrip";
import * as frigate from "@server/modules/frigate/service/frigate";

import { afterAll, beforeAll, beforeEach, expect, mock, spyOn, test } from "bun:test";

import { createFakeDb } from "../../../../helpers/tplink-db";

const fake = createFakeDb();
let CameraDeviceService: typeof import("@server/modules/cameras/service/devices").CameraDeviceService;
let applyCameraSettings: typeof import("@server/modules/cameras/service/settings").applyCameraSettings;
let captureThumbnail: typeof import("@server/modules/cameras/service/settings").captureThumbnail;
let changePreset: typeof import("@server/modules/cameras/service/settings").changePreset;
let continuousPtz: typeof import("@server/modules/cameras/service/settings").continuousPtz;
let formatStorage: typeof import("@server/modules/cameras/service/settings").formatStorage;
let gotoPreset: typeof import("@server/modules/cameras/service/settings").gotoPreset;
let listPresets: typeof import("@server/modules/cameras/service/settings").listPresets;
let listRecordings: typeof import("@server/modules/cameras/service/settings").listRecordings;
let presetThumbnail: typeof import("@server/modules/cameras/service/settings").presetThumbnail;
let rebootCamera: typeof import("@server/modules/cameras/service/settings").rebootCamera;
let session: ReturnType<typeof spyOn>;
const snapshot = spyOn(frigate, "cameraSnapshot").mockResolvedValue(new Uint8Array([0xff, 0xd8]));
afterAll(() => snapshot.mockRestore());

// Deferred to beforeAll, after mock.module("@server/db", ...): a static top-level
// import of devices.ts here would resolve (and bind its @server/db) before that
// mock existed, racing with other cameras test files' own mock of the same module.
beforeAll(async () => {
  mock.module("@server/db", () => ({ db: fake.db }));
  ({ CameraDeviceService } = await import("@server/modules/cameras/service/devices"));
  ({
    applyCameraSettings,
    captureThumbnail,
    changePreset,
    continuousPtz,
    formatStorage,
    gotoPreset,
    listPresets,
    listRecordings,
    presetThumbnail,
    rebootCamera,
  } = await import("@server/modules/cameras/service/settings"));
  session = spyOn(CameraDeviceService, "session").mockImplementation((async (_id: string, _span: string, _now: number, fn: any) =>
    fn(client, { name: "frente", host: "h" })) as any);
});
afterAll(() => session.mockRestore());

// a camera in memory: getConfig/setConfig on `configs`, commands recorded
let configs: Record<string, unknown>;
let commands: { msgId: number; name: string; body: any }[];
let onCommand: (msgId: number, name: string, body: any) => Record<string, unknown>;
let rebootCalls = 0;
const client = {
  request: async () => ({}),
  getConfig: async (name: string) => {
    if (!(name in configs)) throw new DvripError(`${name}: Ret 607`, 607);
    return structuredClone(configs[name]);
  },
  setConfig: async (name: string, value: unknown) => void (configs[name] = value),
  command: async (msgId: number, name: string, body: any) => {
    commands.push({ msgId, name, body });
    return onCommand(msgId, name, body);
  },
  download: async () => Buffer.alloc(0),
  reboot: async () => void rebootCalls++,
};

const record = () => ({
  RecordMode: "ConfigRecord",
  TimeSection: Array.from({ length: 7 }, () => ["1 08:00:00-18:00:00", "1 20:00:00-22:00:00"]),
  Mask: Array.from({ length: 7 }, () => ["0x00000001", "0x00000002"]),
  PreRecord: 5,
});

beforeEach(() => {
  fake.reset();
  commands = [];
  onCommand = () => ({});
  rebootCalls = 0;
  configs = {
    "Camera.Param": [{ DayNightColor: "0x00000003", PictureFlip: "0x00000001", PictureMirror: "0x00000000", Other: 1 }],
    "AVEnc.VideoColor": [[{ VideoColorParam: { Brightness: 50, Contrast: 50, Saturation: 50, Hue: 50 } }, { VideoColorParam: { Brightness: 1 } }]],
    "Detect.MotionDetect": [{ Enable: false, Level: 3, Region: [1] }],
    Record: [record()],
    "Uart.PTZPreset": [[{ Id: 1, PresetName: "Frente" }, { Id: 3, PresetName: "Portão" }]],
  };
});

test("applyCameraSettings writes only the fields sent and keeps the rest", async () => {
  expect(await applyCameraSettings("c1", {})).toEqual({ applied: [], skipped: [] });

  const result = await applyCameraSettings("c1", {
    dayNight: "bw",
    flip: false,
    mirror: true,
    brightness: 70,
    motionDetection: true,
    motionLevel: 5,
    recordMode: "motion",
  });
  expect(result).toEqual({ applied: ["Camera.Param", "AVEnc.VideoColor", "Detect.MotionDetect", "Record"], skipped: [] });
  expect(configs["Camera.Param"]).toEqual([{ DayNightColor: "0x00000002", PictureFlip: "0x00000000", PictureMirror: "0x00000001", Other: 1 }]);
  expect(configs["AVEnc.VideoColor"]).toEqual([
    [{ VideoColorParam: { Brightness: 70, Contrast: 50, Saturation: 50, Hue: 50 } }, { VideoColorParam: { Brightness: 1 } }],
  ]);
  expect(configs["Detect.MotionDetect"]).toEqual([{ Enable: true, Level: 5, Region: [1] }]);
  const rec = (configs.Record as ReturnType<typeof record>[])[0]!;
  expect(rec.TimeSection.every((d) => d[0] === "1 00:00:00-24:00:00" && d[1] === "0 00:00:00-24:00:00")).toBe(true);
  expect(rec.Mask.every((m) => m[0] === "0x00000006" && m[1] === "0x00000002")).toBe(true);
  expect(rec.PreRecord).toBe(5);

  await applyCameraSettings("c1", { dayNight: "color", contrast: 10, saturation: 20, motionDetection: false, recordMode: "always" });
  expect((configs["Camera.Param"] as any)[0].DayNightColor).toBe("0x00000000");
  expect((configs["AVEnc.VideoColor"] as any)[0][0].VideoColorParam).toMatchObject({ Contrast: 10, Saturation: 20 });
  expect((configs.Record as any)[0].Mask[0][0]).toBe("0x00000007");

  await applyCameraSettings("c1", { flip: true, recordMode: "off" });
  expect((configs.Record as any)[0].RecordMode).toBe("ClosedRecord");
  expect((configs["Camera.Param"] as any)[0].PictureFlip).toBe("0x00000001");

  delete configs["Detect.MotionDetect"];
  expect(await applyCameraSettings("c1", { motionLevel: 2 })).toEqual({ applied: [], skipped: ["Detect.MotionDetect"] });
});

test("changePreset saves at the first free id, renames and deletes", async () => {
  const saved = await changePreset("c1", { action: "save", name: "Garagem" });
  expect(commands[0]).toMatchObject({ msgId: MSG.PTZ, name: "OPPTZControl", body: { Command: "SetPreset", Parameter: { Preset: 2 } } });
  expect(saved).toEqual([
    { Id: 1, PresetName: "Frente" },
    { Id: 3, PresetName: "Portão" },
    { Id: 2, PresetName: "Garagem" },
  ]);

  // the camera itself added the entry: only its name changes
  onCommand = (_m, _n, body) => {
    (configs["Uart.PTZPreset"] as any)[0].push({ Id: body.Parameter.Preset, PresetName: `Posição${body.Parameter.Preset}` });
    return {};
  };
  expect((await changePreset("c1", { action: "save", name: "Rua" }))!.find((p) => p.Id === 4)).toEqual({ Id: 4, PresetName: "Rua" });

  expect((await changePreset("c1", { action: "rename", presetId: 3, name: "Portão grande" }))![1]).toEqual({ Id: 3, PresetName: "Portão grande" });

  // ClearPreset that leaves the entry behind: removed from the list too
  onCommand = () => ({});
  expect((await changePreset("c1", { action: "delete", presetId: 1 }))!.map((p) => p.Id)).toEqual([3, 2, 4]);
  expect(commands.at(-1)!.body.Command).toBe("ClearPreset");

  // ClearPreset that removes it: no extra write
  onCommand = (_m, _n, body) => {
    configs["Uart.PTZPreset"] = [(configs["Uart.PTZPreset"] as any)[0].filter((p: any) => p.Id !== body.Parameter.Preset)];
    return {};
  };
  const set = spyOn(client, "setConfig");
  expect((await changePreset("c1", { action: "delete", presetId: 2 }))!.map((p) => p.Id)).toEqual([3, 4]);
  expect(set).not.toHaveBeenCalled();
  set.mockRestore();

  await expect(changePreset("c1", { action: "rename", presetId: 99, name: "x" })).rejects.toThrow("Posição 99 não existe");
  onCommand = () => ({});
  configs["Uart.PTZPreset"] = null;
  expect(await changePreset("c1", { action: "save", name: "Primeira" })).toEqual([{ Id: 1, PresetName: "Primeira" }]);
});

test("formatStorage clears every partition, and refuses without a card", async () => {
  onCommand = (msgId) => (msgId === MSG.SYSINFO ? { StorageInfo: [{ PlysicalNo: 1, Partition: [{}, {}] }] } : {});
  expect(await formatStorage("c1")).toEqual({ cleared: 2 });
  expect(commands.filter((c) => c.msgId === MSG.STORAGE).map((c) => c.body)).toEqual([
    { Action: "Clear", PartNo: 0, SerialNo: 0, Type: "Data" },
    { Action: "Clear", PartNo: 1, SerialNo: 0, Type: "Data" },
  ]);
  // a disk without partitions is skipped; a failure midway says how far it got
  onCommand = (msgId) => {
    if (msgId === MSG.SYSINFO) return { StorageInfo: [{ PlysicalNo: 1 }, { PlysicalNo: 2, Partition: [{}, {}] }] };
    if (commands.filter((c) => c.msgId === MSG.STORAGE).length > 3) throw new DvripError("OPStorageManager: Ret 607", 607);
    return {};
  };
  await expect(formatStorage("c1")).rejects.toThrow("OPStorageManager: Ret 607 (partições já apagadas: 1 de 2)");
  expect(commands.filter((c) => c.msgId === MSG.STORAGE).at(-1)!.body).toMatchObject({ PartNo: 1, SerialNo: 1 });
  onCommand = () => ({ StorageInfo: [{ PlysicalNo: 1 }] });
  await expect(formatStorage("c1")).rejects.toThrow("A câmera não tem cartão SD");
  onCommand = () => ({ StorageInfo: [] });
  await expect(formatStorage("c1")).rejects.toThrow("A câmera não tem cartão SD");
  onCommand = () => ({});
  await expect(formatStorage("c1")).rejects.toThrow("A câmera não tem cartão SD");
});

test("rebootCamera calls the client's reboot", async () => {
  expect(await rebootCamera("c1")).toEqual({ ok: true });
  expect(rebootCalls).toBe(1);
});

test("listRecordings pages through the day until nothing new comes back", async () => {
  const file = (h: number) => ({
    BeginTime: `2026-12-13 ${String(h).padStart(2, "0")}:00:00`,
    EndTime: `2026-12-13 ${String(h + 1).padStart(2, "0")}:00:00`,
    FileLength: "0x00000400",
    FileName: `/idea0/f${h}.h264`,
  });
  const pages = [[file(0), file(1)], [file(1), file(2)], [file(2)], undefined];
  onCommand = () => ({ OPFileQuery: pages.shift() });
  expect(await listRecordings("c1", "2026-12-13")).toEqual([
    { begin: "2026-12-13 00:00:00", end: "2026-12-13 01:00:00", size: 1024, file: "/idea0/f0.h264" },
    { begin: "2026-12-13 01:00:00", end: "2026-12-13 02:00:00", size: 1024, file: "/idea0/f1.h264" },
    { begin: "2026-12-13 02:00:00", end: "2026-12-13 03:00:00", size: 1024, file: "/idea0/f2.h264" },
  ]);
  expect(commands[0]!.body).toMatchObject({ BeginTime: "2026-12-13 00:00:00", EndTime: "2026-12-13 23:59:59" });
  expect(commands[1]!.body.BeginTime).toBe("2026-12-13 02:00:00");

  // a camera that keeps answering new files stops at the cap
  let n = 0;
  const seq = (i: number) => `2026-12-13 1${String(i).padStart(5, "0")}`; // sortable as text
  onCommand = () => ({ OPFileQuery: [{ BeginTime: seq(n), EndTime: seq(++n), FileLength: "0x1", FileName: "f" }] });
  expect((await listRecordings("c1", "2026-12-13"))!.length).toBe(400);
});

test("listRecordings treats Ret 119 (no file found) as an empty day, not an error", async () => {
  onCommand = () => {
    throw new DvripError("OPFileQuery: Ret 119", 119);
  };
  expect(await listRecordings("c1", "2026-12-26")).toEqual([]);
});

test("changePreset stores a thumbnail of a saved preset and drops it with the preset", async () => {
  fake.queue([{ frigate: "frente" }]);
  await changePreset("c1", { action: "save", name: "Garagem" });
  expect(snapshot).toHaveBeenCalledWith("frente", 180);
  const insert = fake.calls.find((c) => c.method === "values")!.args[0] as any;
  expect(insert).toMatchObject({ deviceId: "c1", presetId: 2 });
  expect([...insert.jpeg]).toEqual([0xff, 0xd8]);

  // a failed snapshot does not fail the save
  fake.reset();
  fake.queue([{ frigate: null }]);
  expect(await changePreset("c1", { action: "save", name: "Rua" })).toHaveLength(4);

  fake.reset();
  await changePreset("c1", { action: "delete", presetId: 1 });
  expect(fake.calls.map((c) => c.method)).toContain("delete");
});

test("listPresets adds when each thumbnail was taken; gotoPreset sends GotoPreset", async () => {
  fake.queue([{ presetId: 3, takenAt: new Date(5000) }]);
  expect(await listPresets("c1")).toEqual([
    { Id: 1, PresetName: "Frente", thumbnailAt: null },
    { Id: 3, PresetName: "Portão", thumbnailAt: 5000 },
  ]);
  session.mockImplementationOnce((async () => null) as any);
  expect(await listPresets("nope")).toBeNull();

  expect(await gotoPreset("c1", 3)).toEqual({ ok: true });
  expect(commands.at(-1)!.body).toMatchObject({ Command: "GotoPreset", Parameter: { Preset: 3 } });
});

test("continuousPtz starts a single direction and STOP stops every axis", async () => {
  expect(await continuousPtz("c1", "MOVE_LEFT")).toEqual({ ok: true });
  expect(commands.at(-1)!.body).toMatchObject({ Command: "DirectionLeft", Parameter: { Pattern: "SetBegin", Preset: 65535 } });

  commands = [];
  expect(await continuousPtz("c1", "STOP")).toEqual({ ok: true });
  expect(commands.map((c) => c.body.Command)).toEqual(["DirectionUp", "DirectionDown", "DirectionLeft", "DirectionRight", "ZoomTile", "ZoomWide"]);
  expect(commands.every((c) => c.body.Parameter.Preset === -1)).toBe(true);
});

test("continuousPtz sends STOP only after the move's own session ended, even a failed one", async () => {
  const log: string[] = [];
  session.mockImplementationOnce((async () => {
    await Bun.sleep(5);
    log.push("move");
    throw new Error("timeout");
  }) as any);
  session.mockImplementationOnce((async () => {
    log.push("stop");
    return { ok: true };
  }) as any);
  const move = continuousPtz("c2", "MOVE_UP");
  const stop = continuousPtz("c2", "STOP");
  await expect(move).rejects.toThrow("timeout");
  expect(await stop).toEqual({ ok: true });
  expect(log).toEqual(["move", "stop"]);
});

test("captureThumbnail and presetThumbnail", async () => {
  expect(await captureThumbnail("nope", 1)).toBeNull();
  fake.queue([{ frigate: null }]);
  await expect(captureThumbnail("c1", 1)).rejects.toThrow("sem ligação com o Frigate");
  fake.queue([{ frigate: "tras" }]);
  expect(await captureThumbnail("c1", 1)).toEqual({ ok: true });
  expect(fake.calls.map((c) => c.method)).toContain("onConflictDoUpdate");

  fake.queue([{ jpeg: Buffer.from([1]) }]);
  expect([...(await presetThumbnail("c1", 1))!]).toEqual([1]);
  expect(await presetThumbnail("c1", 2)).toBeNull();
});
