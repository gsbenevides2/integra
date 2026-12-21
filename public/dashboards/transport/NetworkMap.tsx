import React, { useEffect, useRef, useState } from "react";

import { TRAIN_LINES } from "@server/modules/train-status/model";
import { getTrainStatusEdenClient } from "@public/dashboards/train-status/client";
import type { TrainLineRow } from "@public/dashboards/train-status/index";

import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";

import { ends, labelFor, layOut, type Point, TRANSFERS } from "./networkLayout";
import { StationSearch } from "./StationSearch";

const ZOOMS = [1, 1.5, 2, 3, 4, 6];
/** Name size in map units, as on the official map: every name always shows, zooming makes it readable. */
const FONT_SIZE = 4.5;
const PAD = 25;

const STATUS_STYLE: Record<string, string> = {
  OK: "bg-green-500",
  WARNING: "bg-amber-400",
  CRITICAL: "bg-red-500",
};

const lines = layOut();
/** Every station once, with each line's point for it (several points make an interchange). */
const stations = [
  ...lines
    .flatMap((l) => l.stops.map((s) => ({ ...s, code: l.code })))
    .reduce((map, { name, at, code }) => {
      const s = map.get(name) ?? { name, lines: [] as number[], points: [] as Point[] };
      // A line's branch passes its junction again: one point per line is enough.
      if (!s.lines.includes(code)) {
        s.lines.push(code);
        s.points.push(at);
      }
      return map.set(name, s);
    }, new Map<string, { name: string; lines: number[]; points: Point[] }>())
    .values(),
];
/** Each line once, in layout order (a branch adds a second path, not a second line). */
const lineCodes = [...new Set(lines.map((l) => l.code))];
const all = lines.flatMap((l) => l.path);
const [minX, minY] = [Math.min(...all.map((p) => p[0])) - PAD, Math.min(...all.map((p) => p[1])) - PAD];
const width = Math.max(...all.map((p) => p[0])) + PAD - minX;
const height = Math.max(...all.map((p) => p[1])) + PAD - minY;

const color = (code: number) => TRAIN_LINES.find((l) => l.code === code)!.cssColor;
const lineName = (code: number) => TRAIN_LINES.find((l) => l.code === code)!.color;

function LineBadge({ code }: { code: number }) {
  return (
    <span
      className="
        flex size-5 shrink-0 items-center justify-center rounded-full text-xs
        font-bold text-gray-950
      "
      style={{ backgroundColor: color(code) }}
    >
      {code}
    </span>
  );
}

