import React, { useEffect, useState } from "react";

import { Button } from "@public/components/Button";
import { Modal } from "@public/components/Modal";

import { get } from "../api";
import type { Navigate } from "../types";
import { Loading } from "./ui";

export type Entry = Record<string, string>;
export type LogFilters = Partial<Record<"since" | "priority" | "identifier" | "unit" | "search", string>>;

const FOLLOW_MS = 3000;
const KEEP = 1000;

const when = (e: Entry) => new Date(Number(e.__REALTIME_TIMESTAMP) / 1000);

/** Newest first, grouped by day, identical neighbours folded into one line. */
export function groupEntries(entries: Entry[]) {
  const days: { day: string; lines: { entry: Entry; count: number }[] }[] = [];
  for (const entry of [...entries].reverse()) {
    const day = when(entry).toLocaleDateString("pt-BR");
    let group = days.at(-1);
    if (group?.day !== day) days.push((group = { day, lines: [] }));
    const last = group.lines.at(-1);
    if (last && last.entry.MESSAGE === entry.MESSAGE && last.entry.SYSLOG_IDENTIFIER === entry.SYSLOG_IDENTIFIER) last.count++;
    else group.lines.push({ entry, count: 1 });
  }
  return days;
}

export function LogList({ filters, follow, navigate, onIdentifiers }: {
  filters: LogFilters;
  follow: boolean;
  navigate?: Navigate;
  onIdentifiers?: (identifiers: string[]) => void;
}) {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState<Entry | null>(null);
  const key = JSON.stringify(filters);

  useEffect(() => {
    let alive = true;
    let cursor: string | undefined;
    let busy = false;
    const read = async () => {
      if (busy) return;
      busy = true;
      try {
        const data = await get<{ entries: Entry[]; identifiers: string[] }>("/logs", { ...JSON.parse(key), cursor });
        if (!alive) return;
        const fresh = Boolean(cursor);
        cursor = data.entries.at(-1)?.__CURSOR ?? cursor;
        setEntries((old) => (fresh ? [...(old ?? []), ...data.entries].slice(-KEEP) : data.entries));
        onIdentifiers?.(data.identifiers);
        setError(null);
      } catch (failure) {
        if (alive) setError((failure as Error).message);
      } finally {
        busy = false;
      }
    };
    setEntries(null);
    read();
    const timer = follow ? setInterval(read, FOLLOW_MS) : undefined;
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [key, follow]);

  if (!entries) return <Loading error={error} />;
  const unit = open?._SYSTEMD_UNIT ?? open?.UNIT;

  return (
    // journal lines are kept out of the session replay
    <div className="flex flex-col gap-2" data-o2-privacy="mask">
      {entries.length === 0 && <p className="text-sm text-mist-400">Nenhuma entrada de log.</p>}
      {groupEntries(entries).map(({ day, lines }) => (
        <div key={day}>
          <h3 className="text-sm font-semibold">{day}</h3>
          {lines.map(({ entry, count }) => (
            <button
              type="button"
              key={entry.__CURSOR}
              onClick={() => setOpen(entry)}
              className="
                flex w-full cursor-pointer items-start gap-2 border-t
                border-gray-700 py-1 text-left text-xs
                hover:bg-gray-700
              "
            >
              <span className={Number(entry.PRIORITY) <= 3 ? "text-red-400" : `
                text-mist-400
              `}>
                {when(entry).toLocaleTimeString("pt-BR")}
              </span>
              <span className="min-w-0 grow wrap-anywhere">{entry.MESSAGE}</span>
              {count > 1 && <span className="rounded-full bg-gray-700 px-2">{count}</span>}
              <span className="text-mist-400">{entry.SYSLOG_IDENTIFIER}</span>
            </button>
          ))}
        </div>
      ))}
      <Modal isOpen={Boolean(open)} onClose={() => setOpen(null)} title={open?.SYSLOG_IDENTIFIER ?? "Entrada"}>
        {open && (
          <div className="
            flex max-h-[70dvh] flex-col gap-2 overflow-y-auto text-xs
          " data-o2-privacy="mask">
            {Object.entries(open).map(([field, value]) => (
              <p key={field} className="wrap-anywhere"><strong>{field}</strong> {value}</p>
            ))}
            {unit && navigate && (
              <Button type="button" onClick={() => navigate("services", unit)}>Ir para {unit}</Button>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
