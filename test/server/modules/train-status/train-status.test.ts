import { buildSegments } from "@server/modules/train-status/service/history";

import { afterAll, afterEach, beforeEach, describe, expect, mock, spyOn, test } from "bun:test";

import { installTestAuthz } from "../../../helpers/auth";
import { makeFakeDb } from "../../../helpers/modules-db";

let fake = makeFakeDb();
mock.module("@server/db", () => ({ db: new Proxy({}, { get: (_t, p) => (fake.db as never)[p] }) }));

const { processCCRLines } = await import("@server/modules/train-status/service/fetchers/ccr");
const { processCPTMLines } = await import("@server/modules/train-status/service/fetchers/cptm");
const { processLiaUniLines } = await import("@server/modules/train-status/service/fetchers/liauni");
const { processMetroLines } = await import("@server/modules/train-status/service/fetchers/metro");
const { processTICLines } = await import("@server/modules/train-status/service/fetchers/tic");
const { processTriviaLines } = await import("@server/modules/train-status/service/fetchers/trivia");
const { getTrainLinesStatus } = await import("@server/modules/train-status/service/fetchers");
let override: (() => Promise<never[]>) | undefined;
mock.module("@server/modules/train-status/service/fetchers", () => ({
  getTrainLinesStatus: () => (override ? override() : getTrainLinesStatus()),
}));
const { TrainStatusService } = await import("@server/modules/train-status/service/checks");
const { checkTrainLinesStatus } = await import("@server/modules/train-status/jobs/checkStatus");
const restoreAuthz = await installTestAuthz();
const { trainStatusRoutes } = await import("@server/modules/train-status/index");
const { TRAIN_LINES } = await import("@server/modules/train-status/model");

afterAll(() => restoreAuthz());

let fetchSpy: ReturnType<typeof spyOn>;
function respond(handler: (url: string) => Response) {
  fetchSpy = spyOn(globalThis, "fetch").mockImplementation(((u: unknown) =>
    Promise.resolve(handler(String(u)))) as never);
}
afterEach(() => fetchSpy?.mockRestore());

const ccrBody = {
  data: {
    concessoes: [
      {
        linhas: [
          { numero: 4, statusLinha: { status: "Operação normal", descricao: "ok" } },
          { numero: "5", statusLinha: { status: "Paralisada" } },
        ],
      },
    ],
  },
};
const cptmBody = [
  { linhaId: 10, status: "Velocidade reduzida", descricao: "slow" },
  { linhaId: 11, status: "Operação normal", descricao: "" },
];
const liaBody = { data: { listItem: [{ status: "Operação normal", description: "d" }] } };
const triviaBody = {
  data: {
    listItem: [
      { code: "11", status: "Atividade Programada", description: "intervalos maiores" },
      { code: "12", status: "Operação Normal", description: "" },
      { code: "0", status: "Operação Normal", description: "" }, // Expresso Aeroporto: not a numbered line
    ],
  },
};
const ticBody = { data: [{ status: { name: "Paralisada" }, description: null }] };
const metroHtml = `
<div class="direto-metro">
  <div class="linha">
    <div class="linha-numero" style="background-color: red">1</div>
    <div class="linha-nome">Azul</div>
    <div class="linha-info" data-bs-title='<span class="title">Metro</span><span class="description">desc</span><span class="date">hoje</span>'></div>
    <div class="linha-situacao">Operação normal</div>
    <div class="linha-situacao-icon" style="background-color: green"></div>
  </div>
  <div class="linha">
    <div class="linha-numero">2</div>
    <div class="linha-nome">Verde</div>
    <div class="linha-situacao">Paralisada</div>
    <div class="linha-situacao-icon"></div>
  </div>
  <div class="linha">
    <div class="linha-numero">17</div>
    <div class="linha-nome">Ouro</div>
    <div class="linha-situacao">Operação Diferenciada</div>
    <div class="linha-situacao-icon"></div>
  </div>
</div>`;

function routeAll(url: string): Response {
  if (url.includes("ccr")) return Response.json(ccrBody);
  if (url.includes("cptm")) return Response.json(cptmBody);
  if (url.includes("linhauni")) return Response.json(liaBody);
  if (url.includes("tictrens")) return Response.json(ticBody);
  if (url.includes("triviatrens")) return Response.json(triviaBody);
  return new Response(metroHtml);
}

