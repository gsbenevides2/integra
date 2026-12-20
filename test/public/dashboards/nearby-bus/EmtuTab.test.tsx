import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { act, cleanup, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test } from "bun:test";

import { useApi } from "../../../helpers/dash-api";
import { renderWithProviders } from "../../../helpers/public-render";

const { EmtuTab } = await import("@public/dashboards/nearby-bus/EmtuTab");
const { EXTRA_LINES_KEY } = await import("@public/dashboards/nearby-bus/BusLines");

const overview = (line: string) => ({
  line, fare: null, operator: null, avgSpeedKmh: 0, fleet: { active: 0, offRoute: 0, stale: 0 },
  today: "weekday", vehicles: [], routes: [],
});
useApi({
  "GET /api/nearby-bus": () => ({ stops: [] }),
  "GET /api/nearby-bus/map-config": () => ({ apiKey: null }),
  "GET /api/nearby-bus/catalog": () => ({ lines: [] }),
  "GET /api/nearby-bus/lines": (c) => ({ lines: c.search.getAll("codes").map(overview) }),
});

type GeoCb = (p: { coords: { latitude: number; longitude: number } }) => void;
let onFix: GeoCb | undefined;
const realGeo = Object.getOwnPropertyDescriptor(navigator, "geolocation");
beforeEach(() => {
  localStorage.clear();
  Object.defineProperty(navigator, "geolocation", {
    value: { watchPosition: (ok: GeoCb) => ((onFix = ok), 1), clearWatch: () => {} },
    configurable: true,
  });
});
afterEach(() => {
  cleanup();
  if (realGeo) Object.defineProperty(navigator, "geolocation", realGeo);
  else delete (navigator as { geolocation?: unknown }).geolocation;
});

describe("EmtuTab", () => {
  test("with no stop nearby but a line added, the stop list says so instead of the empty state", async () => {
    localStorage.setItem(EXTRA_LINES_KEY, JSON.stringify(["287"]));
    renderWithProviders(<EmtuTab />);
    await screen.findByText("287");
    await act(async () => onFix!({ coords: { latitude: -23.62, longitude: -46.3 } }));
    // no map key in tests, so no map: the plain empty state stays
    await screen.findByText("Nenhum ponto das linhas 381 e 215 por perto");
    await waitFor(() => expect(screen.getAllByText("Nenhum ponto das linhas 381 e 215 por perto")).toHaveLength(1));
  });
});
