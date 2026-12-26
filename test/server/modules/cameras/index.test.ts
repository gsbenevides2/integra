import { afterAll, beforeAll, expect, mock, spyOn, test } from "bun:test";

import { installTestAuthz } from "../../../helpers/auth";

let app: { handle: (r: Request) => Promise<Response> };
let restoreAuthz: () => void;
let realNetwork: any;
let S: any;
let Settings: any;
const seen: string[] = [];

beforeAll(async () => {
  realNetwork = { ...(await import("@server/modules/cameras/service/network")) };
  mock.module("@server/modules/cameras/service/network", () => ({
    ...realNetwork,
    scanCameras: async () => [{ hostName: "camera_1dd2" }],
  }));
  restoreAuthz = await installTestAuthz();
  ({ camerasRoutes: app } = (await import("@server/modules/cameras/index")) as any);
  S = await import("@server/modules/cameras/service/devices");
  Settings = await import("@server/modules/cameras/service/settings");
  for (const m of ["list", "create", "update", "delete"] as const) {
    spyOn(S.CameraDeviceService, m).mockImplementation((async (...a: unknown[]) => {
      seen.push(m + ":" + JSON.stringify(a));
      return { ok: m };
    }) as any);
  }
});
afterAll(() => {
  restoreAuthz?.();
  mock.restore();
  mock.module("@server/modules/cameras/service/network", () => realNetwork);
});

