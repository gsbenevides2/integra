import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test } from "bun:test";

import { fail, useApi } from "../../../helpers/dash-api";
import { renderWithProviders } from "../../../helpers/public-render";

const { BusLines, EXTRA_LINES_KEY } = await import("@public/dashboards/nearby-bus/BusLines");

const overview = (over: object = {}) => ({
  line: "381",
  fare: null,
  operator: null,
  avgSpeedKmh: 22.4,
  fleet: { active: 3, offRoute: 1, stale: 2 },
  today: "weekday",
  routes: [
    { direction: "ida", destination: "SUZANO (BARUEL)", next: "10:30", schedule: { weekday: ["09:00", "10:30", "11:00", "00:20"], saturday: ["10:15"], sunday: [] } },
    { direction: "volta", destination: "RIBEIRAO PIRES", next: null, schedule: { weekday: ["06:00"], saturday: [], sunday: [] } },
  ],
  ...over,
});
const defaults = () => ({ lines: [overview(), overview({ line: "215", avgSpeedKmh: 0 })] });
let reply: unknown = defaults();
/** Answers a lookup of one code (the search) apart from the polled list. */
let lookup: (code: string) => unknown = (code) => ({
  lines: code === "999" ? [] : [overview({ line: code, fare: 6.35, operator: "NEXTMOBILIDADE" })],
});
let catalog: unknown = {
  lines: [{ code: "287", origin: "SANTO ANDRE (TERMINAL OESTE)", destination: "DIADEMA (TERMINAL)" }],
};
const calls = useApi({
  "GET /api/nearby-bus/catalog": () => catalog,
  "GET /api/nearby-bus/lines": (c) => {
    const codes = c.search.getAll("codes");
    if (codes.length === 1) return lookup(codes[0]!);
    if (reply && typeof reply === "object" && "__status" in reply) return reply;
    return { lines: [...defaults().lines, ...codes.slice(2).map((l) => overview({ line: l, fare: 6.35, operator: "NEXTMOBILIDADE" }))] };
  },
});

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  reply = defaults();
  catalog = { lines: [{ code: "287", origin: "SANTO ANDRE (TERMINAL OESTE)", destination: "DIADEMA (TERMINAL)" }] };
  lookup = (code) => ({ lines: code === "999" ? [] : [overview({ line: code, fare: 6.35, operator: "NEXTMOBILIDADE" })] });
});

