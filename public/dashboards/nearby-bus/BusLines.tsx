import React, { useCallback, useEffect, useMemo, useState } from "react";

import {
  type CatalogLine,
  type DayType,
  LINE_CODE,
  type LineOverview,
  NEARBY_BUS_LINES,
} from "@server/modules/nearby-bus/model";
import { Button } from "@public/components/Button";
import { IconButton } from "@public/components/IconButton";
import { SegmentedControl } from "@public/components/SegmentedControl";
import { useToast } from "@public/components/Toast";

import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";

import { getNearbyBusEdenClient } from "./client";
import { lineColor, placeName } from "./format";
import { LineSearch } from "./LineSearch";

const POLL_INTERVAL_MS = 30_000;

/** Lines looked up by hand, kept across visits. The route takes 10 codes at most. */
export const EXTRA_LINES_KEY = "transport:emtu-lines";
const MAX_EXTRA_LINES = 10 - NEARBY_BUS_LINES.length;

const savedExtraLines = (): string[] => {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(EXTRA_LINES_KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter((c) => typeof c === "string" && LINE_CODE.test(c)) : [];
  } catch {
    return [];
  }
};

const money = (reais: number) => reais.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const DAY_OPTIONS = [
  ["weekday", "Dias úteis"],
  ["saturday", "Sábado"],
  ["sunday", "Domingo/feriado"],
] as const;

function LineCard({ line, onRemove }: { line: LineOverview; onRemove?: () => void }) {
  const [day, setDay] = useState<DayType>(line.today);
  const { active, offRoute, stale } = line.fleet;
  return (
    <div className="flex flex-col gap-3 rounded-md bg-gray-800 p-3 text-sm">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="rounded-md px-2 py-0.5 text-base font-bold text-gray-950"
          style={{ backgroundColor: lineColor(line.line) }}
        >
          {line.line}
        </span>
        <p className="text-mist-200">{active} ônibus rodando</p>
        <p className="text-xs text-mist-400">
          {offRoute} fora da rota · {stale} sem sinal
          {line.avgSpeedKmh > 0 && ` · média ${Math.round(line.avgSpeedKmh)} km/h`}
        </p>
        {onRemove && (
          <IconButton onClick={onRemove} aria-label={`Remover linha ${line.line}`} className="
            ml-auto
          ">
            <XMarkIcon className="size-4" />
          </IconButton>
        )}
      </div>
      {(line.fare !== null || line.operator) && (
        <p className="-mt-2 text-xs text-mist-400">
          {[line.fare !== null && `Tarifa ${money(line.fare)}`, line.operator && `Operada por ${line.operator}`]
            .filter(Boolean)
            .join(" · ")}
        </p>
      )}

      <SegmentedControl options={DAY_OPTIONS} value={day} onChange={setDay} />

      {line.routes.map((r) => {
        const times = r.schedule[day];
        const isToday = day === line.today;
        // By position, not by "HH:MM": a 00:20 after 23:31 is still ahead. -1 = all gone.
        const nextIndex = r.next === null ? -1 : times.indexOf(r.next);
        return (
          <div key={r.direction} className="flex flex-col gap-1.5">
            <p className="text-xs text-mist-400">Saídas para {placeName(r.destination)}</p>
            {times.length === 0 ? (
              <p className="text-mist-400">Sem horários neste dia</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {times.map((t, i) => {
                  const isNext = isToday && i === nextIndex;
                  const isPast = isToday && (nextIndex === -1 || i < nextIndex);
                  return (
                    <span
                      key={t}
                      className={`
                        rounded-md px-2 py-1
                        ${isNext ? "bg-green-900 font-semibold text-green-300" : `
                          bg-gray-700
                        `}
                        ${isPast ? "opacity-40" : ""}
                      `}
                    >
                      {t}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Full timetable and fleet health of each EMTU line, wherever you are. */
/** `onExtraLinesChange`: the lines added by hand, as loaded, so the map can draw them. */
export function BusLines({ onExtraLinesChange }: { onExtraLinesChange?: (lines: LineOverview[]) => void }) {
  const [lines, setLines] = useState<LineOverview[]>();
  const [extra, setExtra] = useState<string[]>(savedExtraLines);
  const [code, setCode] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [catalog, setCatalog] = useState<CatalogLine[]>([]);
  const { showToast } = useToast();

  // Suggestions only: without them the search still works by code.
  useEffect(() => {
    getNearbyBusEdenClient()
      .api["nearby-bus"].catalog.get()
      .then(({ data }) => setCatalog(data?.lines ?? []));
  }, []);

  const saveExtra = (next: string[]) => {
    setExtra(next);
    localStorage.setItem(EXTRA_LINES_KEY, JSON.stringify(next));
  };

  // Joined so the callback only changes when the list does.
  const codes = [...NEARBY_BUS_LINES, ...extra].join(",");
  const fetchLines = useCallback(async () => {
    const { data, error } = await getNearbyBusEdenClient().api["nearby-bus"].lines.get({ query: { codes: codes.split(",") } });
    if (error) showToast("Falha ao buscar os horários", "error");
    else setLines(data.lines);
  }, [codes, showToast]);

  useEffect(() => {
    fetchLines();
    const interval = setInterval(fetchLines, POLL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [fetchLines]);

  // Only the lines on the list now: a removed line leaves at once, and a reply still in flight
  // from before the change cannot bring it back.
  const shown = useMemo(() => lines?.filter((l) => codes.split(",").includes(l.line)), [lines, codes]);

  useEffect(() => {
    onExtraLinesChange?.((shown ?? []).filter((l) => extra.includes(l.line)));
  }, [shown, extra, onExtraLinesChange]);

  const search = async (typed: string) => {
    const wanted = typed.trim().toUpperCase();
    if (!LINE_CODE.test(wanted)) {
      showToast("Digite o número da linha, como 287 ou 030", "error");
      return;
    }
    if ([...NEARBY_BUS_LINES, ...extra].includes(wanted)) {
      showToast(`A linha ${wanted} já está na lista`, "error");
      return;
    }
    setIsSearching(true);
    const { data, error } = await getNearbyBusEdenClient().api["nearby-bus"].lines.get({ query: { codes: [wanted] } });
    setIsSearching(false);
    if (error) showToast("Falha ao buscar a linha", "error");
    else if (data.lines.length === 0) showToast(`Linha ${wanted} não encontrada na EMTU`, "error");
    else {
      setCode("");
      saveExtra([...extra, wanted]);
    }
  };

  return (
    <div className="flex stagger-in flex-col gap-2">
      <p className="text-xs text-mist-400">Horários e frota</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          search(code);
        }}
        // above the cards: their entry animation stacks each one on its own layer
        className="relative z-30 flex items-start gap-2"
      >
        <div className="flex-1">
          <LineSearch
            catalog={catalog}
            value={code}
            onChange={setCode}
            onPick={search}
            shown={[...NEARBY_BUS_LINES, ...extra]}
            disabled={extra.length >= MAX_EXTRA_LINES}
          />
        </div>
        <Button type="submit" variant="secondary" isLoading={isSearching} disabled={extra.length >= MAX_EXTRA_LINES}>
          <MagnifyingGlassIcon className="size-4.5" />
          <span>Consultar</span>
        </Button>
      </form>
      {!shown ? (
        <p className="text-mist-400">Buscando horários…</p>
      ) : (
        shown.map((l) => (
          <LineCard
            key={l.line}
            line={l}
            onRemove={extra.includes(l.line) ? () => saveExtra(extra.filter((c) => c !== l.line)) : undefined}
          />
        ))
      )}
    </div>
  );
}
