/* eslint-disable @typescript-eslint/no-explicit-any -- Google Maps is loaded at runtime, without typings */
import React, { useEffect, useRef, useState } from "react";

import type { LineOverview, NearbyStop } from "@server/modules/nearby-bus/model";

import { etaLabel, lineColor } from "./format";

declare const google: any;

let loading: Promise<void> | undefined;
const CALLBACK = "__integraMapsReady";

// The Maps classes. With `loading=async` they are not on `google.maps` until
// `importLibrary` hands them over, so everything below reads them from here.
let maps: any;

async function importMaps() {
  const g = google.maps;
  if (!g.importLibrary) return void (maps = g);
  const [core, lib, geometry] = await Promise.all([
    g.importLibrary("core"),
    g.importLibrary("maps"),
    g.importLibrary("geometry"),
  ]);
  maps = { ...core, ...lib, geometry };
}

/**
 * `loading=async` is Google's recommended way to load the API (and `google.maps.Marker`
 * is deprecated, hence the HTML overlays below).
 */
function loadGoogleMaps(apiKey: string) {
  if (typeof google !== "undefined" && google.maps) return importMaps();
  loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    // `importLibrary` only exists once Google calls back: at the script's own `load` it is still undefined.
    (window as any)[CALLBACK] = () => importMaps().then(resolve, reject);
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&loading=async&v=weekly&callback=${CALLBACK}`;
    script.async = true;
    script.onerror = () => {
      loading = undefined;
      reject(new Error("Failed to load Google Maps"));
    };
    document.head.append(script);
  });
  return loading;
}

// The integra palette (tailwind gray-*) applied to Google's base map.
const MAP_STYLES = [
  { elementType: "geometry", stylers: [{ color: "#101828" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#99a1af" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#030712" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  {
    featureType: "administrative",
    elementType: "geometry",
    stylers: [{ color: "#364153" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#364153" }],
  },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: "#1e2939" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#4a5565" }],
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: "#99a1af" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#030712" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#6a7282" }],
  },
];

const RING = "#030712";
/** Lines added by hand share one color (violet, dataviz dark slot 7): past three hues a map
 * cannot keep lines apart by color, so each carries its code as a label instead. */
export const EXTRA_LINE_COLOR = "#9887ef";

/** A round dot of a fixed pixel size, centred on its position. */
function dot(
  size: number,
  fill: string,
  stroke: string,
  weight: number,
  opacity = 1,
) {
  const el = document.createElement("div");
  Object.assign(el.style, {
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: "50%",
    background: fill,
    opacity: String(opacity),
    boxSizing: "border-box",
    border: weight ? `${weight}px solid ${stroke}` : "none",
    transform: "translate(-50%, -50%)",
  });
  return el;
}

/** A speech-bubble marker, e.g. "381 · 4 min", whose tip sits on its position. */
function pill(text: string, color: string) {
  const el = document.createElement("div");
  el.textContent = text;
  Object.assign(el.style, {
    padding: "4px 11px",
    borderRadius: "13px",
    background: color,
    border: `2px solid ${RING}`,
    color: RING,
    font: "700 12px system-ui,sans-serif",
    whiteSpace: "nowrap",
    transform: "translate(-50%, calc(-100% - 6px))",
  });
  const tip = document.createElement("div");
  Object.assign(tip.style, {
    position: "absolute",
    left: "50%",
    top: "100%",
    marginLeft: "-6px",
    borderLeft: "6px solid transparent",
    borderRight: "6px solid transparent",
    borderTop: `7px solid ${color}`,
  });
  el.append(tip);
  return el;
}

// Built once per loaded API (it extends a class that only exists after the script loads).
let HtmlMarker: any;
/** An HTML element pinned to a map position (google.maps.Marker is deprecated; AdvancedMarker needs a cloud mapId, which would drop MAP_STYLES). */
function htmlMarker(
  map: any,
  position: { lat: number; lng: number },
  el: HTMLElement,
  zIndex = 0,
  title?: string,
) {
  if (HtmlMarker?.base !== maps.OverlayView)
    HtmlMarker = overlayClass(maps.OverlayView);
  el.style.zIndex = String(zIndex);
  if (title) el.title = title;
  return new HtmlMarker(map, position, el);
}

function overlayClass(Base: any) {
  return class extends Base {
    static readonly base = Base;
    constructor(
      map: any,
      private readonly at: { lat: number; lng: number },
      private readonly el: HTMLElement,
    ) {
      super();
      Object.assign(el.style, { position: "absolute", pointerEvents: "none" });
      this.setMap(map);
    }
    onAdd() {
      this.getPanes().overlayLayer.appendChild(this.el);
    }
    draw() {
      const p = this.getProjection().fromLatLngToDivPixel(
        new maps.LatLng(this.at.lat, this.at.lng),
      );
      Object.assign(this.el.style, { left: `${p.x}px`, top: `${p.y}px` });
    }
    onRemove() {
      this.el.remove();
    }
  };
}

const ROUTE_MS = 5000; // one route being traced
const ROUTE_GAP_MS = 600; // between routes, so they come in one after another
const SETTLE_MS = 500; // pause after the map is drawn before anything moves
const reducedMotion = () =>
  !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
/** When, as a share of the trace time, the head has covered `share` of the route (inverse of easeInOut). */
function timeAt(share: number) {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2;
    if (easeInOut(mid) < share) lo = mid;
    else hi = mid;
  }
  return lo;
}

/** How far along `path` (0..1, by distance) the vertex nearest to `p` is. */
function shareAlong(path: any[], p: { lat: number; lng: number }) {
  const cos = Math.cos((p.lat * Math.PI) / 180);
  let total = 0;
  let best = 0;
  let bestAt = 0;
  let near = Infinity;
  path.forEach((q, i) => {
    if (i)
      total += Math.hypot(
        q.lat() - path[i - 1].lat(),
        (q.lng() - path[i - 1].lng()) * cos,
      );
    const d = Math.hypot(q.lat() - p.lat, (q.lng() - p.lng) * cos);
    if (d < near) [near, bestAt, best] = [d, total, i];
  });
  for (let i = best + 1; i < path.length; i++) {
    total += Math.hypot(
      path[i].lat() - path[i - 1].lat(),
      (path[i].lng() - path[i - 1].lng()) * cos,
    );
  }
  return total ? bestAt / total : 0;
}

/**
 * Draws `path` onto `poly` at an even pace (by distance, not by vertex), as if the route were being traced.
 */
function traceRoute(poly: any, path: any[], delay: number, frames: number[]) {
  if (path.length === 0) return; // a route without geometry: nothing to trace
  const pts = path.map((p) => [p.lat(), p.lng()] as const);
  const cos = Math.cos((pts[0]![0] * Math.PI) / 180);
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(
      cum[i - 1]! +
        Math.hypot(
          pts[i]![0] - pts[i - 1]![0],
          (pts[i]![1] - pts[i - 1]![1]) * cos,
        ),
    );
  }
  const total = cum.at(-1) || 1;
  const pointAt = (d: number) => {
    let i = 1;
    while (i < pts.length - 1 && cum[i]! < d) i++;
    const f = Math.min(
      1,
      Math.max(0, (d - cum[i - 1]!) / (cum[i]! - cum[i - 1]! || 1)),
    );
    return new maps.LatLng(
      pts[i - 1]![0] + (pts[i]![0] - pts[i - 1]![0]) * f,
      pts[i - 1]![1] + (pts[i]![1] - pts[i - 1]![1]) * f,
    );
  };
  const slice = (from: number, to: number) => [
    pointAt(from),
    ...path.filter((_, i) => cum[i]! > from && cum[i]! < to),
    pointAt(to),
  ];
  const begin = performance.now() + delay;
  const step = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - begin) / ROUTE_MS));
    const d = total * easeInOut(t);
    poly.setPath(slice(0, d));
    if (t < 1) frames.push(requestAnimationFrame(step));
  };
  frames.push(requestAnimationFrame(step));
}

interface Props {
  apiKey: string;
  position: { lat: number; lng: number };
  stops: NearbyStop[];
  /** The live bus closest to arriving, highlighted and framed on the map. */
  nearest?: { line: string; vehicle: string; etaMin: number };
  /** Lines added by hand: whole route and buses in service, wherever they are. */
  lines?: LineOverview[];
}

const NO_LINES: LineOverview[] = []; // a stable default: a fresh [] would redraw the map every render

export function NearbyBusMap({ apiKey, position, stops, nearest, lines = NO_LINES }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<any>(undefined);
  const overlays = useRef<any[]>([]);
  const framedOn = useRef<string>(undefined);
  const traced = useRef(new Set<string>()); // routes already drawn: polling must not replay the intro
  const frames = useRef<number[]>([]);
  const intro = useRef(true);
  const idle = useRef(false); // the base map has finished drawing for the first time
  const pending = useRef<(() => void)[]>([]);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Leaving the page mid-intro: nothing may fire on a map that is gone.
  useEffect(
    () => () => {
      clearTimeout(settle.current);
      frames.current.forEach(cancelAnimationFrame);
      pending.current = [];
    },
    [],
  );
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    loadGoogleMaps(apiKey).then(
      () => setReady(true),
      () => setFailed(true),
    );
  }, [apiKey]);

  useEffect(() => {
    if (!ready) return;
    const created = !map.current;
    map.current ??= new maps.Map(container.current, {
      center: position,
      zoom: 17,
      maxZoom: 18,
      styles: MAP_STYLES,
      backgroundColor: "#101828",
      disableDefaultUI: true,
      zoomControl: true,
      clickableIcons: false,
      gestureHandling: "greedy",
    });
    if (created) {
      // The intro waits for the first `idle` (tiles drawn), otherwise it plays on a blank map.
      const go = () =>
        (settle.current = setTimeout(() => {
          idle.current = true;
          pending.current.splice(0).forEach((fn) => fn());
        }, SETTLE_MS));
      if (maps.event?.addListenerOnce)
        maps.event.addListenerOnce(map.current, "idle", go);
      else go();
    }
    pending.current = []; // intros queued by a run that has since been replaced
    const whenIdle = (fn: () => void) =>
      idle.current ? fn() : pending.current.push(fn);
    frames.current.forEach(cancelAnimationFrame);
    frames.current = [];
    overlays.current.forEach((o) => o.setMap(null));
    overlays.current = [];
    const animate = !reducedMotion();
    const bounds = new maps.LatLngBounds(position);
    const add = (o: any) => overlays.current.push(o);
    // `at`: ms after the intro starts; markers on a route pop up just as the traced line reaches them.
    const marker = (
      position: { lat: number; lng: number },
      el: HTMLElement,
      zIndex?: number,
      title?: string,
      at = 0,
    ) => {
      // On the first draw the markers fade in once the routes have been traced.
      if (animate && intro.current) {
        const final = el.style.opacity || "1";
        el.style.opacity = "0";
        whenIdle(() => {
          el.style.opacity = final;
          el.animate?.([{ opacity: 0 }, { opacity: final }], {
            duration: 400,
            delay: at,
            fill: "backwards",
          });
        });
      }
      add(htmlMarker(map.current, position, el, zIndex, title));
    };

    let traceOrder = 0;
    let reach: (p: { lat: number; lng: number }) => number; // ms until the current route's head gets to a point
    for (const s of stops) {
      const color = lineColor(s.line);
      const path = maps.geometry.encoding.decodePath(s.path);
      const route = `${s.line}|${s.path}`;
      const trace = animate && !traced.current.has(route);
      const order = traceOrder++;
      reach = (p) =>
        order * ROUTE_GAP_MS + timeAt(shareAlong(path, p)) * ROUTE_MS;
      const poly = new maps.Polyline({
        map: map.current,
        path: trace ? [] : path,
        strokeColor: color,
        strokeOpacity: 0.55,
        strokeWeight: 4,
      });
      add(poly);
      if (trace) {
        whenIdle(() => {
          traced.current.add(route);
          traceRoute(poly, path, order * ROUTE_GAP_MS, frames.current);
        });
      }
      marker(s, dot(12, "#ffffff", color, 3), 0, s.address, reach(s));
      bounds.extend(s);
      for (const a of s.arrivals) {
        if (a.lat === undefined || a.lng === undefined) continue;
        const at = { lat: a.lat, lng: a.lng };
        if (nearest?.line === s.line && nearest.vehicle === a.vehicle) {
          marker(
            at,
            pill(`${s.line} · ${etaLabel(a.etaMin)}`, color),
            10,
            `${s.line} · ${a.vehicle}`,
            reach(at),
          );
          bounds.extend(at);
        } else {
          marker(
            at,
            dot(14, color, RING, 2),
            0,
            `${s.line} · ${a.vehicle}`,
            reach(at),
          );
        }
      }
    }
    for (const line of lines) {
      let labeled = false; // one code label per line: both directions mostly share the road
      for (const r of line.routes) {
        const path = maps.geometry.encoding.decodePath(r.path);
        add(
          new maps.Polyline({
            map: map.current,
            path,
            strokeColor: EXTRA_LINE_COLOR,
            strokeOpacity: 0.7,
            strokeWeight: 3,
          }),
        );
        path.forEach((p: any) => bounds.extend(p));
        const middle = path[Math.floor(path.length / 2)];
        if (middle && !labeled) {
          labeled = true;
          marker(
            { lat: middle.lat(), lng: middle.lng() },
            pill(line.line, EXTRA_LINE_COLOR),
            5,
            `Linha ${line.line}`,
          );
        }
      }
      for (const v of line.vehicles) {
        marker(v, dot(14, EXTRA_LINE_COLOR, RING, 2), 6, `${line.line} · ônibus ${v.id}`);
      }
    }

    marker(position, dot(14, "#2b7fff", "#ffffff", 2), 20, "Você");
    const halo = dot(36, "#2b7fff", "#2b7fff", 0, 0.25);
    marker(position, halo, 19);

    // Frame user + stop + nearest bus (+ added lines) once, and again only when the nearest bus
    // or the added lines change, so the 15 s polling never undoes the user's panning.
    const key = `${nearest ? `${nearest.line}/${nearest.vehicle}` : ""}|${lines.map((l) => l.line).join(",")}`;
    if (framedOn.current !== key) {
      framedOn.current = key;
      map.current.fitBounds(bounds, 64);
    }
    intro.current = false;
  }, [ready, position, stops, nearest, lines]);

  if (failed)
    return (
      <p className="text-sm text-mist-400">Não foi possível carregar o mapa.</p>
    );
  return (
    <div
      ref={container}
      className="size-full min-h-64 overflow-hidden rounded-md bg-gray-900"
    />
  );
}
