import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, test } from "bun:test";

import { fail, useApi } from "../../../helpers/dash-api";
import { renderWithProviders } from "../../../helpers/public-render";

const { NowTab, defaultTrip } = await import("@public/dashboards/transport/NowTab");

const legs = [
  { id: "luz-pinheiros", label: "Luz → Pinheiros", line: "4", trip: "to-work", etaMin: 3 },
  { id: "pinheiros-luz", label: "Pinheiros → Luz", line: "4", trip: "to-home", etaMin: 7 },
];
const stop = (over: object) => ({
  line: "381", direction: "volta", destination: "RIBEIRAO PIRES (TERMINAL)", otherEnd: "SUZANO",
  address: "a", lat: 0, lng: 0, path: "", distanceM: 10, terminal: false, arrivals: [], ...over,
});
const line = (lineCode: number, status: string, description: string | null = null) => ({
  lineCode, lineColor: "x", situation: `Situação ${lineCode}`, status, description, checkedAt: null,
});

const base = () => ({
  legs: { legs } as unknown,
  stops: { stops: [
    stop({ arrivals: [{ source: "live", etaMin: 2, vehicle: "A1" }] }),
    stop({ line: "215", arrivals: [{ source: "schedule", etaMin: 9, time: "10:30" }] }),
    stop({ line: "999", direction: "ida", arrivals: [] }),
  ] } as unknown,
  lines: [line(1, "CRITICAL"), line(4, "OK")] as unknown,
  alert: { alert: null } as unknown,
});
let r = base();
const calls = useApi({
  "GET /api/motiva-trilhos": () => r.legs,
  "GET /api/motiva-trilhos/alert": () => r.alert,
  "GET /api/nearby-bus": () => r.stops,
  "GET /api/train-status/lines": () => r.lines,
});

afterEach(() => {
  cleanup();
  r = base();
});

describe("defaultTrip", () => {
  test("morning goes to work, afternoon comes home", () => {
    expect(defaultTrip(new Date(2026, 0, 1, 7))).toBe("to-work");
    expect(defaultTrip(new Date(2026, 0, 1, 18))).toBe("to-home");
  });
});

describe("NowTab", () => {
  test("shows buses, the trip's trains and an all-clear when nothing is wrong", async () => {
    renderWithProviders(<NowTab />);
    screen.getByText("Buscando ônibus…");
    screen.getByText("Buscando próximos trens…");
    await screen.findByText("ao vivo");
    screen.getByText("2 min");
    screen.getByText("saída 10:30");
    screen.getByText("Sem mais horários hoje");
    screen.getByText("Linhas 2, 4, 9, 10 operando normalmente"); // line 1 is not on the commute

    const trip = screen.getByText(/Indo para o trabalho|Voltando para casa/).textContent;
    const toWork = trip === "Indo para o trabalho";
    screen.getByText(toWork ? "Luz → Pinheiros" : "Pinheiros → Luz");
    screen.getByText(toWork ? "Ônibus · Ponto da Pena" : "Ônibus · Terminal Ribeirão Pires");

    fireEvent.click(screen.getByRole("button", { name: "Inverter" }));
    await screen.findByText(toWork ? "Pinheiros → Luz" : "Luz → Pinheiros");
    screen.getByText(toWork ? "Voltando para casa" : "Indo para o trabalho");
    await waitFor(() =>
      expect(calls.filter((c) => c.path === "/api/nearby-bus").at(-1)!.query.lat).toBe(toWork ? "-23.712173" : "-23.639141"),
    );
  });

  test("flags commute lines in trouble and the Motiva notice", async () => {
    r.lines = [line(4, "WARNING", "Velocidade reduzida"), line(9, "CRITICAL"), line(1, "CRITICAL")];
    r.alert = { alert: { title: "Greve", message: null } };
    r.stops = { stops: [] };
    renderWithProviders(<NowTab />);
    await screen.findByText("Greve");
    screen.getByText("Linha 4-Amarela: Situação 4");
    screen.getByText(/Velocidade reduzida/);
    screen.getByText("Linha 9-Esmeralda: Situação 9");
    expect(screen.queryByText("Linha 1-Azul: Situação 1")).toBeNull();
    expect(screen.queryByText(/operando normalmente/)).toBeNull();
    screen.getByText("Nenhum ônibus neste ponto");
  });

  test("toasts when any source fails, keeping what it had", async () => {
    r.alert = fail();
    r.lines = fail();
    r.stops = fail();
    r.legs = fail();
    renderWithProviders(<NowTab />);
    await screen.findByText("Falha ao atualizar o trajeto");
    screen.getByText("Buscando ônibus…");
  });
});