describe("fetchers", () => {
  test("ccr", async () => {
    respond(() => Response.json(ccrBody));
    const r = await processCCRLines();
    expect(r.find((l) => l.codigo === 4)).toMatchObject({ status: "OK", descricao: "ok" });
    expect(r.find((l) => l.codigo === 5)).toMatchObject({ status: "CRITICAL", descricao: "" });
    expect(r.find((l) => l.codigo === 8)).toMatchObject({ status: "UNKNOWN", situacao: "" });
  });
  test("cptm", async () => {
    respond(() => Response.json(cptmBody));
    const r = await processCPTMLines();
    expect(r.find((l) => l.codigo === 10)?.status).toBe("WARNING");
    expect(r.map((l) => l.codigo)).toEqual([10]); // 11, 12 and 13 moved to Trivia Trens
  });
  test("liauni with and without item", async () => {
    respond(() => Response.json(liaBody));
    expect((await processLiaUniLines())[0]).toMatchObject({ codigo: 6, status: "OK", descricao: "d" });
    fetchSpy.mockRestore();
    respond(() => Response.json({ data: { listItem: [] } }));
    expect((await processLiaUniLines())[0]).toMatchObject({ codigo: 6, status: "UNKNOWN", descricao: "" });
  });
  test("trivia matches by line code; a line it does not list is unknown", async () => {
    respond(() => Response.json(triviaBody));
    const r = await processTriviaLines();
    expect(r.map((l) => l.codigo)).toEqual([11, 12, 13]);
    expect(r[0]).toMatchObject({ status: "WARNING", situacao: "Atividade Programada", descricao: "intervalos maiores" });
    expect(r[1]).toMatchObject({ status: "OK", descricao: "" });
    expect(r[2]).toMatchObject({ status: "UNKNOWN", situacao: "" });
  });
  test("tic with and without item", async () => {
    respond(() => Response.json(ticBody));
    expect((await processTICLines())[0]).toMatchObject({ codigo: 7, status: "CRITICAL", descricao: "" });
    fetchSpy.mockRestore();
    respond(() => Response.json({ data: [] }));
    expect((await processTICLines())[0]).toMatchObject({ codigo: 7, status: "UNKNOWN" });
  });
  test("metro parses html", async () => {
    respond(() => new Response(metroHtml));
    const r = await processMetroLines();
    expect(r.find((l) => l.codigo === 1)).toMatchObject({ status: "OK", descricao: "desc" });
    expect(r.find((l) => l.codigo === 2)).toMatchObject({ status: "CRITICAL", descricao: "" });
    expect(r.find((l) => l.codigo === 3)).toMatchObject({ status: "UNKNOWN" });
    expect(r.find((l) => l.codigo === 17)).toMatchObject({ status: "OK", situacao: "Operação Diferenciada" }); // its usual state
  });
  test("index merges all, sorted", async () => {
    respond(routeAll);
    const r = await getTrainLinesStatus();
    expect(r.map((l) => l.codigo)).toEqual(TRAIN_LINES.map((l) => l.code).sort((a, b) => a - b));
  });
});

test("buildSegments", () => {
  const mk = (status: "OK" | "WARNING", m: number) => ({
    status,
    situation: "s",
    description: null,
    checkedAt: new Date(Date.UTC(2026, 0, 1, 0, m)),
  });
  const segs = buildSegments([mk("OK", 0), mk("OK", 1), mk("WARNING", 2)]);
  expect(segs).toHaveLength(2);
  expect(segs[0]!.endedAt).toBe("2026-01-01T00:02:00.000Z");
  expect(segs[1]!.endedAt).toBeNull();
});

