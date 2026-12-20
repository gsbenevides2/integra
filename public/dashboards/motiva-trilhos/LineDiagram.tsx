import React, { useCallback, useEffect, useState } from "react";

import type { LineDepartures, MotivaLine } from "@server/modules/motiva-trilhos/model";
import { TRAIN_LINES } from "@server/modules/train-status/model";
import { useToast } from "@public/components/Toast";
import { getTrainStatusEdenClient } from "@public/dashboards/train-status/client";
import type { TrainLineRow } from "@public/dashboards/train-status/index";

import { getMotivaTrilhosEdenClient } from "./client";

const POLL_INTERVAL_MS = 30_000;

const STATUS_STYLE: Record<string, string> = {
  OK: "bg-green-500",
  WARNING: "bg-amber-400",
  CRITICAL: "bg-red-500",
};

/** "Berrini - Casas Bahia" -> "Berrini"; "Vila Sônia Profa. Elisabeth Tenreiro" -> "Vila Sônia". */
export const shortName = (name: string) => name.split(" - ")[0]!.split(" Profa.")[0]!;

const eta = (min: number | undefined) =>
  min === undefined ? <span className="text-mist-500">—</span> : min === 0 ? "Agora" : `${min} min`;

/** Bus terminals and bike lanes as short tags; other rail lines as colored badges. */
function Connections({ connections }: { connections: MotivaLine["stations"][number]["connections"] }) {
  const tags = new Set<string>();
  const lines: number[] = [];
  for (const c of connections) {
    if (c.line !== null) lines.push(c.line);
    else if (/ônibus/i.test(c.name)) tags.add("Ônibus");
    else if (/ciclovia/i.test(c.name)) tags.add("Ciclovia");
  }
  if (lines.length === 0 && tags.size === 0) return null;
  return (
    <span className="flex flex-wrap items-center gap-1">
      {lines.map((n) => (
        <span
          key={n}
          title={`Conexão com a Linha ${n}`}
          className="
            flex size-4 items-center justify-center rounded-full text-[10px]
            font-bold text-gray-950
          "
          style={{ backgroundColor: TRAIN_LINES.find((l) => l.code === n)?.cssColor }}
        >
          {n}
        </span>
      ))}
      {[...tags].map((t) => (
        <span key={t} className="
          rounded-sm bg-gray-700 px-1 text-[10px] text-mist-300
        ">
          {t}
        </span>
      ))}
    </span>
  );
}

