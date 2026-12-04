import { afterAll, beforeEach, describe, expect, mock, test } from "bun:test";

import { installTestAuthz, TEST_USER } from "../../../helpers/auth";

const fake = { rows: [] as { userId: string; line: string }[], inserts: [] as unknown[], deletes: 0 };
const chain = {
  select: () => ({
    from: () => ({
      where: async () => fake.rows.map((r) => ({ line: r.line })),
    }),
  }),
  insert: () => ({
    values: (v: { userId: string; line: string }) => ({
      onConflictDoNothing: async () => {
        fake.inserts.push(v);
        fake.rows.push(v);
      },
    }),
  }),
  delete: () => ({
    where: async () => {
      fake.deletes++;
      fake.rows = [];
    },
  }),
};
mock.module("@server/db", () => ({ db: chain }));

const restoreAuthz = await installTestAuthz();
const { nearbyBusRoutes } = await import("@server/modules/nearby-bus/index");
const { NearbyBusFavoritesService, isKnownLine } = await import(
  "@server/modules/nearby-bus/service/favorites"
);
const emtu = await import("@server/modules/nearby-bus/service/emtu");
afterAll(() => restoreAuthz());
beforeEach(() => {
  fake.rows = [];
  fake.inserts = [];
  fake.deletes = 0;
  emtu.clearPortalCache();
});

const app = (path: string, init?: RequestInit) =>
  nearbyBusRoutes.handle(new Request(`http://localhost/api/nearby-bus${path}`, init));

describe("NearbyBusFavoritesService", () => {
  test("lists the user's favorite lines sorted", async () => {
    fake.rows = [
      { userId: TEST_USER.id, line: "381" },
      { userId: TEST_USER.id, line: "215" },
    ];
    expect(await NearbyBusFavoritesService.list(TEST_USER.id)).toEqual(["215", "381"]);
  });

  test("adds only known lines and is idempotent", async () => {
    expect(await NearbyBusFavoritesService.add(TEST_USER.id, "381")).toBe(true);
    expect(fake.inserts).toEqual([{ userId: TEST_USER.id, line: "381" }]);
    expect(await NearbyBusFavoritesService.add(TEST_USER.id, "999")).toBe(false);
    expect(fake.inserts).toHaveLength(1);
  });

  test("removes a favorite", async () => {
    await NearbyBusFavoritesService.remove(TEST_USER.id, "381");
    expect(fake.deletes).toBe(1);
  });

  test("isKnownLine checks the catalog", () => {
    expect(isKnownLine("215")).toBe(true);
    expect(isKnownLine("1")).toBe(false);
  });
});

describe("favorites routes", () => {
  test("GET /favorites returns the lines", async () => {
    fake.rows = [{ userId: TEST_USER.id, line: "215" }];
    const body = (await (await app("/favorites")).json()) as { lines: string[] };
    expect(body.lines).toEqual(["215"]);
  });

  test("POST /favorites/:line marks a known line and rejects an unknown one", async () => {
    const ok = await app("/favorites/381", { method: "POST" });
    expect(ok.status).toBe(200);
    expect(await ok.json()).toEqual({ line: "381", favorite: true });
    const bad = await app("/favorites/999", { method: "POST" });
    expect(bad.status).toBe(404);
  });

  test("DELETE /favorites/:line removes the line", async () => {
    const res = await app("/favorites/381", { method: "DELETE" });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ line: "381", favorite: false });
    expect(fake.deletes).toBe(1);
  });
});

describe("GET /api/nearby-bus favoritesOnly", () => {
  const portal = (url: string) =>
    Response.json({
      linhas: url.endsWith("215") ? [] : [{ codigo: "381", velocidadeMedia: 20, veiculos: [], rotas: [] }],
    });
  const respond = (handler: (url: string) => Response) => {
    const spy = globalThis.fetch;
    globalThis.fetch = ((u: unknown) => Promise.resolve(handler(String(u)))) as never;
    return () => {
      globalThis.fetch = spy;
    };
  };

  test("without the flag, the favorites are not consulted", async () => {
    process.env.EMTU_BUSTIME_AUTH = "Basic test";
    const restore = respond(portal);
    try {
      const res = await app("/?lat=-23.62&lng=-46.3");
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ stops: [] });
    } finally {
      restore();
    }
  });

  test("favoritesOnly=true filters out lines that are not favorites", async () => {
    process.env.EMTU_BUSTIME_AUTH = "Basic test";
    fake.rows = [{ userId: TEST_USER.id, line: "215" }];
    const restore = respond(portal);
    try {
      const res = await app("/?lat=-23.62&lng=-46.3&favoritesOnly=true");
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ stops: [] });
      const bad = await app("/?lat=-23.62&lng=-46.3&favoritesOnly=maybe");
      expect(bad.status).toBe(422);
    } finally {
      restore();
    }
  });
});
