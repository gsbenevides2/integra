import * as authz from "@server/shared/authz";

import {
  afterAll,
  afterEach,
  beforeEach,
  describe,
  expect,
  spyOn,
  test,
} from "bun:test";

import { makeContext, provideEnv, runTool } from "./helpers";

afterAll(provideEnv(["MOTIVA_API_KEY", "EMTU_BUSTIME_AUTH"]));

const { transitTools } = await import("@server/modules/assistant/tools/transit");
const { clearTrainCache } = await import(
  "@server/modules/motiva-trilhos/service/motiva"
);
const { clearPortalCache } = await import(
  "@server/modules/nearby-bus/service/emtu"
);

const spies: { mockRestore: () => void }[] = [];
const spy = (obj: object, key: string): any => {
  const s = spyOn(obj as never, key as never);
  spies.push(s);
  return s;
};

beforeEach(() => {
  spy(authz, "hasRouteGrant").mockResolvedValue(true);
  clearTrainCache();
  clearPortalCache();
});
afterEach(() => {
  spies.splice(0).forEach((s) => s.mockRestore());
  // Leave no cached fixture behind for the route tests that run after this file.
  clearTrainCache();
  clearPortalCache();
});

/** A portal payload with one route and a live vehicle for the 381 line. */
function busPortalBody() {
  return JSON.stringify({
    linhas: [
      {
        codigo: "381",
        velocidadeMedia: 20,
        veiculos: [
          {
            prefixo: "V1",
            sentidoLinha: "volta",
            latitude: -23.62,
            longitude: -46.3,
            // new Date(): other suites leave Date.now spied, which would make the vehicle look stale.
            dataUltimaTransmissao: new Date().getTime(),
            dentroRota: true,
          },
        ],
        rotas: [
          {
            sentido: "volta",
            destino: "SUZANO",
            encode: "_p~iF~ps|U_ulLnnqC_mqNvxq`@",
            pontos: [
              { latitude: -23.6, longitude: -46.3, endereco: "Início" },
              { latitude: -23.62, longitude: -46.3, endereco: "Ponto 12" },
              { latitude: -23.7, longitude: -46.4, endereco: "Fim" },
            ],
            horariosdiasuteis: "07:00,07:30,08:00",
            horariossabados: "08:00",
            horariosdomingosferiados: "09:00",
          },
        ],
      },
    ],
  });
}

describe("transit tools", () => {
  test("status_trens_motiva maps the commute legs", async () => {
    const fetchSpy = spy(globalThis, "fetch");
    fetchSpy.mockImplementation(async () =>
      new Response(
        JSON.stringify({
          Data: [
            {
              direction: "Vila Sônia Profa. Elisabeth Tenreiro",
              expectedArrivalTime: new Date(Date.now() + 120_000).toISOString(),
            },
            { direction: "Varginha", expectedArrivalTime: "" },
          ],
        }),
      ),
    );
    const ctx = makeContext();
    const result = await runTool(transitTools(ctx), "status_trens_motiva");
    expect(result).toHaveProperty("trajetos");
    expect((result.trajetos as unknown[]).length).toBeGreaterThan(0);
    expect(ctx.actions[0]?.summary).toContain("Consultou os próximos trens");
  });

  test("onibus_proximos maps the nearby stops", async () => {
    const fetchSpy = spy(globalThis, "fetch");
    fetchSpy.mockImplementation(async () => new Response(busPortalBody()));
    const ctx = makeContext();
    const result = await runTool(transitTools(ctx), "onibus_proximos", {
      latitude: -23.62,
      longitude: -46.3,
    });
    const paradas = result.paradas as Array<Record<string, unknown>>;
    expect(paradas.length).toBeGreaterThan(0);
    expect(paradas[0]).toMatchObject({ linha: "381", direcao: "volta", destino: "SUZANO" });
    expect(ctx.actions[0]?.summary).toContain("paradas de ônibus próximas");
  });
});
