import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { cleanup, fireEvent, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, test } from "bun:test";

import { useApi } from "../../../helpers/dash-api";
import { renderWithProviders } from "../../../helpers/public-render";

const { NetworkMap } = await import("@public/dashboards/transport/NetworkMap");

let status: unknown = [
  { lineCode: 4, lineColor: "x", situation: "Operação normal", status: "OK", description: null, checkedAt: null },
  { lineCode: 9, lineColor: "x", situation: "Velocidade reduzida", status: "WARNING", description: null, checkedAt: null },
  { lineCode: 3, lineColor: "x", situation: "Paralisada", status: "CRITICAL", description: null, checkedAt: null },
];
useApi({ "GET /api/train-status/lines": () => status });

afterEach(() => cleanup());

/** The tap target of a station: its group, found through the <title> every stop carries. */
const stop = (name: string) => screen.getByText(name, { selector: "title" }).parentElement!;
const label = (name: string) => screen.queryByText(name, { selector: "text" });

describe("NetworkMap", () => {
  test("draws every line, with no incident marks on the map, and lists each line's situation", async () => {
    renderWithProviders(<NetworkMap />);
    screen.getByRole("img", { name: "Mapa da rede de trilhos" });
    expect(within(screen.getByRole("group", { name: "Linhas" })).getAllByRole("button")).toHaveLength(15);
    await screen.findByText("Velocidade reduzida");
    expect(document.querySelector("polyline[stroke-dasharray]")).toBeNull();
    // An interchange is one stop with a point per line.
    expect(stop("Palmeiras-Barra Funda").querySelectorAll("circle[r='1.8']")).toHaveLength(5);
  });

  test("tapping a station names it and shows its lines; tapping the map closes it", async () => {
    renderWithProviders(<NetworkMap />);
    await screen.findByText("Paralisada");
    expect(label("Pinheiros")).toBeNull(); // too small to name at first
    fireEvent.click(stop("Pinheiros"));
    expect(label("Pinheiros")).not.toBeNull();
    const panel = screen.getByText("Pinheiros", { selector: "p" }).parentElement!;
    within(panel).getByText("Amarela");
    within(panel).getByText("· Operação normal");
    within(panel).getByText("· Velocidade reduzida");
    fireEvent.click(screen.getByRole("img"));
    expect(screen.queryByText("Pinheiros", { selector: "p" })).toBeNull();
  });

  test("line 17 runs to Washington Luís with its branch to Congonhas, junction counted once", async () => {
    renderWithProviders(<NetworkMap />);
    await screen.findByText("Paralisada");
    fireEvent.click(stop("Washington Luís"));
    expect(within(screen.getByText("Washington Luís", { selector: "p" }).parentElement!).getByText("Ouro")).toBeTruthy();
    stop("Aeroporto de Congonhas");
    // Brooklin Paulista sits on both 17 paths but is a plain stop, not an interchange.
    expect(stop("Brooklin Paulista").querySelectorAll("circle[r='1.8']")).toHaveLength(0);
  });

  test("dragging with the mouse pans the map and the click ending it selects nothing", async () => {
    renderWithProviders(<NetworkMap />);
    await screen.findByText("Paralisada");
    const box = screen.getByRole("img").parentElement!;
    const scrolls: [number, number][] = [];
    box.scrollTo = ((x: number, y: number) => scrolls.push([x, y])) as never;
    const target = stop("Luz");
    fireEvent.pointerDown(target, { pointerType: "mouse", button: 0, clientX: 100, clientY: 100 });
    fireEvent.pointerMove(target, { clientX: 101, clientY: 101 }); // a jitter is not a drag
    expect(scrolls).toEqual([]);
    fireEvent.pointerMove(target, { clientX: 60, clientY: 80 });
    expect(scrolls.at(-1)).toEqual([40, 20]);
    fireEvent.pointerUp(target);
    fireEvent.click(target);
    expect(screen.queryByText("Luz", { selector: "p" })).toBeNull();

    // A plain click still selects, and moves without a press, touch or right button don't pan.
    fireEvent.pointerDown(target, { pointerType: "mouse", button: 0, clientX: 5, clientY: 5 });
    fireEvent.pointerUp(target);
    fireEvent.click(target);
    screen.getByText("Luz", { selector: "p" });
    fireEvent.pointerDown(target, { pointerType: "touch", button: 0 });
    fireEvent.pointerDown(target, { pointerType: "mouse", button: 2 });
    fireEvent.pointerMove(target, { clientX: 300, clientY: 300 });
    fireEvent.pointerCancel(target);
    expect(scrolls).toHaveLength(1);
  });

  test("a line with no status says so", async () => {
    renderWithProviders(<NetworkMap />);
    await screen.findByText("Paralisada");
    fireEvent.click(stop("Luz"));
    expect(screen.getAllByText("· Sem status")).toHaveLength(3); // 1, 10 and 11
  });

  test("selecting a line fades the others; selecting it again clears it", () => {
    renderWithProviders(<NetworkMap />);
    const item = screen.getByRole("button", { name: /Amarela/ });
    fireEvent.click(item);
    expect(item.getAttribute("aria-pressed")).toBe("true");
    expect(document.querySelector('g[opacity="0.15"]')).not.toBeNull();
    fireEvent.click(item);
    expect(item.getAttribute("aria-pressed")).toBe("false");
    expect(document.querySelector('g[opacity="0.15"]')).toBeNull();
  });

  test("zooming in names interchanges first, then every stop, slanted on horizontal stretches", () => {
    renderWithProviders(<NetworkMap />);
    const svg = screen.getByRole("img");
    const zoomIn = screen.getByLabelText("Aproximar");
    const zoomOut = screen.getByLabelText("Afastar");
    expect(zoomOut.hasAttribute("disabled")).toBe(true);
    fireEvent.click(zoomIn);
    fireEvent.click(zoomIn);
    expect(label("Luz")).not.toBeNull();
    expect(label("Oscar Freire")).toBeNull();
    for (let i = 0; i < 3; i++) fireEvent.click(zoomIn);
    expect(svg.style.width).toBe("600%");
    expect(zoomIn.hasAttribute("disabled")).toBe(true);
    expect(label("Oscar Freire")!.getAttribute("transform")).toContain("rotate(45");
    expect(label("Tiradentes")!.getAttribute("transform")).toBeNull();
    fireEvent.click(zoomOut);
    expect(svg.style.width).toBe("400%");
  });

  test("measures its box on resize and copes with an empty status reply", async () => {
    status = null;
    renderWithProviders(<NetworkMap />);
    window.dispatchEvent(new Event("resize"));
    fireEvent.click(stop("Luz"));
    expect(await screen.findAllByText("· Sem status")).toHaveLength(4);
  });
});