const call = (method: string, path: string, body?: unknown) =>
  app.handle(
    new Request("http://localhost" + path, {
      method,
      headers: { "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    }),
  );

test("GET /api/cameras/discovery returns the scan", async () => {
  expect(await (await call("GET", "/api/cameras/discovery")).json()).toEqual([{ hostName: "camera_1dd2" }]);
});

test("device routes delegate to the service and validate the body", async () => {
  const body = { tplinkDeviceId: "d1", username: "admin", password: "x", passwordHashed: true };
  expect(await (await call("GET", "/api/cameras/devices")).json()).toEqual({ ok: "list" });
  await call("POST", "/api/cameras/devices", body);
  await call("PUT", "/api/cameras/devices/c1", { username: "root" });
  await call("DELETE", "/api/cameras/devices/c1");
  expect(seen).toContain("create:" + JSON.stringify([body]));
  expect(seen).toContain('update:["c1",{"username":"root"}]');
  expect(seen).toContain('delete:["c1"]');
  expect((await call("POST", "/api/cameras/devices", { tplinkDeviceId: "" })).status).toBe(422);
});

test("info maps not-found to 404 and camera failures to 503", async () => {
  const read = spyOn(S.CameraDeviceService, "readInfo");
  read.mockResolvedValueOnce({ name: "frente", host: "h", items: {} });
  expect((await (await call("GET", "/api/cameras/devices/c1/info")).json()).name).toBe("frente");
  read.mockResolvedValueOnce(null);
  expect((await call("GET", "/api/cameras/devices/x/info")).status).toBe(404);
  read.mockRejectedValueOnce(new Error("Usuário ou senha incorretos"));
  const res = await call("GET", "/api/cameras/devices/c1/info");
  expect(res.status).toBe(503);
  expect(await res.json()).toEqual({ error: "Usuário ou senha incorretos" });
});

test("alarms route: result, 404 and 503", async () => {
  const enable = spyOn(S.CameraDeviceService, "enableAlarms");
  enable.mockResolvedValueOnce({ enabled: ["Alarm.NetAbort"], skipped: [] });
  expect((await (await call("POST", "/api/cameras/devices/c1/alarms")).json()).enabled).toEqual(["Alarm.NetAbort"]);
  enable.mockResolvedValueOnce(null);
  expect((await call("POST", "/api/cameras/devices/x/alarms")).status).toBe(404);
  enable.mockRejectedValueOnce(new Error("Ret 205"));
  expect((await call("POST", "/api/cameras/devices/c1/alarms")).status).toBe(503);
});

test("network-settings route: validates, 404 and 503", async () => {
  const apply = spyOn(S.CameraDeviceService, "applyNetworkSettings");
  apply.mockResolvedValueOnce({ applied: ["NetWork.Upnp"], skipped: [] });
  expect((await (await call("POST", "/api/cameras/devices/c1/network-settings", { upnp: false })).json()).applied).toEqual(["NetWork.Upnp"]);
  expect(apply.mock.calls[0]).toEqual(["c1", { upnp: false }]);
  expect((await call("POST", "/api/cameras/devices/c1/network-settings", { ntpServer: "evil; rm" })).status).toBe(422);
  apply.mockResolvedValueOnce(null);
  expect((await call("POST", "/api/cameras/devices/x/network-settings", {})).status).toBe(404);
  apply.mockRejectedValueOnce(new Error("Ret 205"));
  expect((await call("POST", "/api/cameras/devices/c1/network-settings", {})).status).toBe(503);
});

test("import-frigate returns the per-camera result, or 503", async () => {
  const run = spyOn(S.CameraDeviceService, "importFromFrigate");
  run.mockResolvedValueOnce([{ frigate: "frente", status: "atualizada" }]);
  expect(await (await call("POST", "/api/cameras/import-frigate")).json()).toEqual([{ frigate: "frente", status: "atualizada" }]);
  run.mockRejectedValueOnce(new Error("FRIGATE_CONFIG_PATH is not set"));
  const res = await call("POST", "/api/cameras/import-frigate");
  expect(res.status).toBe(503);
  expect(await res.json()).toEqual({ error: "FRIGATE_CONFIG_PATH is not set" });
});

test("by-frigate returns the camera or 404", async () => {
  const find = spyOn(S.CameraDeviceService, "byFrigate");
  find.mockResolvedValueOnce({ id: "c1", name: "Câmera Frente" });
  expect((await (await call("GET", "/api/cameras/devices/by-frigate/frente")).json()).id).toBe("c1");
  find.mockResolvedValueOnce(null);
  expect((await call("GET", "/api/cameras/devices/by-frigate/nada")).status).toBe(404);
});

test("settings, presets, recordings and format delegate and validate", async () => {
  const apply = spyOn(Settings, "applyCameraSettings").mockResolvedValue({ applied: ["Record"], skipped: [] });
  const preset = spyOn(Settings, "changePreset").mockResolvedValue([{ Id: 1, PresetName: "Rua" }]);
  const list = spyOn(Settings, "listRecordings").mockResolvedValue([]);
  const format = spyOn(Settings, "formatStorage").mockResolvedValue({ cleared: 2 });

  expect((await (await call("POST", "/api/cameras/devices/c1/settings", { recordMode: "motion" })).json()).applied).toEqual(["Record"]);
  expect(apply.mock.calls[0]).toEqual(["c1", { recordMode: "motion" }]);
  expect((await call("POST", "/api/cameras/devices/c1/settings", { motionLevel: 9 })).status).toBe(422);

  await call("POST", "/api/cameras/devices/c1/presets", { name: " Rua " });
  await call("PUT", "/api/cameras/devices/c1/presets/3", { name: "Portão" });
  await call("DELETE", "/api/cameras/devices/c1/presets/3");
  expect(preset.mock.calls).toEqual([
    ["c1", { action: "save", name: "Rua" }],
    ["c1", { action: "rename", presetId: 3, name: "Portão" }],
    ["c1", { action: "delete", presetId: 3 }],
  ]);
  expect((await call("POST", "/api/cameras/devices/c1/presets", { name: "" })).status).toBe(422);

  expect((await call("GET", "/api/cameras/devices/c1/recordings?date=2026-12-13")).status).toBe(200);
  expect(list.mock.calls[0]).toEqual(["c1", "2026-12-13"]);
  expect((await call("GET", "/api/cameras/devices/c1/recordings?date=ontem")).status).toBe(422);

  expect((await call("POST", "/api/cameras/devices/c1/storage/format", { confirm: "sim" })).status).toBe(422);
  expect(format).not.toHaveBeenCalled();
  expect(await (await call("POST", "/api/cameras/devices/c1/storage/format", { confirm: "FORMATAR" })).json()).toEqual({ cleared: 2 });
  for (const m of [apply, preset, list, format]) m.mockRestore();
});

test("preset list, goto, thumbnails and recording download", async () => {
  const list = spyOn(Settings, "listPresets").mockResolvedValue([{ Id: 1, PresetName: "Rua", thumbnailAt: null }]);
  const goto = spyOn(Settings, "gotoPreset").mockResolvedValue({ ok: true });
  const capture = spyOn(Settings, "captureThumbnail").mockResolvedValue({ ok: true });
  const thumb = spyOn(Settings, "presetThumbnail").mockResolvedValueOnce(Buffer.from([0xff, 0xd8])).mockResolvedValueOnce(null);

  expect(await (await call("GET", "/api/cameras/devices/c1/presets")).json()).toEqual([{ Id: 1, PresetName: "Rua", thumbnailAt: null }]);
  await call("POST", "/api/cameras/devices/c1/presets/3/goto");
  await call("POST", "/api/cameras/devices/c1/presets/3/thumbnail");
  expect(goto.mock.calls[0]).toEqual(["c1", 3]);
  expect(capture.mock.calls[0]).toEqual(["c1", 3]);

  const jpeg = await call("GET", "/api/cameras/devices/c1/presets/3/thumbnail.jpg?t=5");
  expect(jpeg.headers.get("content-type")).toBe("image/jpeg");
  expect([...new Uint8Array(await jpeg.arrayBuffer())]).toEqual([0xff, 0xd8]);
  expect((await call("GET", "/api/cameras/devices/c1/presets/4/thumbnail.jpg")).status).toBe(404);

  for (const m of [list, goto, capture, thumb]) m.mockRestore();
});

test("live stream route delegates to go2rtc, 404 when the camera is unknown, 502 when the stream fails", async () => {
  const Live = await import("@server/modules/cameras/service/live");
  const rtsp = spyOn(S.CameraDeviceService, "rtspSources").mockResolvedValue({ name: "frente", urls: ["rtsp://x"] });
  const stream = spyOn(Live, "cameraLiveStream").mockResolvedValue({ mime: "video/mp4", body: new ReadableStream() } as any);
  const res = await call("GET", "/api/cameras/devices/c1/stream");
  expect(res.headers.get("content-type")).toBe("video/mp4");
  expect(stream.mock.calls[0]![0]).toBe("frente");

  rtsp.mockResolvedValueOnce(null);
  expect((await call("GET", "/api/cameras/devices/nope/stream")).status).toBe(404);

  stream.mockRejectedValueOnce(new Error("go2rtc down"));
  expect((await call("GET", "/api/cameras/devices/c1/stream")).status).toBe(502);
  rtsp.mockRestore();
  stream.mockRestore();
});

test("snapshot route proxies go2rtc's frame, 404 unknown camera, 502 when it fails", async () => {
  const Live = await import("@server/modules/cameras/service/live");
  const rtsp = spyOn(S.CameraDeviceService, "rtspSources").mockResolvedValue({ name: "frente", urls: ["rtsp://x"] });
  const snap = spyOn(Live, "cameraSnapshot").mockResolvedValue(new Uint8Array([0xff, 0xd8]));
  const res = await call("GET", "/api/cameras/devices/c1/snapshot.jpg");
  expect(res.headers.get("content-type")).toBe("image/jpeg");
  expect([...new Uint8Array(await res.arrayBuffer())]).toEqual([0xff, 0xd8]);
  expect(snap.mock.calls[0]![0]).toBe("frente");

  rtsp.mockResolvedValueOnce(null);
  expect((await call("GET", "/api/cameras/devices/nope/snapshot.jpg")).status).toBe(404);

  snap.mockRejectedValueOnce(new Error("go2rtc down"));
  expect((await call("GET", "/api/cameras/devices/c1/snapshot.jpg")).status).toBe(502);
  rtsp.mockRestore();
  snap.mockRestore();
});

test("continuous PTZ route delegates to the DVRIP service", async () => {
  const ptz = spyOn(Settings, "continuousPtz").mockResolvedValue({ ok: true });
  expect(await (await call("POST", "/api/cameras/devices/c1/ptz", { command: "MOVE_LEFT" })).json()).toEqual({ ok: true });
  expect(ptz.mock.calls[0]).toEqual(["c1", "MOVE_LEFT"]);
  expect((await call("POST", "/api/cameras/devices/c1/ptz", { command: "SIDEWAYS" })).status).toBe(422);
  ptz.mockRestore();
});

test("recording jobs: prepare, poll and fetch the MP4", async () => {
  const Rec = await import("@server/modules/cameras/service/recordings");
  const prepare = spyOn(Rec, "prepareRecording").mockReturnValue({ status: "queued", received: 0, total: 1024 });
  const job = spyOn(Rec, "recordingJob").mockReturnValueOnce({ status: "ready", received: 1, total: 1 }).mockReturnValueOnce(null);
  const path = `${process.env.TMPDIR ?? "/tmp"}/route-${crypto.randomUUID()}.mp4`;
  await Bun.write(path, "0123456789");
  const where = spyOn(Rec, "recordingPath").mockReturnValue(path);

  const raw = "/idea0/2026-12-13/001/00.34.49-00.35.01[M][@198d][0].h264";
  const file = encodeURIComponent(raw);
  expect((await (await call("POST", "/api/cameras/devices/c1/recordings/prepare", { file: raw, size: 1 })).json()).status).toBe("queued");
  expect(prepare.mock.calls[0]).toEqual(["c1", raw, 1024]);
  expect((await call("POST", "/api/cameras/devices/c1/recordings/prepare", { file: "/etc/passwd", size: 1 })).status).toBe(422);
  expect((await call("POST", "/api/cameras/devices/c1/recordings/prepare", { file: raw, size: 0 })).status).toBe(422);

  expect((await (await call("GET", `/api/cameras/devices/c1/recordings/job?file=${file}`)).json()).status).toBe("ready");
  expect((await call("GET", `/api/cameras/devices/c1/recordings/job?file=${file}`)).status).toBe(404);

  const play = await call("GET", `/api/cameras/devices/c1/recordings/file.mp4?file=${file}`);
  expect(play.headers.get("content-disposition")).toBe('inline; filename="2026-12-13_00.34.49-00.35.01.mp4"');
  expect(await play.text()).toBe("0123456789");
  const save = await app.handle(
    new Request(`http://localhost/api/cameras/devices/c1/recordings/file.mp4?file=${file}&download=true`, { headers: { range: "bytes=0-3" } }),
  );
  expect(save.status).toBe(206);
  expect(save.headers.get("content-disposition")).toStartWith("attachment;");
  where.mockReturnValueOnce(null);
  expect((await call("GET", `/api/cameras/devices/c1/recordings/file.mp4?file=${file}`)).status).toBe(404);
  for (const m of [prepare, job, where]) m.mockRestore();
});

test("catalog summary, motion and events routes delegate to the service", async () => {
  const Events = await import("@server/modules/cameras/service/events");
  const summary = spyOn(Events, "recordingsSummary").mockResolvedValue([{ day: "2020-01-05", hours: ["10"] }]);
  expect(await (await call("GET", "/api/cameras/devices/c1/recordings/summary?timezone=America/Sao_Paulo")).json()).toEqual([
    { day: "2020-01-05", hours: ["10"] },
  ]);
  expect(summary.mock.calls[0]).toEqual(["c1", "America/Sao_Paulo"]);
  expect((await call("GET", "/api/cameras/devices/c1/recordings/summary")).status).toBe(422);
  summary.mockRestore();

  const motion = spyOn(Events, "motionBuckets").mockResolvedValue([{ start_time: 1, end_time: 2 }]);
  expect(await (await call("GET", "/api/cameras/devices/c1/motion?after=1&before=2")).json()).toEqual([{ start_time: 1, end_time: 2 }]);
  expect(motion.mock.calls[0]).toEqual(["c1", 1, 2]);
  motion.mockRestore();

  const events = spyOn(Events, "listEvents").mockResolvedValue([{ file: "a", begin: 1, end: 2, labels: [] }]);
  expect(await (await call("GET", "/api/cameras/devices/c1/events?limit=5&before=10")).json()).toEqual([{ file: "a", begin: 1, end: 2, labels: [] }]);
  expect(events.mock.calls[0]).toEqual(["c1", { limit: 5, before: 10 }]);
  events.mockRestore();
});

test("recording-at and recording-next routes 404 when there is nothing there", async () => {
  const Events = await import("@server/modules/cameras/service/events");
  const at = spyOn(Events, "recordingAt").mockResolvedValue({ file: "a", begin: 1, end: 2, labels: [] });
  expect(await (await call("GET", "/api/cameras/devices/c1/recordings/at?time=1")).json()).toEqual({ file: "a", begin: 1, end: 2, labels: [] });
  at.mockResolvedValueOnce(null);
  expect((await call("GET", "/api/cameras/devices/c1/recordings/at?time=1")).status).toBe(404);
  at.mockRestore();

  const next = spyOn(Events, "nextRecording").mockResolvedValue({ file: "b", begin: 3, end: 4, labels: [] });
  expect(await (await call("GET", "/api/cameras/devices/c1/recordings/next?after=2")).json()).toEqual({ file: "b", begin: 3, end: 4, labels: [] });
  next.mockResolvedValueOnce(null);
  expect((await call("GET", "/api/cameras/devices/c1/recordings/next?after=2")).status).toBe(404);
  next.mockRestore();
});

test("catalog clip.mp4 and thumbnail.jpg routes serve the mirrored recording, 404 unknown, 502 on a thumbnail failure", async () => {
  const Events = await import("@server/modules/cameras/service/events");
  const Rec = await import("@server/modules/cameras/service/recordings");
  const path = `${process.env.TMPDIR ?? "/tmp"}/catalog-${crypto.randomUUID()}.mp4`;
  await Bun.write(path, "0123456789");
  const where = spyOn(Rec, "recordingPath").mockReturnValue(path);
  const catalogPath = spyOn(Events, "recordingPath").mockResolvedValue(path);
  const file = encodeURIComponent("/idea0/2026-12-13/001/00.34.49-00.35.01[M][@198d][0].h264");

  const clip = await call("GET", `/api/cameras/devices/c1/recordings/clip.mp4?file=${file}`);
  expect(clip.headers.get("content-type")).toBe("video/mp4");
  expect(await clip.text()).toBe("0123456789");

  catalogPath.mockResolvedValueOnce(null);
  expect((await call("GET", `/api/cameras/devices/c1/recordings/clip.mp4?file=${file}`)).status).toBe(404);

  const thumb = spyOn(Events, "recordingThumbnail").mockResolvedValue(new Uint8Array([0xff, 0xd8]));
  const res = await call("GET", `/api/cameras/devices/c1/recordings/thumbnail.jpg?file=${file}`);
  expect(res.headers.get("content-type")).toBe("image/jpeg");
  expect([...new Uint8Array(await res.arrayBuffer())]).toEqual([0xff, 0xd8]);

  catalogPath.mockResolvedValueOnce(null);
  expect((await call("GET", `/api/cameras/devices/c1/recordings/thumbnail.jpg?file=${file}`)).status).toBe(404);

  thumb.mockRejectedValueOnce(new Error("ffmpeg failed"));
  expect((await call("GET", `/api/cameras/devices/c1/recordings/thumbnail.jpg?file=${file}`)).status).toBe(502);

  where.mockRestore();
  catalogPath.mockRestore();
  thumb.mockRestore();
});
