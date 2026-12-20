import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { cleanup, fireEvent, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, test } from "bun:test";

import { fail, useApi } from "../../../helpers/dash-api";
import { renderWithProviders } from "../../../helpers/public-render";

const { LineDiagram, shortName } = await import("@public/dashboards/motiva-trilhos/LineDiagram");

const st = (id: string, name: string, code: string | null, connections: object[] = []) => ({ id, name, code, connections });
const lines = () => ({
  lines: [
    {
      id: "CCRVQ-L4", number: 4, name: "Amarela", color: "#FCC540", summary: "10 paradas · 20 min", tariff: "R$ 5,40",
      stations: [
        st("vls", "Vila Sônia Profa. Elisabeth Tenreiro", "VQ-4-VLS-1", [{ line: null, name: "Terminal de ônibus integrado" }]),
        st("pih", "Pinheiros", "VQ-4-PIH-1", [{ line: 9, name: "Linha 9 - Esmeralda" }, { line: null, name: "Ciclovia" }, { line: null, name: "Futura integração" }]),
        st("frm", "Fradique", "VQ-4-FRM-1", [{ line: null, name: "Algo novo" }]),
        st("luz", "Luz", "VQ-4-LUZ-1"),
      ],
    },
    {
      id: "CCRVM5e17-L5", number: 5, name: "Lilás", color: null, summary: null, tariff: null,
      stations: [st("cpr", "Capão Redondo", null), st("ckb", "Chácara Klabin", null, [{ line: 2, name: "Linha 2" }])],
    },
  ],
});
let r = {
  lines: lines() as unknown,
  departures: { stations: [{ id: "vls", toLast: 0 }, { id: "pih", toFirst: 3, toLast: 7 }] } as unknown,
  status: [{ lineCode: 4, lineColor: "x", situation: "Operação normal", status: "OK", description: "tudo certo", checkedAt: null }] as unknown,
};
const reset = () => {
  r = {
    lines: lines(),
    departures: { stations: [{ id: "vls", toLast: 0 }, { id: "pih", toFirst: 3, toLast: 7 }] },
    status: [{ lineCode: 4, lineColor: "x", situation: "Operação normal", status: "OK", description: "tudo certo", checkedAt: null }],
  };
};
const calls = useApi({
  "GET /api/motiva-trilhos/lines": () => r.lines,
  "GET /api/motiva-trilhos/lines/:id/departures": () => r.departures,
  "GET /api/train-status/lines": () => r.status,
});

afterEach(() => {
  cleanup();
  reset();
});

describe("shortName", () => {
  test("drops sponsors and honorifics", () => {
    expect(shortName("Berrini - Casas Bahia")).toBe("Berrini");
    expect(shortName("Vila Sônia Profa. Elisabeth Tenreiro")).toBe("Vila Sônia");
  });
});

describe("LineDiagram", () => {
  test("shows line 4 with status, size, fare, connections and both-way ETAs", async () => {
    renderWithProviders(<LineDiagram />);
    screen.getByText("Buscando linhas da Motiva…");
    await screen.findByText("Linha 4-Amarela");
    screen.getByText("Operação normal");
    screen.getByText("tudo certo");
    screen.getByText("10 paradas · 20 min de ponta a ponta · Tarifa R$ 5,40");
    screen.getByText("↑ Vila Sônia");
    screen.getByText("↓ Luz");
    await screen.findByText("Agora");
    screen.getByText("3 min");
    screen.getByText("7 min");
    expect(screen.getAllByText("—").length).toBeGreaterThan(0);
    screen.getByTitle("Conexão com a Linha 9");
    screen.getByText("Ciclovia");
    expect(screen.getAllByText("Ônibus")).toHaveLength(1);
    expect(screen.queryByText("Futura integração")).toBeNull();
    expect(calls.find((c) => c.path.endsWith("/departures"))!.path).toBe("/api/motiva-trilhos/lines/CCRVQ-L4/departures");
  });

  test("line 5 has no forecast: says so and never asks for departures", async () => {
    r.status = null;
    renderWithProviders(<LineDiagram />);
    await screen.findByText("Linha 4-Amarela");
    const before = calls.filter((c) => c.path.endsWith("/departures")).length;
    fireEvent.click(within(screen.getByRole("tablist", { name: "Linha" })).getByRole("tab", { name: /Lilás/ }));
    screen.getByText("Linha 5-Lilás");
    screen.getByText(/A Motiva não publica a previsão de trens da Linha 5/);
    screen.getByTitle("Conexão com a Linha 2");
    expect(screen.queryByText(/Tarifa/)).toBeNull();
    expect(screen.queryByText(/↑/)).toBeNull();
    expect(calls.filter((c) => c.path.endsWith("/departures")).length).toBe(before);
  });

  test("an unknown status still gets a dot; toasts on failures", async () => {
    r.status = [{ lineCode: 4, situation: "?", status: null, description: null }];
    r.departures = fail();
    renderWithProviders(<LineDiagram />);
    await screen.findByText("Falha ao buscar os próximos trens");
    screen.getByText("Buscando próximos trens…");
    screen.getByText("?");
  });

  test("toasts when the lines fail", async () => {
    r.lines = fail();
    renderWithProviders(<LineDiagram />);
    await screen.findByText("Falha ao buscar as linhas da Motiva");
  });
});
