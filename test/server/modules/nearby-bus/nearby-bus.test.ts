import { afterAll, afterEach, beforeEach, describe, expect, spyOn, test } from "bun:test";

import { installTestAuthz } from "../../../helpers/auth";
import { makeLine } from "./fixtures";

process.env.EMTU_BUSTIME_AUTH = "Basic test";
const restoreAuthz = await installTestAuthz();
const { nearbyBusRoutes } = await import("@server/modules/nearby-bus/index");
const emtu = await import("@server/modules/nearby-bus/service/emtu");
afterAll(() => restoreAuthz());

let fetchSpy: ReturnType<typeof spyOn>;
const respond = (handler: (url: string, init: RequestInit) => Response) => {
  fetchSpy = spyOn(globalThis, "fetch").mockImplementation(((u: unknown, i: RequestInit) =>
    Promise.resolve(handler(String(u), i))) as never);
};
afterEach(() => fetchSpy?.mockRestore());
// Another test file may have cached these lines with its own fixtures; start clean.
beforeEach(() => emtu.clearPortalCache());

describe("fetchPortalLine", () => {
  test("sends the credential, caches within the TTL and refetches after it", async () => {
    let headers: Headers | undefined;
    respond((_u, init) => {
      headers = new Headers(init.headers);
      return Response.json({ linhas: [{ codigo: "X1" }] });
    });
    expect(await emtu.fetchPortalLine("X1")).toEqual({ codigo: "X1" } as never);
    expect(headers?.get("authorization")).toBe("Basic test");
    await emtu.fetchPortalLine("X1");
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    const realNow = Date.now;
    Date.now = () => realNow() + 60_000;
    try {
      await emtu.fetchPortalLine("X1");
    } finally {
      Date.now = realNow;
    }
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  test("returns null for unknown lines", async () => {
    respond(() => Response.json({ linhas: [] }));
    expect(await emtu.fetchPortalLine("X2")).toBeNull();
  });

  test("throws on HTTP errors and on the empty body sent without credentials", async () => {
    respond(() => new Response("no", { status: 500 }));
    await expect(emtu.fetchPortalLine("X3")).rejects.toThrow("500");
    fetchSpy.mockRestore();
    respond(() => new Response(""));
    await expect(emtu.fetchPortalLine("X4")).rejects.toThrow("empty body");
  });
});

describe("EMTU site timetable", () => {
  const page = (id: string, wk: string, sat: string, sun: string) =>
    `<td id="${id}"><b>TEMPO DE PERCURSO</b>: 35 minutos<b>Dias Úteis</b></span><BR>${wk}<b>Sábados</b><BR>${sat}` +
    `<b>Domingos e Feriados</b><BR>${sun}</td>`;
  const linePage = page("horarioIda", "04:35&nbsp;04:55", "05:15", "05:45") + page("horarioVolta", "03:45", "", "04:25");
  const blankRoute = (sentido: "ida" | "volta", wk = "") =>
    ({ sentido, horariosdiasuteis: wk, horariossabados: "", horariosdomingosferiados: "" });

  test("parses both directions' three tables", () => {
    expect(emtu.parseTimetable(linePage)).toEqual({
      ida: { weekday: "04:35,04:55", saturday: "05:15", sunday: "05:45" },
      volta: { weekday: "03:45", saturday: "", sunday: "04:25" },
    });
    expect(emtu.parseTimetable("")).toEqual({
      ida: { weekday: "", saturday: "", sunday: "" },
      volta: { weekday: "", saturday: "", sunday: "" },
    });
  });

  test("fills only the tables the portal left blank, found through the line's cities, cached for a day", async () => {
    const urls: string[] = [];
    respond((url) => {
      urls.push(url);
      if (url.includes("bustime")) {
        return Response.json({ linhas: [{ codigo: "381", rotas: [blankRoute("ida", "9:00"), blankRoute("volta")] }] });
      }
      if (url.includes("serv=linhas")) {
        return Response.json({ linhas: [{ codigo: "381", origem: "RIBEIRAO PIRES (TERMINAL)", destino: "SUZANO (BARUEL)" }] });
      }
      if (url.includes("resultado.htm")) return new Response("AbreJanelaAvaliacaoLinhas('381','/x?numlinha=52599&tipo=')");
      return new Response(new TextEncoder().encode(linePage));
    });
    const line = (await emtu.fetchPortalLine("381"))!;
    expect(line.rotas.map((r) => [r.horariosdiasuteis, r.horariossabados, r.horariosdomingosferiados])).toEqual([
      ["9:00", "05:15", "05:45"], // the portal's own weekday table is kept
      ["03:45", "", "04:25"],
    ]);
    expect(urls.some((u) => u.includes("cidadede=RIBEIRAO%20PIRES&cidadeate=SUZANO"))).toBe(true);
    expect(urls.some((u) => u.includes("numlinha=52599"))).toBe(true);

    const realNow = Date.now;
    Date.now = () => realNow() + 60_000; // past the portal's TTL, within the site's day
    try {
      await emtu.fetchPortalLine("381");
    } finally {
      Date.now = realNow;
    }
    expect(urls.filter((u) => u.includes("numlinha=52599"))).toHaveLength(1);
  });

  test("keeps the line as sent when the site fails, does not list it, or the catalog lacks it", async () => {
    const portal = Response.json({ linhas: [{ codigo: "381", rotas: [blankRoute("ida")] }] });
    const catalog = { linhas: [{ codigo: "381", origem: "A", destino: "B" }] };
    const cases: ((url: string) => Response)[] = [
      (url) => (url.includes("serv=linhas") ? Response.json(catalog) : new Response("down", { status: 503 })),
      (url) => (url.includes("serv=linhas") ? Response.json(catalog) : new Response("no lines here")),
      (url) => (url.includes("serv=linhas") ? Response.json({ linhas: [] }) : new Response("")),
    ];
    for (const site of cases) {
      emtu.clearPortalCache();
      fetchSpy?.mockRestore();
      respond((url) => (url.includes("bustime") ? portal.clone() : site(url)));
      expect((await emtu.fetchPortalLine("381"))!.rotas[0]!.horariossabados).toBe("");
    }
  });
});

describe("GET /api/nearby-bus", () => {
  const call = (q: string) => nearbyBusRoutes.handle(new Request(`http://localhost/api/nearby-bus${q}`));
  const portal = (url: string) =>
    Response.json({ linhas: url.endsWith("215") ? [] : [makeLine(Date.now(), { codigo: "NB" })] });

  test("returns the stops near the position, skipping lines the portal does not know", async () => {
    respond(portal);
    const res = await call("?lat=-23.62&lng=-46.3");
    expect(res.status).toBe(200);
    const body = (await res.json()) as { stops: { line: string; direction: string }[] };
    expect(body.stops.map((s) => `${s.line}/${s.direction}`)).toEqual(["NB/volta"]);
  });

  test("map-config exposes the Google Maps key, or null when unset", async () => {
    const get = async () => (await nearbyBusRoutes.handle(new Request("http://localhost/api/nearby-bus/map-config"))).json();
    delete process.env.GOOGLE_MAPS_API_KEY;
    expect(await get()).toEqual({ apiKey: null });
    process.env.GOOGLE_MAPS_API_KEY = "maps-key";
    expect(await get()).toEqual({ apiKey: "maps-key" });
    delete process.env.GOOGLE_MAPS_API_KEY;
  });

  test("validates the coordinates", async () => {
    respond(portal);
    expect((await call("?lat=abc&lng=-46.3")).status).toBe(422);
    expect((await call("?lat=-23.6")).status).toBe(422);
  });
});

describe("GET /api/nearby-bus/lines", () => {
  test("returns timetable and fleet per line", async () => {
    // The route reads `new Date()`; another file may leave `Date.now` patched.
    respond((url) => Response.json({ linhas: url.endsWith("215") ? [] : [makeLine(new Date().getTime())] }));
    const res = await nearbyBusRoutes.handle(new Request("http://localhost/api/nearby-bus/lines"));
    const body = (await res.json()) as { lines: { line: string; fleet: object }[] };
    expect(body.lines.map((l) => l.line)).toEqual(["381"]);
    expect(body.lines[0]!.fleet).toEqual({ active: 4, offRoute: 1, stale: 1 });
  });

  test("looks up any line by code, leaving out unknown ones, with fare and operator", async () => {
    const asked: string[] = [];
    respond((url) => {
      const code = new URL(url).searchParams.get("linha")!;
      asked.push(code);
      return Response.json({ linhas: code === "999" ? [] : [makeLine(new Date().getTime(), { codigo: code, tarifa: 6.35, consorcio: "NEXT" })] });
    });
    const res = await nearbyBusRoutes.handle(new Request("http://localhost/api/nearby-bus/lines?codes=287&codes=999"));
    const body = (await res.json()) as { lines: { line: string; fare: number; operator: string }[] };
    expect(asked).toEqual(["287", "999"]);
    expect(body.lines).toMatchObject([{ line: "287", fare: 6.35, operator: "NEXT" }]);
  });

  test("validates the codes", async () => {
    const call = (q: string) => nearbyBusRoutes.handle(new Request(`http://localhost/api/nearby-bus/lines?codes=${q}`));
    expect((await call("a%20b")).status).toBe(422);
    expect((await call("1,2,3,4,5,6,7,8,9,10,11")).status).toBe(422);
    expect((await call("ok,a%20b")).status).toBe(422);
  });
});

describe("line catalog", () => {
  test("maps the EMTU list, caches it for a day and serves it on /catalog", async () => {
    let url = "";
    respond((u) => {
      url = u;
      return Response.json({ linhas: [{ codigo: "287", origem: "SANTO ANDRE (OESTE)", destino: "DIADEMA", sentido: "IDA" }] });
    });
    const res = await nearbyBusRoutes.handle(new Request("http://localhost/api/nearby-bus/catalog"));
    expect(await res.json()).toEqual({ lines: [{ code: "287", origin: "SANTO ANDRE (OESTE)", destination: "DIADEMA" }] });
    expect(url).toBe("https://www.emtu.sp.gov.br/servicos/webser2.asp?serv=linhas");
    await emtu.fetchLineCatalog();
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    const realNow = Date.now;
    Date.now = () => realNow() + 25 * 3_600_000;
    try {
      await emtu.fetchLineCatalog();
    } finally {
      Date.now = realNow;
    }
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  test("an empty body is an empty list; HTTP errors throw", async () => {
    respond(() => Response.json({}));
    expect(await emtu.fetchLineCatalog()).toEqual([]);
    emtu.clearPortalCache();
    fetchSpy.mockRestore();
    respond(() => new Response("no", { status: 502 }));
    await expect(emtu.fetchLineCatalog()).rejects.toThrow("502");
  });
});
