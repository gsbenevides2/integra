import { afterAll, beforeAll, beforeEach, expect, mock, test } from "bun:test";

import { createFakeDb } from "../../../../helpers/tplink-db";

const fake = createFakeDb();
const store = new Map<string, string>();
const sent: string[] = [];
let gotifyDown = false;
let check: typeof import("@server/modules/tplink/service/reservationAlert").checkMissingReservations;
let realCache: any, realGotify: any;

const NOW = 1_000_000_000;
const MIN = 60_000;
const cam = { mac: "aa-bb-cc-dd-ee-ff", ip: "192.168.0.10", interfaceName: "Cabo", deviceName: "Câmera frente" };
// checks spanning the whole 15 min window; `macs` are the ones seen in each
const window = (...macs: (string | null)[]) => [
  { mac: null, createdAt: new Date(NOW - 14 * MIN) },
  ...macs.map((mac) => ({ mac, createdAt: new Date(NOW - MIN) })),
];

beforeAll(async () => {
  realCache = { ...(await import("@server/shared/cache")) };
  realGotify = { ...(await import("@server/shared/gotify")) };
  mock.module("@server/db", () => ({ db: fake.db }));
  mock.module("@server/shared/cache", () => ({
    ...realCache,
    redisGet: async (k: string) => store.get(k) ?? null,
    redisSet: async (k: string, v: string) => void store.set(k, v),
  }));
  mock.module("@server/shared/gotify", () => ({
    ...realGotify,
    notifyGotify: async (m: string) => {
      if (gotifyDown) return false;
      sent.push(m);
      return true;
    },
  }));
  check = (await import("@server/modules/tplink/service/reservationAlert")).checkMissingReservations;
});
afterAll(() => {
  mock.restore();
  mock.module("@server/shared/cache", () => realCache);
  mock.module("@server/shared/gotify", () => realGotify);
});
beforeEach(() => {
  fake.reset();
  store.clear();
  sent.length = 0;
});

test("no reserved interfaces: nothing to do", async () => {
  fake.queue([]);
  await check(NOW);
  expect(fake.calls.filter((c) => c.method === "select")).toHaveLength(1);
  expect(store.size).toBe(0);
});

test("without checks covering the window, state is untouched", async () => {
  fake.queue([cam], []);
  await check(NOW);
  fake.queue([cam], [{ mac: null, createdAt: new Date(NOW - 2 * MIN) }]);
  await check(NOW);
  expect(sent).toEqual([]);
  expect(store.size).toBe(0);
});

test("alerts once when it goes missing and once when it comes back", async () => {
  fake.queue([cam], window("11:22:33:44:55:66"));
  await check(NOW);
  expect(sent).toHaveLength(1);
  expect(sent[0]).toContain("⚠️ Câmera frente / Cabo (192.168.0.10, aa-bb-cc-dd-ee-ff) sumiu da rede");

  fake.queue([cam], window());
  await check(NOW);
  expect(sent).toHaveLength(1);

  fake.queue([cam], window("AA:BB:CC:DD:EE:FF"));
  await check(NOW);
  expect(sent[1]).toBe("✅ Câmera frente / Cabo (192.168.0.10, aa-bb-cc-dd-ee-ff) voltou para a rede.");

  fake.queue([cam], window("AABBCCDDEEFF"));
  await check(NOW);
  expect(sent).toHaveLength(2);
  expect(store.get("tplink:reservation-alert:missing")).toBe("[]");
});

test("a Gotify outage is retried on the next run instead of being lost or repeated", async () => {
  gotifyDown = true;
  fake.queue([cam], window());
  await check(NOW);
  expect(store.get("tplink:reservation-alert:missing")).toBe("[]"); // drop not recorded: retried
  gotifyDown = false;
  fake.queue([cam], window());
  await check(NOW);
  expect(sent).toHaveLength(1);

  gotifyDown = true;
  fake.queue([cam], window("AA:BB:CC:DD:EE:FF"));
  await check(NOW);
  expect(store.get("tplink:reservation-alert:missing")).toBe('["AABBCCDDEEFF"]'); // recovery retried
  gotifyDown = false;
  fake.queue([cam], window("AA:BB:CC:DD:EE:FF"));
  await check(NOW);
  expect(sent[1]).toContain("voltou para a rede");
  expect(store.get("tplink:reservation-alert:missing")).toBe("[]");
});

test("defaults to the current time", async () => {
  fake.queue([cam], []);
  await check();
  expect(sent).toEqual([]);
});