/** One Motiva line as a strip map: status, size, fare, and the next train both ways at every station. */
export function LineDiagram() {
  const [lines, setLines] = useState<MotivaLine[]>();
  const [lineId, setLineId] = useState<string>("CCRVQ-L4");
  const [departures, setDepartures] = useState<LineDepartures>();
  const [status, setStatus] = useState<TrainLineRow[]>([]);
  const { showToast } = useToast();

  useEffect(() => {
    getMotivaTrilhosEdenClient()
      .api["motiva-trilhos"].lines.get()
      .then(({ data, error }) => {
        if (error) showToast("Falha ao buscar as linhas da Motiva", "error");
        else setLines(data.lines);
      });
    getTrainStatusEdenClient()
      .api["train-status"].lines.get()
      .then(({ data }) => setStatus((data as unknown as TrainLineRow[] | null) ?? []));
  }, [showToast]);

  const line = lines?.find((l) => l.id === lineId);
  const hasForecast = Boolean(line?.stations.some((s) => s.code));

  const fetchDepartures = useCallback(async () => {
    const { data, error } = await getMotivaTrilhosEdenClient()
      .api["motiva-trilhos"].lines({ lineId: lineId as never })
      .departures.get();
    if (error) showToast("Falha ao buscar os próximos trens", "error");
    else setDepartures(data);
  }, [lineId, showToast]);

  useEffect(() => {
    if (!hasForecast) return;
    setDepartures(undefined);
    fetchDepartures();
    const interval = setInterval(fetchDepartures, POLL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [hasForecast, fetchDepartures]);

  if (!lines) return <p className="text-mist-400">Buscando linhas da Motiva…</p>;

  const color = line?.color ?? "#99a1af";
  const lineStatus = status.find((s) => s.lineCode === line?.number);
  const first = line?.stations[0];
  const last = line?.stations.at(-1);
  const byStation = new Map(departures?.stations.map((s) => [s.id, s]));
  const grid = hasForecast ? "grid-cols-[1.25rem_1fr_4.5rem_4.5rem]" : "grid-cols-[1.25rem_1fr]";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Linha">
        {lines.map((l) => (
          <button
            key={l.id}
            type="button"
            role="tab"
            aria-selected={l.id === lineId}
            onClick={() => setLineId(l.id)}
            className={`
              flex items-center gap-2 rounded-full border px-3 py-1 text-sm
              ${l.id === lineId ? "text-white" : `border-mist-700 text-mist-300`}
            `}
            style={l.id === lineId ? { borderColor: l.color ?? undefined, backgroundColor: `${l.color}33` } : undefined}
          >
            <span
              className="
                flex size-5 items-center justify-center rounded-full text-xs
                font-bold text-gray-950
              "
              style={{ backgroundColor: l.color ?? undefined }}
            >
              {l.number}
            </span>
            {l.name}
          </button>
        ))}
      </div>

      {line && (
        <div className="flex flex-col gap-1 rounded-md bg-gray-800 p-3 text-sm">
          <p className="text-lg font-semibold">
            Linha {line.number}-{line.name}
          </p>
          {lineStatus && (
            <p className="flex items-center gap-2">
              <span className={`
                size-2.5 rounded-full
                ${STATUS_STYLE[lineStatus.status ?? ""] ?? "bg-gray-500"}
              `} />
              {lineStatus.situation}
            </p>
          )}
          {lineStatus?.description && <p className="text-xs text-mist-300">{lineStatus.description}</p>}
          <p className="text-xs text-mist-400">
            {[line.summary && `${line.summary} de ponta a ponta`, line.tariff && `Tarifa ${line.tariff}`]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
      )}

      {line && !hasForecast && (
        <p className="rounded-md bg-gray-900 p-3 text-sm text-mist-300">
          A Motiva não publica a previsão de trens da Linha {line.number}. Abaixo, as estações e conexões.
        </p>
      )}

      {line && (
        <div className="flex flex-col rounded-md bg-gray-900 p-3 text-sm">
          {hasForecast && (
            <div className={`
              grid
              ${grid}
              gap-x-2 pb-2 text-xs text-mist-400
            `}>
              <span />
              <span>Próximo trem</span>
              <span className="truncate text-right">↑ {shortName(first!.name)}</span>
              <span className="truncate text-right">↓ {shortName(last!.name)}</span>
            </div>
          )}
          {line.stations.map((s, i) => {
            const d = byStation.get(s.id);
            const isEnd = i === 0 || i === line.stations.length - 1;
            return (
              <div key={s.id} className={`
                grid
                ${grid}
                items-center gap-x-2
              `}>
                {/* The strip: a colored rail with a stop marker; it fades out at both ends. */}
                <span className="relative flex h-full min-h-10 justify-center">
                  <span
                    className={`
                      absolute w-1
                      ${i === 0 ? "top-1/2" : "top-0"}
                      ${i === line.stations.length - 1 ? "bottom-1/2" : `
                        bottom-0
                      `}
                    `}
                    style={{ backgroundColor: color }}
                  />
                  <span
                    className={`
                      relative self-center rounded-full border-2 bg-gray-900
                      ${isEnd ? "size-4" : "size-3"}
                    `}
                    style={{ borderColor: color }}
                  />
                </span>
                <span className="flex min-w-0 flex-col gap-0.5 py-1.5">
                  <span className={isEnd ? "font-semibold" : ""}>{s.name}</span>
                  <Connections connections={s.connections} />
                </span>
                {hasForecast && (
                  <>
                    <span className="text-right tabular-nums">{s.code && departures ? eta(d?.toFirst) : ""}</span>
                    <span className="text-right tabular-nums">{s.code && departures ? eta(d?.toLast) : ""}</span>
                  </>
                )}
              </div>
            );
          })}
          {hasForecast && !departures && <p className="
            pt-2 text-xs text-mist-400
          ">Buscando próximos trens…</p>}
        </div>
      )}
    </div>
  );
}