describe("BusLines", () => {
  test("shows fleet and today's timetable, marking the next and past departures", async () => {
    renderWithProviders(<BusLines />);
    screen.getByText("Buscando horários…");
    await screen.findByText("381");
    expect(screen.getAllByText("3 ônibus rodando")).toHaveLength(2);
    screen.getByText("1 fora da rota · 2 sem sinal · média 22 km/h");
    screen.getByText("1 fora da rota · 2 sem sinal");
    const next = screen.getAllByText("10:30")[0]!;
    expect(next.className).toContain("bg-green-900");
    expect(screen.getAllByText("09:00")[0]!.className).toContain("opacity-40");
    expect(screen.getAllByText("06:00")[0]!.className).toContain("opacity-40");
    expect(screen.getAllByText("00:20")[0]!.className).not.toContain("opacity-40"); // after midnight, still ahead
    screen.getAllByText("Saídas para Suzano");
  });

  test("other days have no highlight; empty days say so", async () => {
    renderWithProviders(<BusLines />);
    await screen.findByText("381");
    fireEvent.click(screen.getAllByRole("tab", { name: "Sábado" })[0]!);
    expect(screen.getAllByText("10:15")[0]!.className).not.toContain("opacity-40");
    fireEvent.click(screen.getAllByRole("tab", { name: "Domingo/feriado" })[0]!);
    expect(screen.getAllByText("Sem horários neste dia").length).toBeGreaterThan(0);
  });

  test("toasts when the request fails", async () => {
    reply = fail();
    renderWithProviders(<BusLines />);
    await screen.findByText("Falha ao buscar os horários");
  });

  test("looks up another line, keeps it across visits and removes it", async () => {
    renderWithProviders(<BusLines />);
    await screen.findByText("381");
    expect(calls.find((c) => c.path.endsWith("/lines"))!.search.getAll("codes")).toEqual(["381", "215"]);
    fireEvent.change(screen.getByLabelText("Linha da EMTU"), { target: { value: " 287 " } });
    fireEvent.click(screen.getByRole("button", { name: "Consultar" }));
    await screen.findByText("Tarifa R$ 6,35 · Operada por NEXTMOBILIDADE");
    expect(JSON.parse(localStorage.getItem(EXTRA_LINES_KEY)!)).toEqual(["287"]);
    expect((screen.getByLabelText("Linha da EMTU") as HTMLInputElement).value).toBe("");

    cleanup();
    renderWithProviders(<BusLines />);
    await screen.findByText("287");
    fireEvent.click(screen.getByLabelText("Remover linha 287"));
    expect(screen.queryByText("287")).toBeNull(); // at once, without waiting for the next reply
    expect(localStorage.getItem(EXTRA_LINES_KEY)).toBe("[]");
  });

  test("rejects invalid, repeated and unknown lines", async () => {
    renderWithProviders(<BusLines />);
    await screen.findByText("381");
    const ask = (v: string) => {
      fireEvent.change(screen.getByLabelText("Linha da EMTU"), { target: { value: v } });
      fireEvent.click(screen.getByRole("button", { name: "Consultar" }));
    };
    ask("a b");
    await screen.findByText("Digite o número da linha, como 287 ou 030");
    ask("381");
    await screen.findByText("A linha 381 já está na lista");
    ask("999");
    await screen.findByText("Linha 999 não encontrada na EMTU");
    lookup = () => fail();
    ask("287");
    await screen.findByText("Falha ao buscar a linha");
    expect(localStorage.getItem(EXTRA_LINES_KEY)).toBeNull();
  });

  test("ignores a corrupt saved list and caps the extra lines", async () => {
    localStorage.setItem(EXTRA_LINES_KEY, "{oops");
    const { unmount } = renderWithProviders(<BusLines />);
    await screen.findByText("381");
    expect(calls.at(-1)!.search.getAll("codes")).toEqual(["381", "215"]);
    unmount();

    localStorage.setItem(EXTRA_LINES_KEY, JSON.stringify(["1", "2", "3", "4", "5", "6", "7", "8", 9, "x y"]));
    renderWithProviders(<BusLines />);
    await screen.findByText("8");
    expect(calls.at(-1)!.search.getAll("codes")).toEqual(["381", "215", "1", "2", "3", "4", "5", "6", "7", "8"]);
    expect((screen.getByLabelText("Linha da EMTU") as HTMLInputElement).disabled).toBe(true);
  });

  test("a non-array saved value counts as empty", async () => {
    localStorage.setItem(EXTRA_LINES_KEY, "{}");
    renderWithProviders(<BusLines />);
    await screen.findByText("381");
    expect(calls.at(-1)!.search.getAll("codes")).toEqual(["381", "215"]);
  });

  test("picking a suggestion looks the line up right away", async () => {
    renderWithProviders(<BusLines />);
    await screen.findByText("381");
    await waitFor(() => expect(calls.some((c) => c.path.endsWith("/catalog"))).toBe(true));
    fireEvent.change(screen.getByLabelText("Linha da EMTU"), { target: { value: "diadema" } });
    fireEvent.click(await screen.findByRole("option", { name: /287/ }));
    await screen.findByText("Tarifa R$ 6,35 · Operada por NEXTMOBILIDADE");
    expect(JSON.parse(localStorage.getItem(EXTRA_LINES_KEY)!)).toEqual(["287"]);
  });

  test("without the catalog the field says suggestions are unavailable", async () => {
    catalog = fail();
    renderWithProviders(<BusLines />);
    await screen.findByText("381");
    await waitFor(() => expect(calls.some((c) => c.path.endsWith("/catalog"))).toBe(true));
    fireEvent.change(screen.getByLabelText("Linha da EMTU"), { target: { value: "28" } });
    screen.getByText("Sugestões indisponíveis: digite o número da linha");
  });
});
