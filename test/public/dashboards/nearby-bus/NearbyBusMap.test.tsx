import React from "react";

import type { NearbyStop } from "@server/modules/nearby-bus/model";

import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, spyOn, test } from "bun:test";

const { NearbyBusMap } = await import("@public/dashboards/nearby-bus/NearbyBusMap");

const created: { kind: string; opts: any }[] = [];
const markers: any[] = [];
const paths: { poly: unknown; path: unknown[] }[] = [];
const routes = () => created.filter((c) => c.kind === "polyline");
const idleCallbacks: (() => void)[] = []; // the map's first "idle" event, fired by the tests
const imported: string[] = [];
let fitCalls = 0;
let removed = 0;
const shape = (kind: string) =>
  class {
    opts: any;
    constructor(...args: any[]) {
      this.opts = args.at(-1);
      created.push({ kind, opts: args.at(-1) });
    }
    setMap(m: unknown) {
      if (m === null) removed++;
    }
    setPath(path: unknown[]) {
      paths.push({ poly: this, path });
    }
  };
const point = (lat: number, lng: number) => ({ lat: () => lat, lng: () => lng });

// Like the real API with loading=async: the classes are only reachable through importLibrary.
const fakeGoogle = () => {
  const libraries: Record<string, object> = {
    core: {
      LatLng: class {
        constructor(
          public lat: number,
          public lng: number,
        ) {}
      },
      LatLngBounds: class {
        extend() {}
      },
      event: { addListenerOnce: (_map: unknown, _name: string, cb: () => void) => idleCallbacks.push(cb) },
    },
    maps: {
      Map: class {
        constructor() {
          created.push({ kind: "map", opts: {} });
        }
        fitBounds() {
          fitCalls++;
        }
      },
      // what the app's HTML markers extend: the instance is read back once its constructor is done
      OverlayView: class {
        constructor() {
          markers.push(this);
        }
        setMap(m: unknown) {
          if (m === null) removed++;
        }
        getPanes() {
          return { overlayLayer: document.body };
        }
        getProjection() {
          return { fromLatLngToDivPixel: (p: { lat: number; lng: number }) => ({ x: p.lng, y: p.lat }) };
        }
      },
      Polyline: shape("polyline"),
    },
    geometry: { encoding: { decodePath: () => [point(0, 0), point(2, 4)] } },
  };
  return {
    maps: {
      importLibrary: async (name: string) => {
        imported.push(name);
        return libraries[name];
      },
    },
  };
};

const position = { lat: -23.64, lng: -46.32 };
const stop = (over: Partial<NearbyStop> = {}): NearbyStop => ({
  line: "381", direction: "volta" as const, destination: "R", otherEnd: "SUZANO (CENTRO)", address: "Rua A", lat: -23.642, lng: -46.321,
  path: "abc", distanceM: 5, terminal: false, arrivals: [], ...over,
});

let appended: HTMLScriptElement[] = [];
beforeEach(() => {
  created.length = 0;
  markers.length = 0;
  paths.length = 0;
  idleCallbacks.length = 0;
  imported.length = 0;
  fitCalls = 0;
  removed = 0;
  appended = [];
  spyOn(document.head, "append").mockImplementation(((s: HTMLScriptElement) => appended.push(s)) as never);
});
afterEach(() => {
  cleanup();
  delete (globalThis as any).google;
  (document.head.append as any).mockRestore?.();
});

