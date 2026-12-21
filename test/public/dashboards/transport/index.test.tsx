import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { cleanup, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test } from "bun:test";

import { useApi } from "../../../helpers/dash-api";
import { renderWithProviders } from "../../../helpers/public-render";

const { TransportDashboard, transportDashboard, TAB_STORAGE_KEY } = await import("@public/dashboards/transport/index");

const calls = useApi({
  "GET /api/motiva-trilhos": () => ({ legs: [] }),
  "GET /api/motiva-trilhos/alert": () => ({ alert: null }),
  "GET /api/motiva-trilhos/lines": () => ({ lines: [] }),
  "GET /api/nearby-bus": () => ({ stops: [] }),
  "GET /api/nearby-bus/lines": () => ({ lines: [] }),
  "GET /api/nearby-bus/catalog": () => ({ lines: [] }),
  "GET /api/nearby-bus/map-config": () => ({ apiKey: null }),
  "GET /api/train-status/lines": () => [],
  "GET /api/train-status/history/summary": () => ({ days: [], lines: [] }),
});

beforeEach(() => localStorage.clear());
afterEach(() => cleanup());

describe("TransportDashboard", () => {
  test("opens on Agora and only the open tab fetches", async () => {
    expect(transportDashboard).toMatchObject({ id: "transport", name: "Transporte" });
    renderWithProviders(<TransportDashboard />);
    await screen.findByText("Nenhum ônibus neste ponto");
    expect(calls.some((c) => c.path.startsWith("/api/train-status/history"))).toBe(false);
    fireEvent.click(screen.getByLabelText("Abrir menu"));
  });

  test("each tab renders its content and the choice is remembered", async () => {
    renderWithProviders(<TransportDashboard />);
    fireEvent.click(screen.getByRole("tab", { name: "Linhas" }));
    await screen.findByText("Nenhuma linha de trem acompanhada ainda");
    fireEvent.click(screen.getByRole("tab", { name: "EMTU" }));
    await screen.findByText("Horários e frota");
    fireEvent.click(screen.getByRole("tab", { name: "Motiva" }));
    await screen.findByRole("tablist", { name: "Linha" });
    fireEvent.click(screen.getByRole("tab", { name: "Mapa" }));
    await screen.findByRole("img", { name: "Mapa da rede de trilhos" });
    fireEvent.click(screen.getByRole("tab", { name: "Histórico" }));
    await screen.findByText("Por dia");
    expect(localStorage.getItem(TAB_STORAGE_KEY)).toBe("history");

    cleanup();
    renderWithProviders(<TransportDashboard />);
    await screen.findByText("Por dia");
  });

  test("ignores an unknown saved tab", async () => {
    localStorage.setItem(TAB_STORAGE_KEY, "nope");
    renderWithProviders(<TransportDashboard />);
    await screen.findByText("Nenhum ônibus neste ponto");
  });
});
