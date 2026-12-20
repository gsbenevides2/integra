import React, { useEffect, useState } from "react";

import { type FailureSummary, TRAIN_LINES } from "@server/modules/train-status/model";
import { SegmentedControl } from "@public/components/SegmentedControl";
import { useToast } from "@public/components/Toast";

import { getTrainStatusEdenClient } from "./client";

const PERIODS = [
  ["7", "7 dias"],
  ["30", "30 dias"],
] as const;

/** Sequential, one hue (rose-500): more opaque = more of the time in trouble. */
const cellStyle = (share: number | null): React.CSSProperties =>
  share === null
    ? { border: "1px dashed #4b5563" }
    : share === 0
      ? { backgroundColor: "#1f2937" }
      : { backgroundColor: `rgba(244, 63, 94, ${0.25 + 0.75 * share})` };

const percent = (share: number | null) =>
  share === null ? "sem verificações" : `${Math.round(share * 100)}% das verificações com problema`;

interface HeatmapProps {
  title: string;
  columns: string[];
  /** Column header text, blank to skip (keeps 30 columns readable). */
  columnLabel: (column: string, index: number) => string;
  rows: { lineCode: number; values: (number | null)[] }[];
}

function Heatmap({ title, columns, columnLabel, rows }: HeatmapProps) {
  const grid = { gridTemplateColumns: `6.5rem repeat(${columns.length}, minmax(0, 1fr))` };
  return (
    <div className="flex flex-col gap-1 rounded-md bg-gray-900 p-3">
      <p className="mb-1 text-xs text-mist-400">{title}</p>
      {rows.map((row) => {
        const line = TRAIN_LINES.find((l) => l.code === row.lineCode);
        return (
          <div key={row.lineCode} className="grid items-center gap-0.5" style={grid}>
            <span className="flex items-center gap-1.5 truncate text-xs">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: line?.cssColor }}
              />
              {row.lineCode} {line?.color}
            </span>
            {row.values.map((v, i) => {
              const label = `Linha ${row.lineCode}, ${columns[i]}: ${percent(v)}`;
              return (
                <span key={columns[i]} role="img" aria-label={label} title={label} className="
                  h-4 rounded-sm
                " style={cellStyle(v)} />
              );
            })}
          </div>
        );
      })}
      <div className="grid gap-0.5 text-[10px] text-mist-400" style={grid}>
        <span />
        {columns.map((c, i) => (
          <span key={c} className="text-center">
            {columnLabel(c, i)}
          </span>
        ))}
      </div>
    </div>
  );
}

/** How often each train line had an incident, by day and by hour of day. */
export function FailureHistory() {
  const [days, setDays] = useState<"7" | "30">("7");
  const [summary, setSummary] = useState<FailureSummary>();
  const { showToast } = useToast();

  useEffect(() => {
    setSummary(undefined);
    getTrainStatusEdenClient()
      .api["train-status"].history.summary.get({ query: { days: Number(days) as 7 | 30 } })
      .then(({ data, error }) => {
        if (error) showToast("Falha ao buscar o histórico", "error");
        else setSummary(data);
      });
  }, [days, showToast]);

  // Eden turns the "YYYY-MM-DD" strings into Dates (UTC midnight): back to the plain date.
  const dayList = summary?.days.map((d) => new Date(d).toISOString().slice(0, 10)) ?? [];
  const hours = Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, "0")}h`);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedControl options={PERIODS} value={days} onChange={setDays} />
        <div className="flex items-center gap-2 text-xs text-mist-400">
          <span>0%</span>
          <span
            className="h-2.5 w-24 rounded-sm"
            style={{ background: "linear-gradient(to right, rgba(244,63,94,0.25), rgba(244,63,94,1))" }}
          />
          <span>100% do tempo com problema</span>
        </div>
      </div>

      {!summary ? (
        <p className="text-mist-400">Buscando histórico…</p>
      ) : (
        <>
          <Heatmap
            title="Por dia"
            columns={dayList}
            columnLabel={(d, i) => (dayList.length <= 7 || i % 5 === 0 ? d.slice(8) : "")}
            rows={summary.lines.map((l) => ({ lineCode: l.lineCode, values: l.byDay }))}
          />
          <Heatmap
            title="Por hora do dia"
            columns={hours}
            columnLabel={(h, i) => (i % 3 === 0 ? h : "")}
            rows={summary.lines.map((l) => ({ lineCode: l.lineCode, values: l.byHour }))}
          />
          <p className="text-xs text-mist-400">
            Baseado nas verificações periódicas de status: os valores são aproximados.
          </p>
        </>
      )}
    </div>
  );
}
