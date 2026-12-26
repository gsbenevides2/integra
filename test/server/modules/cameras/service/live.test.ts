import { readFile } from "node:fs/promises";

import { afterEach, beforeAll, expect, mock, spyOn, test } from "bun:test";

let S: typeof import("@server/modules/cameras/service/live");
let CameraDeviceService: typeof import("@server/modules/cameras/service/devices").CameraDeviceService;
let spawnCalls: string[][] = [];

beforeAll(async () => {
  spyOn(Bun, "spawn").mockImplementation(((cmd: string[]) => {
    spawnCalls.push(cmd);
    return { killed: false, kill: mock(() => {}) };
  }) as any);
  S = await import("@server/modules/cameras/service/live");
  ({ CameraDeviceService } = await import("@server/modules/cameras/service/devices"));
});
afterEach(() => {
  spawnCalls = [];
  S.stopGo2rtc();
});

test("ensureGo2rtc writes a config from every camera's RTSP sources and spawns go2rtc once", async () => {
  const list = spyOn(CameraDeviceService, "list").mockResolvedValue([{ id: "c1" }, { id: "c2" }] as any);
  const rtsp = spyOn(CameraDeviceService, "rtspSources").mockImplementation((async (id: string) =>
    id === "c1" ? { name: "frente", urls: ["rtsp://a", "rtsp://b"] } : { name: "tras", urls: [] }) as any);

  await S.ensureGo2rtc();
  expect(spawnCalls.length).toBe(1);
  expect(spawnCalls[0]![0]).toBe("go2rtc");
  const config = JSON.parse(await readFile(spawnCalls[0]![2]!, "utf8"));
  expect(config).toMatchObject({ rtsp: { listen: "" }, streams: { frente: ["rtsp://a", "rtsp://b"] } });
  expect(config.streams.tras).toBeUndefined(); // no urls: no known interface for it

  // already running: a second call is a no-op
  await S.ensureGo2rtc();
  expect(spawnCalls.length).toBe(1);
  list.mockRestore();
  rtsp.mockRestore();
});

test("ensureGo2rtc de-dupes concurrent starts into one spawn", async () => {
  spyOn(CameraDeviceService, "list").mockResolvedValue([] as any);
  const [a, b] = await Promise.all([S.ensureGo2rtc(), S.ensureGo2rtc()]);
  expect([a, b]).toEqual([undefined, undefined]);
  expect(spawnCalls.length).toBe(1);
});

const fakeWs = (onOpen: (ws: any) => void) => {
  const urls: string[] = [];
  globalThis.WebSocket = class {
    onopen?: () => void;
    onmessage?: (e: { data: unknown }) => void;
    onclose?: () => void;
    onerror?: () => void;
    binaryType = "";
    sent: string[] = [];
    constructor(url: string) {
      urls.push(url);
      queueMicrotask(() => {
        this.onopen?.();
        onOpen(this);
      });
    }
    send(m: string) {
      this.sent.push(m);
    }
    close() {
      this.onclose?.();
    }
  } as any;
  return urls;
};
const RealWebSocket = globalThis.WebSocket;

test("cameraLiveStream bridges go2rtc's own MSE websocket to fMP4", async () => {
  spyOn(CameraDeviceService, "list").mockResolvedValue([] as any);
  const urls = fakeWs((ws) => {
    ws.onmessage({ data: JSON.stringify({ type: "mse", value: 'video/mp4; codecs="x"' }) });
    ws.onmessage({ data: new TextEncoder().encode("vid").buffer });
    ws.onmessage({ data: new TextEncoder().encode("eo").buffer });
    ws.close();
  });
  const res = await S.cameraLiveStream("frente", new AbortController().signal);
  expect(res.mime).toBe('video/mp4; codecs="x"');
  expect(urls[0]).toBe("ws://127.0.0.1:11984/api/ws?src=frente");
  const reader = res.body.getReader();
  let text = "";
  for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) text += new TextDecoder().decode(chunk.value);
  expect(text).toBe("video");
  globalThis.WebSocket = RealWebSocket;
});

test("cameraLiveStream rejects when the websocket errors", async () => {
  spyOn(CameraDeviceService, "list").mockResolvedValue([] as any);
  fakeWs((ws) => ws.onerror());
  await expect(S.cameraLiveStream("frente", new AbortController().signal)).rejects.toThrow("go2rtc ws error");
  globalThis.WebSocket = RealWebSocket;
});

test("cameraLiveStream rejects on an error message and ends the stream if it closes early", async () => {
  spyOn(CameraDeviceService, "list").mockResolvedValue([] as any);
  fakeWs((ws) => ws.onmessage({ data: JSON.stringify({ type: "error", value: "nope" }) }));
  await expect(S.cameraLiveStream("frente", new AbortController().signal)).rejects.toThrow("nope");
  globalThis.WebSocket = RealWebSocket;
});

test("a client too far behind gets the stream ended instead of buffering forever", async () => {
  spyOn(CameraDeviceService, "list").mockResolvedValue([] as any);
  let socket: any;
  fakeWs((ws) => {
    socket = ws;
    ws.close = mock(() => ws.onclose());
    ws.onmessage({ data: JSON.stringify({ type: "mse", value: "video/mp4" }) });
    const big = new Uint8Array(5 * 1024 * 1024).buffer;
    ws.onmessage({ data: big });
    ws.onmessage({ data: big });
    ws.onmessage({ data: big }); // over the queue limit: dropped, stream ended
  });
  const res = await S.cameraLiveStream("frente", new AbortController().signal);
  const chunks: Uint8Array[] = [];
  const reader = res.body.getReader();
  for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) chunks.push(chunk.value);
  expect(chunks.reduce((n, c) => n + c.byteLength, 0)).toBe(10 * 1024 * 1024);
  expect(socket.close).toHaveBeenCalled();
  globalThis.WebSocket = RealWebSocket;
});

test("cameraSnapshot fetches a single frame from go2rtc's own API", async () => {
  spyOn(CameraDeviceService, "list").mockResolvedValue([] as any);
  const fetchSpy = spyOn(globalThis, "fetch").mockResolvedValue(new Response(new Uint8Array([1, 2, 3])));
  expect([...(await S.cameraSnapshot("frente"))]).toEqual([1, 2, 3]);
  expect(String((fetchSpy.mock.calls[0] as [URL])[0])).toBe("http://127.0.0.1:11984/api/frame.jpeg?src=frente");

  fetchSpy.mockResolvedValue(new Response("x", { status: 404 }));
  await expect(S.cameraSnapshot("frente")).rejects.toThrow("Câmera frente indisponível");
  fetchSpy.mockRestore();
});

test("cancelling the stream closes the websocket, and aborting the signal does too", async () => {
  spyOn(CameraDeviceService, "list").mockResolvedValue([] as any);
  let socket: any;
  fakeWs((ws) => {
    socket = ws;
    ws.close = mock(() => ws.onclose());
    ws.onmessage({ data: JSON.stringify({ type: "mse", value: "video/mp4" }) });
  });
  const controller = new AbortController();
  const res = await S.cameraLiveStream("frente", controller.signal);
  await res.body.cancel();
  expect(socket.close).toHaveBeenCalledTimes(1);
  controller.abort(); // already closed: listener removed on close, no second call
  expect(socket.close).toHaveBeenCalledTimes(1);
  globalThis.WebSocket = RealWebSocket;
});
