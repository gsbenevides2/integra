import { afterAll, beforeAll, beforeEach, expect, mock, test } from "bun:test";

import { createFakeDb } from "../../../../helpers/tplink-db";

const fake = createFakeDb();
const store = new Map<string, string>();
const sent: string[] = [];
let gotifyDown = false;
let found: unknown[] = [];
let N: typeof import("@server/modules/cameras/service/network");
let realCache: any, realGotify: any, realDiscovery: any;

const iface = (mac: string, ip: string) => ({ mac, ip, gateway: "192.168.0.1", submask: "255.255.255.0" });
const frente = (...interfaces: ReturnType<typeof iface>[]) => ({
  hostName: "camera_1dd2",
  serial: "s",
  version: "v",
  buildDate: "b",
  interfaces,
});
const CABO = iface("00:12:43:A3:92:16", "192.168.0.10");
const WIFI = iface("48:9A:5B:57:1D:D2", "192.168.0.13");
const registry = [
  { mac: "00-12-43-a3-92-16", ip: "192.168.0.10", name: "Cabo", deviceId: "d1", deviceName: "Câmera frente" },
  { mac: "48:9a:5b:57:1d:d2", ip: "192.168.0.13", name: "Wi-Fi", deviceId: "d1", deviceName: "Câmera frente" },
  { mac: "11:11:11:11:11:11", ip: "192.168.0.50", name: "TV", deviceId: "d2", deviceName: "Sala" },
];

beforeAll(async () => {
  realCache = { ...(await import("@server/shared/cache")) };
  realGotify = { ...(await import("@server/shared/gotify")) };
  realDiscovery = { ...(await import("@server/modules/cameras/service/discovery")) };
  mock.module("@server/db", () => ({ db: fake.db }));
  mock.module("@server/shared/cache", () => ({
    ...realCache,
    redisGet: async (k: string) => store.get(k) ?? null,
    redisSet: async (k: string, v: string) => void store.set(k, v),
  }));
  mock.module("@server/shared/gotify", () => ({ ...realGotify, notifyGotify: async (m: string) => {
      if (gotifyDown) return false;
      sent.push(m);
      return true;
    },
  }));
  mock.module("@server/modules/cameras/service/discovery", () => ({ ...realDiscovery, discoverCameras: async () => found }));
  N = await import("@server/modules/cameras/service/network");
});
afterAll(() => {
  mock.restore();
  mock.module("@server/shared/cache", () => realCache);
  mock.module("@server/shared/gotify", () => realGotify);
  mock.module("@server/modules/cameras/service/discovery", () => realDiscovery);
});
beforeEach(() => {
  // Re-asserted per test: another cameras test file's own mock.module("@server/db", ...)
  // can interleave with this one's, racing for which fake backs the shared "@server/db".
  mock.module("@server/db", () => ({ db: fake.db }));
  fake.reset();
  store.clear();
  sent.length = 0;
});

test("scanCameras matches MACs to the registry and lists silent interfaces", async () => {
  found = [frente(WIFI), { ...frente(iface("AA:AA:AA:AA:AA:AA", "192.168.0.99")), hostName: "camera_new" }];
  fake.queue(registry);
  const [front, unknown] = await N.scanCameras();
  expect(front!.deviceName).toBe("Câmera frente");
  expect(front!.interfaces).toEqual([{ ...WIFI, registeredName: "Wi-Fi" }]);
  expect(front!.silent).toEqual([{ name: "Cabo", mac: "00-12-43-a3-92-16", ip: "192.168.0.10" }]);
  expect(unknown!.deviceName).toBeNull();
  expect(unknown!.interfaces[0]!.registeredName).toBeNull();
  expect(unknown!.silent).toEqual([]);
});

test("checkCameraInterfaces alerts once on fallback and once on recovery", async () => {
  found = [frente(WIFI)];
  fake.queue(registry);
  await N.checkCameraInterfaces();
  expect(sent).toEqual([
    "📷 Câmera frente (camera_1dd2): a interface Cabo (192.168.0.10) não respondeu; a câmera só respondeu por Wi-Fi (192.168.0.13).",
  ]);

  fake.queue(registry);
  await N.checkCameraInterfaces();
  expect(sent).toHaveLength(1);

  // camera silent altogether: no recovery, interface stays pending
  found = [];
  fake.queue(registry);
  await N.checkCameraInterfaces();
  expect(sent).toHaveLength(1);
  expect(store.get("cameras:silent-interfaces")).toBe('["001243A39216"]');

  found = [frente(CABO, WIFI)];
  fake.queue(registry);
  await N.checkCameraInterfaces();
  expect(sent[1]).toBe("📷 Câmera frente (camera_1dd2) voltou a responder pela interface Cabo (192.168.0.10).");
  expect(store.get("cameras:silent-interfaces")).toBe("[]");
});

test("unregistered cameras are labelled by HostName and MAC", async () => {
  store.set("cameras:silent-interfaces", '["AAAAAAAAAAAA"]');
  found = [{ ...frente(iface("AA:AA:AA:AA:AA:AA", "192.168.0.99")), hostName: "camera_new" }];
  fake.queue(registry);
  await N.checkCameraInterfaces();
  expect(sent).toEqual(["📷 camera_new voltou a responder pela interface AA:AA:AA:AA:AA:AA (192.168.0.99)."]);
});

test("a Gotify outage is retried on the next run", async () => {
  gotifyDown = true;
  found = [frente(WIFI)];
  fake.queue(registry);
  await N.checkCameraInterfaces();
  expect(store.get("cameras:silent-interfaces")).toBe("[]");

  store.set("cameras:silent-interfaces", '["001243A39216"]');
  found = [frente(CABO, WIFI)];
  fake.queue(registry);
  await N.checkCameraInterfaces();
  expect(store.get("cameras:silent-interfaces")).toBe('["001243A39216"]');
  gotifyDown = false;
  expect(sent).toEqual([]);
});
