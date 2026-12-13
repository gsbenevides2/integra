import { CameraDeviceService } from "@server/modules/cameras/service/devices";
import { DvripError, MSG } from "@server/modules/cameras/service/dvrip";
import * as frigate from "@server/modules/frigate/service/frigate";

import { afterAll, beforeEach, expect, mock, spyOn, test } from "bun:test";

import { createFakeDb } from "../../../../helpers/tplink-db";

const fake = createFakeDb();
mock.module("@server/db", () => ({ db: fake.db }));
const {
  applyCameraSettings,
  captureThumbnail,
  changePreset,
  downloadRecording,
  formatStorage,
  gotoPreset,
  listPresets,
  listRecordings,
  presetThumbnail,
  splitMediaFrames,
  toMp4,
} = await import("@server/modules/cameras/service/settings");
const snapshot = spyOn(frigate, "cameraSnapshot").mockResolvedValue(new Uint8Array([0xff, 0xd8]));
afterAll(() => snapshot.mockRestore());

// a camera in memory: getConfig/setConfig on `configs`, commands recorded
let configs: Record<string, unknown>;
let commands: { msgId: number; name: string; body: any }[];
let onCommand: (msgId: number, name: string, body: any) => Record<string, unknown>;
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
  download: async (file: { name: string; begin: string; end: string }) => {
    downloads.push(file);
    return Buffer.from([0, 0, 1, 0xfd, 1, 0, 0, 0, 7]);
  },
};
const downloads: { name: string; begin: string; end: string }[] = [];
const session = spyOn(CameraDeviceService, "session").mockImplementation((async (_id: string, _span: string, _now: number, fn: any) =>
  fn(client, { name: "frente", host: "h" })) as any);
afterAll(() => session.mockRestore());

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
  expect([...video]).toEqual([0xa, 0xb, 0xc, 0xd, 0xe, 0xf]);
  expect([...audio]).toEqual([0x55, 0x56]);
  expect({ format, fps }).toEqual({ format: "hevc", fps: 12 });

  // a key frame cut off at the end keeps what came before
  const cut = splitMediaFrames(new Uint8Array([...frame(0xfd, u32(1), [0xd]), 0, 0, 1, 0xfc, 3, 12, 0, 0, 0, 0]));
  expect([...cut.video]).toEqual([0xd]);

  const h264 = splitMediaFrames(new Uint8Array(frame(0xfe, [2, 0, 0, 0, 0, 0, 0, 0, ...u32(1)], [1])));
  expect({ format: h264.format, fps: h264.fps }).toEqual({ format: "h264", fps: 15 });
});

const fakeFfmpeg = (code: number) =>
  spyOn(Bun, "spawn").mockImplementation(((cmd: string[]) => ({
    exited: code ? Promise.resolve(code) : Bun.write(cmd.at(-1)!, "mp4!").then(() => 0),
    stderr: new Response("bad input").body,
  })) as any);

test("toMp4 runs ffmpeg with the audio when there is some, and reports its failure", async () => {
  const spawn = fakeFfmpeg(0);
  const bytes = await toMp4({ video: Buffer.from([1]), audio: Buffer.from([2]), format: "hevc", fps: 12 });
  expect(new TextDecoder().decode(bytes)).toBe("mp4!");
  let args = spawn.mock.calls[0]![0] as unknown as string[];
  expect(args).toEqual(expect.arrayContaining(["-framerate", "12", "-f", "hevc", "alaw", "aac", "hvc1", "+faststart"]));

  await toMp4({ video: Buffer.from([1]), audio: Buffer.alloc(0), format: "h264", fps: 15 });
  args = spawn.mock.calls[1]![0] as unknown as string[];
  expect(args).not.toContain("alaw");
  expect(args).not.toContain("hvc1");
  spawn.mockRestore();

  const failing = fakeFfmpeg(1);
  await expect(toMp4({ video: Buffer.from([1]), audio: Buffer.alloc(0), format: "hevc", fps: 12 })).rejects.toThrow(
    "Falha ao converter a gravação: bad input",
  );
  failing.mockRestore();
});

test("downloadRecording claims the file with the times from its name", async () => {
  const spawn = fakeFfmpeg(0);
  const file = "/idea0/2026-12-13/001/00.34.49-00.35.01[M][@198d][0].h264";
  expect(new TextDecoder().decode((await downloadRecording("c1", file))!)).toBe("mp4!");
  expect(downloads.at(-1)).toEqual({ name: file, begin: "2026-12-13 00:34:49", end: "2026-12-13 00:35:01" });
  session.mockImplementationOnce((async () => null) as any);
  expect(await downloadRecording("nope", file)).toBeNull();
  spawn.mockRestore();
});
