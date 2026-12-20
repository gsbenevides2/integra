import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { CalendarDaysIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

const MONTHS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const WEEKDAYS = ["D", "S", "T", "Q", "Q", "S", "S"];

const pad = (n: number) => String(n).padStart(2, "0");
/** Local calendar date as `YYYY-MM-DD` (never through UTC, which can shift the day). */
const iso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const parse = (value: string) => {
  const [y, m, d] = value.split("-").map(Number) as [number, number, number];
  return { y, m: m - 1, d };
};
const show = (value: string) => {
  const { y, m, d } = parse(value);
  return `${pad(d)}/${pad(m + 1)}/${y}`;
};

interface Props {
  label?: string;
  id?: string;
  /** `YYYY-MM-DD`. */
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

/**
 * Custom calendar instead of the browser's `<input type="date">` (unstyleable popup).
 * Same approach as Select: portaled, fixed-positioned list, hidden input for forms.
 */
export function DatePicker({ label, id, value, onChange, disabled }: Props) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => parse(value));
  const [box, setBox] = useState({ left: 0, top: 0 });
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const t = new Date();
  const today = iso(t.getFullYear(), t.getMonth(), t.getDate());

  const toggle = () => {
    if (open) return setOpen(false);
    const rect = button.current!.getBoundingClientRect();
    setBox({ left: rect.left, top: rect.bottom + 4 });
    setView(parse(value));
    setOpen(true);
  };
  const pick = (next: string) => {
    onChange(next);
    setOpen(false);
    button.current?.focus();
  };
  const shift = (by: number) => setView(({ y, m }) => {
    const next = new Date(y, m + by, 1);
    return { y: next.getFullYear(), m: next.getMonth(), d: 1 };
  });

  useEffect(() => {
    if (!open) return;
    const away = (event: Event) => {
      const target = event.target as Node;
      if (!panel.current?.contains(target) && !button.current?.contains(target)) setOpen(false);
    };
    const close = (event: Event) => {
      if (!panel.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close, true);
    return () => {
      document.removeEventListener("pointerdown", away);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", close, true);
    };
  }, [open]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape" && open) {
      event.stopPropagation(); // do not also close the modal that holds the picker
      setOpen(false);
    }
  };

  const blanks = new Date(view.y, view.m, 1).getDay();
  const days = new Date(view.y, view.m + 1, 0).getDate();

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={fieldId} className="text-xs text-mist-300">
          {label}
        </label>
      )}
      <input type="hidden" name={id} value={value} />
      <button
        ref={button}
        id={fieldId}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        disabled={disabled}
        onClick={toggle}
        onKeyDown={onKeyDown}
        className="
          flex w-full cursor-pointer items-center justify-between gap-2
          rounded-md border border-mist-600 bg-gray-900 p-2 text-left outline-0
          transition-colors
          focus:border-mist-300
          disabled:cursor-not-allowed disabled:opacity-60
        "
      >
        <span>{show(value)}</span>
        <CalendarDaysIcon className="size-4 shrink-0 text-mist-400" />
      </button>
      {open &&
        createPortal(
          <div
            ref={panel}
            role="dialog"
            aria-label="Escolher dia"
            onKeyDown={onKeyDown}
            style={{ left: box.left, top: box.top }}
            className="
              fixed z-70 w-64 rounded-md border border-mist-600 bg-gray-900 p-3
              text-sm shadow-xl
            "
          >
            <div className="mb-2 flex items-center justify-between">
              <button type="button" aria-label="Mês anterior" onClick={() => shift(-1)} className="
                cursor-pointer rounded-md p-1
                hover:bg-gray-700
              ">
                <ChevronLeftIcon className="size-4" />
              </button>
              <span className="font-medium">{MONTHS[view.m]} {view.y}</span>
              <button type="button" aria-label="Próximo mês" onClick={() => shift(1)} className="
                cursor-pointer rounded-md p-1
                hover:bg-gray-700
              ">
                <ChevronRightIcon className="size-4" />
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {WEEKDAYS.map((w, i) => (
                <span key={i} className="py-1 text-xs text-mist-400">{w}</span>
              ))}
              {Array.from({ length: blanks }, (_, i) => <span key={`b${i}`} />)}
              {Array.from({ length: days }, (_, i) => {
                const day = iso(view.y, view.m, i + 1);
                return (
                  <button
                    key={day}
                    type="button"
                    aria-label={show(day)}
                    aria-pressed={day === value}
                    onClick={() => pick(day)}
                    className={`
                      cursor-pointer rounded-md py-1
                      ${day === value ? "bg-mist-600 font-medium text-white" : `
                        hover:bg-gray-700
                      `}
                      ${day === today && day !== value ? `
                        border border-mist-500
                      ` : ""}
                    `}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => pick(today)}
              className="
                mt-2 w-full cursor-pointer rounded-md py-1 text-xs text-mist-300
                hover:bg-gray-700
              "
            >
              Hoje
            </button>
          </div>,
          document.body,
        )}
    </div>
  );
}
