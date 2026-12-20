import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { cleanup, fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, test } from "bun:test";

import { fail, useApi } from "../../../helpers/dash-api";
import { renderWithProviders } from "../../../helpers/public-render";

const { FailureHistory } = await import("@public/dashboards/train-status/FailureHistory");

const summary = (days: number) => ({
  days: Array.from({ length: days }, (_, i) => `2026-12-${String(i + 1).padStart(2, "0")}`),
  lines: [
    { lineCode: 4, byDay: Array.from({ length: days }, (_, i) => (i === 0 ? null : i === 1 ? 0 : 0.5)), byHour: Array(24).fill(0.25) },
    { lineCode: 99, byDay: Array(days).fill(null), byHour: Array(24).fill(null) },
  ],
});
let reply: (days: string) => unknown = (d) => summary(Number(d));
const calls = useApi({ "GET /api/train-status/history/summary": (c) => reply(c.query.days!) });

afterEach(() => {
  cleanup();
  reply = (d) => summary(Number(d));
});

describe("FailureHistory", () => {
  test("draws the per-day and per-hour heatmaps", async () => {
    renderWithProviders(<FailureHistory />);
    screen.getByText("Buscando histórico…");
    await screen.findByText("Por dia");
    screen.getByText("Por hora do dia");
    screen.getByLabelText("Linha 4, 2026-12-01: sem verificações");
    screen.getByLabelText("Linha 4, 2026-12-02: 0% das verificações com problema");
    screen.getByLabelText("Linha 4, 2026-12-03: 50% das verificações com problema");
    screen.getByLabelText("Linha 4, 00h: 25% das verificações com problema");
    expect(calls[0]!.query.days).toBe("7");
  });

  test("switches to 30 days, labelling every fifth day", async () => {
    renderWithProviders(<FailureHistory />);
    await screen.findByText("Por dia");
    fireEvent.click(screen.getByRole("tab", { name: "30 dias" }));
    await screen.findByLabelText("Linha 4, 2026-12-30: 50% das verificações com problema");
    expect(calls.at(-1)!.query.days).toBe("30");
    screen.getByText("26");
    expect(screen.queryByText("27")).toBeNull();
  });

  test("toasts when the request fails", async () => {
    reply = () => fail();
    renderWithProviders(<FailureHistory />);
    await screen.findByText("Falha ao buscar o histórico");
  });
});