describe("NearbyBusMap", () => {
  test("shows a message when the script fails, then retries on the next mount", async () => {
    render(<NearbyBusMap apiKey="k&1" position={position} stops={[]} />);
    expect(appended[0]!.src).toContain("key=k%261");
    expect(appended[0]!.src).toContain("loading=async&v=weekly&callback=__integraMapsReady");
    appended[0]!.onerror!(new Event("error"));
    await screen.findByText("Não foi possível carregar o mapa.");
    cleanup();

    const { rerender } = render(<NearbyBusMap apiKey="k&1" position={position} stops={[]} />);
    expect(appended).toHaveLength(2);
    (globalThis as any).google = fakeGoogle();
    (window as any).__integraMapsReady(); // Google calls this once importLibrary exists
    await waitFor(() => expect(created.some((c) => c.kind === "map")).toBe(true));
    expect(imported.sort()).toEqual(["core", "geometry", "maps"]);
    rerender(<NearbyBusMap apiKey="k&1" position={position} stops={[]} />);
  });

  test("draws user, stops, routes and live vehicles, highlighting the nearest bus", async () => {
    (globalThis as any).google = fakeGoogle();
    const stops = [
      stop({
        arrivals: [
          { source: "live", etaMin: 2, vehicle: "V1", lat: -23.63, lng: -46.32 },
          { source: "live", etaMin: 0, vehicle: "V2", lat: -23.64, lng: -46.32 },
          { source: "schedule", etaMin: 9, time: "10:00" },
        ],
      }),
      stop({ line: "9", arrivals: [] }),
    ];
    const nearest = { line: "381", vehicle: "V2", etaMin: 0 };
    const { rerender } = render(<NearbyBusMap apiKey="k" position={position} stops={stops} nearest={nearest} />);
    await waitFor(() => expect(fitCalls).toBe(1));
    expect(appended).toHaveLength(0); // google.maps was already there: no script
    expect(markers).toHaveLength(2 + 2 + 2); // 2 stops + 2 vehicles + user dot and halo
    const pills = markers.filter((m) => m.el.textContent.includes("381 · Chegando"));
    expect(pills).toHaveLength(1); // only the nearest bus gets the bubble
    expect(pills[0].el.style.zIndex).toBe("10");
    // the overlay mounts its element on the map pane and pins it to the projected position
    pills[0].onAdd();
    pills[0].draw();
    expect(pills[0].el.style.left).toBe("-46.32px");
    pills[0].onRemove();
    expect(pills[0].el.isConnected).toBe(false);
    expect(markers.map((m) => m.el.title).filter(Boolean)).toContain("Você");
    const colors = routes().map((c) => c.opts.strokeColor);
    expect(colors).toEqual(["#51a2ff", "#99a1af"]);
    expect(created.find((c) => c.kind === "map")).toBeDefined();

    rerender(<NearbyBusMap apiKey="k" position={{ lat: -23.65, lng: -46.32 }} stops={stops} nearest={nearest} />);
    await waitFor(() => expect(removed).toBe(8)); // 6 markers + 2 routes cleared
    expect(fitCalls).toBe(1); // same nearest bus: the user's pan/zoom is kept

    rerender(<NearbyBusMap apiKey="k" position={position} stops={stops} nearest={{ ...nearest, vehicle: "V1" }} />);
    await waitFor(() => expect(fitCalls).toBe(2)); // another bus became the nearest: reframe
  });

  test("the intro waits for the map to be drawn, then traces routes; polling does not replay it", async () => {
    (globalThis as any).google = fakeGoogle();
    // run the clock 30x faster so a 3 s trace takes ~100 ms
    const real = performance.now.bind(performance);
    const t0 = real();
    const clock = spyOn(performance, "now").mockImplementation(() => t0 + (real() - t0) * 30);
    const stops = [stop(), stop({ line: "215", path: "xyz" })];
    const arrivals = [{ source: "live" as const, etaMin: 2, vehicle: "V1", lat: -23.63, lng: -46.32 }];
    const { rerender } = render(<NearbyBusMap apiKey="k" position={position} stops={[stop({ arrivals }), stops[1]!]} />);
    await waitFor(() => expect(routes()).toHaveLength(2));
    expect(routes().map((c) => c.opts.path)).toEqual([[], []]);
    const bus = markers.find((m) => m.el.title === "381 · V1");
    expect(bus.el.style.opacity).toBe("0"); // hidden until the map is drawn
    await new Promise((r) => setTimeout(r, 700));
    expect(paths).toHaveLength(0); // nothing moves while the base map is still loading

    idleCallbacks.forEach((cb) => cb()); // the base map finished drawing
    await waitFor(() => expect(paths.at(-1)?.path).toHaveLength(2), { timeout: 3000 });
    expect(paths.length).toBeGreaterThan(2); // intermediate frames, not a jump
    expect(bus.el.style.opacity).toBe("1");

    // the 15 s poll redraws the overlays: routes appear whole, no replay
    const before = paths.length;
    rerender(<NearbyBusMap apiKey="k" position={{ lat: -23.65, lng: -46.32 }} stops={[stop({ arrivals }), stops[1]!]} />);
    await waitFor(() => expect(routes()).toHaveLength(4));
    expect(routes().slice(2).map((c) => c.opts.path.length)).toEqual([2, 2]);
    expect(paths.length).toBe(before);
    clock.mockRestore();
  });

  test("with reduced motion everything is drawn at once", async () => {
    (globalThis as any).google = fakeGoogle();
    const matchMedia = spyOn(window, "matchMedia").mockImplementation((() => ({ matches: true })) as never);
    render(<NearbyBusMap apiKey="k" position={position} stops={[stop()]} />);
    await waitFor(() => expect(routes()).toHaveLength(1));
    expect(routes()[0]!.opts.path).toHaveLength(2);
    expect(paths).toHaveLength(0);
    matchMedia.mockRestore();
  });

  test("without an idle event to wait for, the intro starts after the settle pause", async () => {
    const g = fakeGoogle();
    // the fake core library without `event`: the app must not wait forever
    const importLibrary = g.maps.importLibrary;
    g.maps.importLibrary = async (name: string) => {
      const lib: any = await importLibrary(name);
      if (name !== "core") return lib;
      const { event: _event, ...rest } = lib;
      return rest;
    };
    (globalThis as any).google = g;
    render(<NearbyBusMap apiKey="k" position={position} stops={[stop()]} />);
    await waitFor(() => expect(paths.length).toBeGreaterThan(0), { timeout: 2500 });
  });

  test("leaving before the intro starts cancels it", async () => {
    (globalThis as any).google = fakeGoogle();
    const { unmount } = render(<NearbyBusMap apiKey="k" position={position} stops={[stop()]} />);
    await waitFor(() => expect(routes()).toHaveLength(1));
    idleCallbacks.forEach((cb) => cb()); // settle pause starts...
    unmount(); // ...and the page is gone before it ends
    await new Promise((r) => setTimeout(r, 700));
    expect(paths).toHaveLength(0);
  });

  test("a route without geometry is skipped, not traced", async () => {
    const g = fakeGoogle();
    const importLibrary = g.maps.importLibrary;
    g.maps.importLibrary = async (name: string) => {
      const lib: any = await importLibrary(name);
      return name === "geometry" ? { ...lib, encoding: { decodePath: () => [] } } : lib;
    };
    (globalThis as any).google = g;
    render(<NearbyBusMap apiKey="k" position={position} stops={[stop({ path: "" })]} />);
    await waitFor(() => expect(routes()).toHaveLength(1));
    idleCallbacks.forEach((cb) => cb());
    await new Promise((r) => setTimeout(r, 700));
    expect(paths).toHaveLength(0);
  });

  test("lines added by hand: whole route, one code label and their buses, reframing when the set changes", async () => {
    (globalThis as any).google = fakeGoogle();
    const added = (code: string) => ({
      line: code, fare: null, operator: null, avgSpeedKmh: 0,
      fleet: { active: 1, offRoute: 0, stale: 0 }, today: "weekday" as const,
      vehicles: [{ id: "B7", direction: "ida" as const, lat: -23.7, lng: -46.5 }],
      routes: (["ida", "volta"] as const).map((direction) => ({
        direction, destination: "X", path: "p", next: null, schedule: { weekday: [], saturday: [], sunday: [] },
      })),
    });
    const { rerender } = render(<NearbyBusMap apiKey="k" position={position} stops={[]} lines={[added("287")]} />);
    await waitFor(() => expect(routes()).toHaveLength(2)); // both directions
    expect(routes()[0]!.opts).toMatchObject({ strokeColor: "#9887ef" });
    expect(markers.filter((m) => m.el.title === "Linha 287")).toHaveLength(1);
    expect(markers.find((m) => m.el.title === "287 · ônibus B7")).toBeDefined();
    expect(fitCalls).toBe(1);

    rerender(<NearbyBusMap apiKey="k" position={position} stops={[]} lines={[added("287"), added("030")]} />);
    await waitFor(() => expect(fitCalls).toBe(2));
  });
});
