import React, { type ReactNode, useEffect, useRef, useState } from "react";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function Card({ title, actions, children }: { title: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-2 rounded-lg bg-gray-800 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold">{title}</h2>
        <div className="flex flex-wrap gap-1">{actions}</div>
      </div>
      {children}
    </section>
  );
}

export function Facts({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
      {rows.map(([label, value]) => (
        <React.Fragment key={label}>
          <dt className="text-mist-400">{label}</dt>
          <dd className="wrap-anywhere">{value}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}

export interface Column<T> {
  title: string;
  render: (row: T) => ReactNode;
  /** Makes the column sortable by this value. */
  sort?: (row: T) => string | number;
}

export function Table<T>({ columns, rows, id, onOpen }: {
  columns: Column<T>[];
  rows: T[];
  id: (row: T) => string;
  onOpen?: (row: T) => void;
}) {
  const [order, setOrder] = useState<{ column: number; reverse: boolean } | null>(null);
  const sorted = [...rows];
  if (order) {
    const key = columns[order.column]!.sort!;
    sorted.sort((a, b) => {
      const [x, y] = [key(a), key(b)];
      return (x < y ? -1 : x > y ? 1 : 0) * (order.reverse ? -1 : 1);
    });
  }
  if (rows.length === 0) return <p className="text-sm text-mist-400">Nada para mostrar.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="text-mist-400">
          <tr>
            {columns.map((column, index) => (
              <th key={column.title} className="
                px-2 py-1 font-normal whitespace-nowrap
              ">
                {column.sort ? (
                  <button
                    type="button"
                    className="cursor-pointer"
                    onClick={() => setOrder({ column: index, reverse: order?.column === index && !order.reverse })}
                  >
                    {column.title} ↕
                  </button>
                ) : column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr
              key={id(row)}
              onClick={onOpen && (() => onOpen(row))}
              className={`
                border-t border-gray-700
                ${onOpen ? `
                  cursor-pointer
                  hover:bg-gray-700
                ` : ""}
              `}
            >
              {columns.map((column) => (
                <td key={column.title} className="
                  px-2 py-1 align-top wrap-anywhere
                ">{column.render(row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Loading({ error }: { error: string | null }) {
  return error
    ? <p className="text-sm text-red-400">{error}</p>
    : <p className="animate-pulse text-sm text-mist-400">Lendo o servidor...</p>;
}

const COLORS = ["#60a5fa", "#f97316", "#34d399", "#e879f9"];
const POINTS = 60;

export type Point = { time: string } & Record<string, number | string>;

export function Chart({ data, lines }: { data: Point[]; lines: [key: string, label: string][] }) {
  return (
    <ResponsiveContainer width="100%" height={140}>
      <LineChart data={data}>
        <XAxis dataKey="time" tick={{ fontSize: 10 }} />
        <YAxis tick={{ fontSize: 10 }} width={45} />
        <Tooltip contentStyle={{ background: "#1f2937", border: "none" }} />
        {lines.map(([key, label], index) => (
          <Line key={key} dataKey={key} name={label} stroke={COLORS[index % COLORS.length]} dot={false} isAnimationActive={false} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

export interface Counter {
  name: string;
}

/** Turns cumulative byte counters into a short history of kB/s. */
export function useRates<T extends Counter>(counters: T[] | undefined, at: number, keys: (keyof T & string)[]) {
  const previous = useRef<{ at: number; totals: number[] } | null>(null);
  const [points, setPoints] = useState<Point[]>([]);
  const rows = useRef<Record<string, number[]>>({});
  const [rates, setRates] = useState<Record<string, number[]>>({});
  const before = useRef<Record<string, number[]>>({});

  useEffect(() => {
    if (!counters) return;
    const totals = keys.map((key) => counters.reduce((sum, c) => sum + Number(c[key]), 0));
    const last = previous.current;
    const seconds = last ? Math.max((at - last.at) / 1000, 0.001) : 0;
    const rate = (now: number, then: number) => Math.max(0, Math.round((now - then) / 1024 / seconds));
    if (last) {
      const point: Point = { time: new Date(at).toLocaleTimeString("pt-BR") };
      keys.forEach((key, i) => ((point as Record<string, number | string>)[key] = rate(totals[i]!, last.totals[i]!)));
      setPoints((list) => [...list, point].slice(-POINTS));
    }
    for (const c of counters) {
      const now = keys.map((key) => Number(c[key]));
      const then = before.current[c.name];
      if (then && last) rows.current[c.name] = now.map((value, i) => rate(value, then[i]!));
      before.current[c.name] = now;
    }
    setRates({ ...rows.current });
    previous.current = { at, totals };
    // a new reading is what matters, `keys` is a literal at every call site
  }, [at]);

  return { points, rates };
}