/** The whole rail network as one schematic map, laid out like the official one, with each line's status listed below. */
export function NetworkMap() {
  const [status, setStatus] = useState<TrainLineRow[]>([]);
  const [zoom, setZoom] = useState(0);
  const [boxWidth, setBoxWidth] = useState(0);
  const [selectedLine, setSelectedLine] = useState<number>();
  const [selectedStation, setSelectedStation] = useState<string>();
  const scroller = useRef<HTMLDivElement>(null);
  /** A mouse drag in progress, and whether the click that ends it must be swallowed (it moved the map). */
  const drag = useRef<{ x: number; y: number; left: number; top: number; moved: boolean }>(null);
  const swallowClick = useRef(false);

  useEffect(() => {
    getTrainStatusEdenClient()
      .api["train-status"].lines.get()
      .then(({ data }) => setStatus((data as unknown as TrainLineRow[] | null) ?? []));
    const measure = () => setBoxWidth(scroller.current!.clientWidth);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const scale = ZOOMS[zoom]!;
  // Map units per CSS pixel at this zoom (360 px, a phone, until the box is measured).
  const unitsPerPx = width / ((boxWidth || 360) * scale);
  const statusOf = (code: number) => status.find((s) => s.lineCode === code);
  const changeZoom = (next: number) => {
    const el = scroller.current!;
    // Keep the point at the center of the view where it is.
    const ratio = ZOOMS[next]! / scale;
    const cx = (el.scrollLeft + el.clientWidth / 2) * ratio;
    const cy = (el.scrollTop + el.clientHeight / 2) * ratio;
    setZoom(next);
    requestAnimationFrame(() => el.scrollTo(cx - el.clientWidth / 2, cy - el.clientHeight / 2));
  };
  /** Zooms in on a station (to at least 300%), centres it and opens its panel. */
  const focusStation = (name: string) => {
    const el = scroller.current!;
    const { points } = stations.find((s) => s.name === name)!;
    const [x, y] = [0, 1].map((k) => points.reduce((sum, p) => sum + p[k]!, 0) / points.length) as Point;
    setSelectedStation(name);
    setZoom(Math.max(zoom, 3));
    requestAnimationFrame(() => {
      const pxPerUnit = el.scrollWidth / width;
      el.scrollTo((x - minX) * pxPerUnit - el.clientWidth / 2, (y - minY) * pxPerUnit - el.clientHeight / 2);
    });
  };
  // Mouse drag pans the map; touch already scrolls it natively.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = e.currentTarget;
    drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop, moved: false };
    swallowClick.current = false;
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const [dx, dy] = [e.clientX - d.x, e.clientY - d.y];
    if (!d.moved && Math.abs(dx) + Math.abs(dy) > 4) {
      d.moved = true;
      // Only now: capturing earlier would retarget a plain click away from the station under it.
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    if (d.moved) e.currentTarget.scrollTo(d.left - dx, d.top - dy);
  };
  const endDrag = () => {
    swallowClick.current = Boolean(drag.current?.moved);
    drag.current = null;
  };
  const dim = (codes: number[]) => (selectedLine !== undefined && !codes.includes(selectedLine) ? 0.15 : 1);
  const station = stations.find((s) => s.name === selectedStation);

  return (
    <div className="flex flex-col gap-3">
      <StationSearch stations={stations} color={color} onPick={focusStation} />
      <div className="relative">
        <div
          ref={scroller}
          className="
            max-h-[75vh] w-full cursor-grab overflow-auto rounded-md bg-gray-900
            select-none
            active:cursor-grabbing
          "
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={(e) => {
            if (swallowClick.current) e.stopPropagation();
            swallowClick.current = false;
          }}
        >
          <svg
            viewBox={`${minX} ${minY} ${width} ${height}`}
            style={{ width: `${scale * 100}%` }}
            className="block"
            role="img"
            aria-label="Mapa da rede de trilhos"
            onClick={() => setSelectedStation(undefined)}
          >
            {lines.map((line, i) => (
              <polyline key={i} opacity={dim([line.code])} points={line.path.map((p) => p.join(",")).join(" ")}
                fill="none" stroke={color(line.code)} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
            ))}
            {TRANSFERS.map(([from, to]) => {
              const [a, b] = [from, to].map((n) => stations.find((s) => s.name === n)!.points[0]!) as [Point, Point];
              return (
                <g key={from} pointerEvents="none">
                  <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#6a7282" strokeWidth={8.5} strokeLinecap="round" />
                  <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#fff" strokeWidth={6.5} strokeLinecap="round" />
                </g>
              );
            })}
            {stations.map((s) => {
              const hub = s.lines.length > 1;
              const joined = TRANSFERS.flat().includes(s.name);
              const [a, b] = ends(s.points);
              const label = labelFor(s.name, s.points, FONT_SIZE);
              return (
                <g
                  key={s.name}
                  opacity={dim(s.lines)}
                  className="cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedStation(s.name);
                  }}
                >
                  <title>{s.name}</title>
                  {hub ? (
                    <>
                      {/* The interchange pill joining each line's stop, as on the official map. */}
                      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#6a7282" strokeWidth={8.5}
                        strokeLinecap="round" />
                      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#fff" strokeWidth={6.5}
                        strokeLinecap="round" />
                      {s.points.map((p, i) => (
                        <circle key={i} cx={p[0]} cy={p[1]} r={1.8} fill={color(s.lines[i]!)} />
                      ))}
                    </>
                  ) : (
                    // A stop at the end of a walkway shows its line's colour inside the pill.
                    <circle cx={a[0]} cy={a[1]} r={joined ? 1.8 : 1.6} fill={joined ? color(s.lines[0]!) : "#fff"} />
                  )}
                  {s.name === selectedStation && (
                    <circle cx={(a[0] + b[0]) / 2} cy={(a[1] + b[1]) / 2} r={9} fill="none" stroke="#fff"
                      strokeWidth={1} />
                  )}
                  {/* A bigger invisible target, so a finger can hit the stop. */}
                  <circle cx={a[0]} cy={a[1]} r={Math.max(6, 14 * unitsPerPx)} fill="transparent" />
                  <text x={label.x} y={label.y} textAnchor={label.anchor} dominantBaseline="central"
                    transform={label.angle ? `rotate(${label.angle} ${label.x} ${label.y})` : undefined}
                    fontSize={FONT_SIZE} fill={s.name === selectedStation ? "#fff" : "#d1d5dc"} paintOrder="stroke"
                    stroke="#101828" strokeWidth={FONT_SIZE / 4} fontWeight={hub ? 700 : 500}>
                    {label.lines.map((line, i) => (
                      <tspan key={i} x={label.x} dy={i ? FONT_SIZE * 1.15 : 0}>{line}</tspan>
                    ))}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          <button type="button" aria-label="Aproximar" disabled={zoom === ZOOMS.length - 1}
            onClick={() => changeZoom(zoom + 1)}
            className="
              rounded-md bg-gray-800 p-1.5
              disabled:opacity-40
            ">
            <PlusIcon className="size-5" />
          </button>
          <button type="button" aria-label="Afastar" disabled={zoom === 0} onClick={() => changeZoom(zoom - 1)}
            className="
              rounded-md bg-gray-800 p-1.5
              disabled:opacity-40
            ">
            <MinusIcon className="size-5" />
          </button>
        </div>
      </div>

      {station && (
        <div className="flex flex-col gap-2 rounded-md bg-gray-800 p-3 text-sm">
          <p className="text-lg font-semibold">{station.name}</p>
          {station.lines.map((code) => (
            <p key={code} className="flex items-center gap-2">
              <LineBadge code={code} />
              {lineName(code)}
              <span className="text-mist-400">· {statusOf(code)?.situation ?? "Sem status"}</span>
            </p>
          ))}
        </div>
      )}

      <div className="
        grid grid-cols-1 gap-1
        sm:grid-cols-2
      " role="group" aria-label="Linhas">
        {lineCodes.map((code) => {
          const s = statusOf(code);
          const selected = selectedLine === code;
          return (
            <button
              key={code}
              type="button"
              aria-pressed={selected}
              onClick={() => setSelectedLine(selected ? undefined : code)}
              className={`
                flex items-center gap-2 rounded-md p-2 text-left text-sm
                ${selected ? "bg-gray-700" : "bg-gray-800"}
              `}
            >
              <LineBadge code={code} />
              <span className="flex-1">{lineName(code)}</span>
              <span className="truncate text-xs text-mist-400">{s?.situation}</span>
              <span className={`
                size-2.5 shrink-0 rounded-full
                ${STATUS_STYLE[s?.status ?? ""] ?? "bg-gray-500"}
              `} />
            </button>
          );
        })}
      </div>
      <p className="text-xs text-mist-500">Traçado baseado no mapa oficial do Transporte Metropolitano.</p>
    </div>
  );
}
