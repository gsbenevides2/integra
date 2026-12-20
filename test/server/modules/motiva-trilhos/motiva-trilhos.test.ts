import { afterAll, afterEach, beforeEach, describe, expect, spyOn, test } from "bun:test";

import { installTestAuthz } from "../../../helpers/auth";

process.env.MOTIVA_API_KEY = "test-key";
const restoreAuthz = await installTestAuthz();
const { motivaTrilhosRoutes } = await import("@server/modules/motiva-trilhos/index");
const motiva = await import("@server/modules/motiva-trilhos/service/motiva");
afterAll(() => restoreAuthz());

let fetchSpy: ReturnType<typeof spyOn>;
const respond = (handler: (url: string, init: RequestInit) => Response) => {
  fetchSpy = spyOn(globalThis, "fetch").mockImplementation(((u: unknown, i: RequestInit) =>
    Promise.resolve(handler(String(u), i))) as never);
};
afterEach(() => fetchSpy?.mockRestore());
// Another test file may have cached these legs with its own fixtures; start clean.
beforeEach(() => motiva.clearTrainCache());

const entriesFor = (url: string) => {
  if (url.includes("/LUZ")) return [{ direction: "Vila Sônia Profa. Elisabeth Tenreiro", expectedArrivalTime: new Date(Date.now() + 3 * 60_000).toISOString() }];
  if (url.includes("/PIN")) return [{ direction: "Varginha", expectedArrivalTime: new Date(Date.now() + 2 * 60_000).toISOString() }];
  if (url.includes("/MRB")) return [{ direction: "Osasco", expectedArrivalTime: "" }];
  return []; // PIH: no matching direction in the fixture
};