describe("TrainStatusService", () => {
  beforeEach(() => {
    fake = makeFakeDb();
  });

  test("checkAll inserts, and skips when no lines", async () => {
    respond(routeAll);
    await TrainStatusService.checkAll();
    expect(fake.calls).toContain("values");
  });

  test("checkAll with empty result does not insert", async () => {
    override = async () => [];
    await TrainStatusService.checkAll();
    override = undefined;
    expect(fake.calls).not.toContain("values");
  });

  test("job delegates to checkAll", async () => {
    respond(routeAll);
    await checkTrainLinesStatus();
    expect(fake.calls).toContain("values");
  });

  test("listLatest sorts by code", async () => {
    TRAIN_LINES.forEach((l, i) => fake.push(i === 0 ? [{ lineCode: 3 }] : i === 1 ? [{ lineCode: 1 }] : []));
    expect(await TrainStatusService.listLatest()).toEqual([{ lineCode: 1 }, { lineCode: 3 }]);
  });

  test("getHistory", async () => {
    const checks = Array.from({ length: 100 }, (_, i) => ({
      status: "OK",
      situation: "s",
      description: null,
      checkedAt: new Date(Date.UTC(2026, 0, 1, 0, 100 - i)),
    }));
    fake.push(checks, []);
    const full = await TrainStatusService.getHistory(1, new Date());
    expect(full.hasMore).toBe(true);
    expect(full.nextCursor).toBe(checks[99]!.checkedAt.toISOString());
    expect(await TrainStatusService.getHistory(1, new Date())).toMatchObject({
      hasMore: false,
      nextCursor: null,
    });
  });

  test("failureSummary: per-day and per-hour incident share, null when unchecked", async () => {
    const now = new Date("2026-12-20T15:00:00Z"); // 12:00 in São Paulo
    fake.push([
      { lineCode: 4, day: "2026-12-20", hour: 8, total: 4, incidents: 1 },
      { lineCode: 4, day: "2026-12-20", hour: 9, total: 4, incidents: 3 },
      { lineCode: 4, day: "2026-12-19", hour: 8, total: 2, incidents: 0 },
    ]);
    const summary = await TrainStatusService.failureSummary(7, now);
    expect(summary.days).toEqual(["2026-12-14", "2026-12-15", "2026-12-16", "2026-12-17", "2026-12-18", "2026-12-19", "2026-12-20"]);
    const l4 = summary.lines.find((l) => l.lineCode === 4)!;
    expect(l4.byDay).toEqual([null, null, null, null, null, 0, 0.5]);
    expect(l4.byHour[8]).toBe(1 / 6);
    expect(l4.byHour[9]).toBe(0.75);
    expect(l4.byHour[0]).toBeNull();
    expect(summary.lines.find((l) => l.lineCode === 1)!.byDay.every((v) => v === null)).toBe(true);
    expect(fake.calls).toContain("groupBy");
  });

  test("constructor", () => {
    expect(new (TrainStatusService as never as new () => object)()).toBeObject();
  });
});

describe("routes", () => {
  beforeEach(() => {
    fake = makeFakeDb();
  });
  const call = (p: string) => trainStatusRoutes.handle(new Request(`http://localhost${p}`));
  test("lines", async () => {
    TRAIN_LINES.forEach((_, i) => fake.push(i === 0 ? [{ lineCode: 1 }] : []));
    expect(await (await call("/api/train-status/lines")).json()).toEqual([{ lineCode: 1 }]);
  });
  test("refresh", async () => {
    respond(routeAll);
    const res = await trainStatusRoutes.handle(new Request("http://localhost/api/train-status/refresh", { method: "POST" }));
    expect(await res.json()).toEqual({ ok: true });
    expect(fake.calls).toContain("values");
  });
  test("history summary: 7 days by default, 30 allowed, anything else rejected", async () => {
    fake.push([], []);
    expect((await (await call("/api/train-status/history/summary")).json()).days).toHaveLength(7);
    expect((await (await call("/api/train-status/history/summary?days=30")).json()).days).toHaveLength(30);
    expect((await call("/api/train-status/history/summary?days=12")).status).toBe(422);
  });
  test("history with and without before", async () => {
    fake.push([], []);
    const a = await call("/api/train-status/1/history?before=2026-01-01T00:00:00Z");
    expect((await a.json()).checks).toEqual([]);
    const b = await call("/api/train-status/1/history");
    expect((await b.json()).hasMore).toBe(false);
  });
});