describe("fetchNextTrain", () => {
  test("sends the key, caches within the TTL and refetches after it", async () => {
    let headers: Headers | undefined;
    respond((url, init) => {
      headers = new Headers(init.headers);
      return Response.json({ Data: [{ direction: "Vila Sônia Profa. Elisabeth Tenreiro", expectedArrivalTime: "" }] });
    });
    // A station not used by any COMMUTE_LEGS entry, so it doesn't share a cache key with the route test below.
    const leg = { concessionaire: "VQ" as const, track: "4" as const, station: "XYZ" };
    await motiva.fetchNextTrain(leg);
    expect(headers?.get("apim-api-key")).toBe("test-key");
    await motiva.fetchNextTrain(leg);
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    const realNow = Date.now;
    Date.now = () => realNow() + 60_000;
    try {
      await motiva.fetchNextTrain(leg);
    } finally {
      Date.now = realNow;
    }
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  test("throws on HTTP errors", async () => {
    respond(() => new Response("no", { status: 500 }));
    await expect(motiva.fetchNextTrain({ concessionaire: "VM" as const, track: "9" as const, station: "ZZZ" })).rejects.toThrow("500");
  });
});

describe("GET /api/motiva-trilhos", () => {
  test("returns an ETA per leg, undefined when the line has no matching direction or is closed", async () => {
    respond((url) => Response.json({ Data: entriesFor(url) }));
    const res = await motivaTrilhosRoutes.handle(new Request("http://localhost/api/motiva-trilhos"));
    expect(res.status).toBe(200);
    const body = (await res.json()) as { legs: { id: string; etaMin?: number }[] };
    expect(body.legs.map((l) => l.id)).toEqual(["luz-pinheiros", "pinheiros-morumbi", "morumbi-pinheiros", "pinheiros-luz"]);
    expect(body.legs[0]!.etaMin).toBeCloseTo(3, 0);
    expect(body.legs[1]!.etaMin).toBeCloseTo(2, 0);
    expect(body.legs[2]!.etaMin).toBeUndefined(); // "" expectedArrivalTime: line not operating
    expect(body.legs[3]!.etaMin).toBeUndefined(); // no entry matches this leg's direction
  });
});

describe("generalAlert", () => {
  test("is null for the empty notice and caches it for a minute", async () => {
    respond(() => Response.json({}));
    expect(await motiva.generalAlert()).toBeNull();
    expect(await motiva.generalAlert()).toBeNull();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  test("reads title/message, falling back to name/description/text", async () => {
    respond(() => Response.json({ title: " Greve ", message: "Linha 9 parada" }));
    expect(await motiva.generalAlert()).toEqual({ title: "Greve", message: "Linha 9 parada" });
    motiva.clearTrainCache();
    fetchSpy.mockRestore();
    respond(() => Response.json({ name: "Aviso", text: 3 }));
    expect(await motiva.generalAlert()).toEqual({ title: "Aviso", message: null });
    motiva.clearTrainCache();
    fetchSpy.mockRestore();
    respond(() => Response.json({ description: "Obras" }));
    expect(await motiva.generalAlert()).toEqual({ title: null, message: "Obras" });
  });

  test("throws on HTTP errors", async () => {
    respond(() => new Response("no", { status: 503 }));
    await expect(motiva.generalAlert()).rejects.toThrow("503");
  });
});

describe("motivaLines and lineDepartures", () => {
  const ccrLine = (id: string) => ({
    id,
    name: "Esmeralda",
    number: 9,
    ...(id === "CCRVM8e9-L9"
      ? { rgbColor: "#34AEA4", subtitle: "18 Paradas - 51 Min", tariff: { value: "R$ 5,40" } }
      : {}),
    stations: [
      { id: "osa", name: "Osasco", nextTrainCode: "VM-9-OSA-1|VM-9-OSA-2", connections: [{ lineName: "Linha 8", lineNumber: 8 }, { lineName: "Terminal" }] },
      { id: "pin", name: "Pinheiros", nextTrainCode: "VM-9-PIN-1|VM-9-PIN-2" },
      { id: "bad", name: "Falha", nextTrainCode: "VM-9-BAD-1" },
      { id: "var", name: "Varginha" },
    ],
  });
  const portal = (url: string) => {
    if (url.includes("/ccr-line/")) return Response.json(ccrLine(url.split("/").at(-1)!));
    if (url.endsWith("/BAD")) return new Response("no", { status: 500 });
    const soon = (m: number) => new Date(Date.now() + m * 60_000).toISOString();
    return Response.json({ Data: url.endsWith("/OSA")
      ? [{ direction: "Varginha", expectedArrivalTime: soon(5) }]
      : [{ direction: "Ósasco", expectedArrivalTime: soon(2) }, { direction: "Varginha", expectedArrivalTime: "" }] });
  };

  test("lists every line in order, with station codes, connections, summary, fare and color", async () => {
    respond(portal);
    const lines = await motiva.motivaLines();
    expect(lines.map((l) => l.id)).toEqual(["CCRVQ-L4", "CCRVM5e17-L5", "CCRVM8e9-L8", "CCRVM8e9-L9"]);
    const l9 = lines[3]!;
    expect(l9).toMatchObject({ color: "#34AEA4", summary: "18 paradas · 51 min", tariff: "R$ 5,40" });
    expect(l9.stations[0]).toEqual({
      id: "osa", name: "Osasco", code: "VM-9-OSA-1",
      connections: [{ line: 8, name: "Linha 8" }, { line: null, name: "Terminal" }],
    });
    expect(l9.stations[3]).toMatchObject({ code: null, connections: [] });
    expect(lines[0]).toMatchObject({ color: null, summary: null, tariff: null });
  });

  test("summary spaces a glued 'min'", async () => {
    respond(() => Response.json({ ...ccrLine("x"), subtitle: "16 Paradas - 34min" }));
    expect((await motiva.motivaLines())[0]!.summary).toBe("16 paradas · 34 min");
  });

  test("next train at each station towards either end, accent-insensitive; failures have no forecast", async () => {
    respond(portal);
    const { stations } = await motiva.lineDepartures("CCRVM8e9-L9");
    expect(stations.map((s) => s.id)).toEqual(["osa", "pin", "bad"]); // Varginha has no code
    expect(stations[0]!.toFirst).toBeUndefined();
    expect(stations[0]!.toLast).toBeCloseTo(5, 0);
    expect(stations[1]!.toFirst).toBeCloseTo(2, 0); // "Ósasco" is Osasco
    expect(stations[1]!.toLast).toBeUndefined(); // line closed: blank time
    expect(stations[2]).toEqual({ id: "bad", toFirst: undefined, toLast: undefined });
  });

  test("a line without stations has nothing to fetch", async () => {
    respond(() => Response.json({ id: "x", name: "x", number: 5, stations: [] }));
    expect(await motiva.lineDepartures("CCRVM5e17-L5")).toEqual({ stations: [] });
  });
});

describe("new routes", () => {
  const call = (p: string) => motivaTrilhosRoutes.handle(new Request(`http://localhost/api/motiva-trilhos${p}`));

  test("GET /alert", async () => {
    respond(() => Response.json({ title: "Greve" }));
    expect(await (await call("/alert")).json()).toEqual({ alert: { title: "Greve", message: null } });
  });

  test("GET /lines", async () => {
    respond(() => Response.json({ id: "X", name: "N", number: 4, stations: [] }));
    expect(((await (await call("/lines")).json()) as { lines: unknown[] }).lines).toHaveLength(4);
  });

  test("GET /lines/:lineId/departures validates the line", async () => {
    respond(() => Response.json({ id: "X", name: "N", number: 4, stations: [] }));
    expect(await (await call("/lines/CCRVQ-L4/departures")).json()).toEqual({ stations: [] });
    expect((await call("/lines/XX/departures")).status).toBe(422);
  });
});
