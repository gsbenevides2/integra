import React, { useId, useState } from "react";

import type { CatalogLine } from "@server/modules/nearby-bus/model";
import { Input } from "@public/components/Input";

import { lineColor, placeName } from "./format";

const MAX_SUGGESTIONS = 8;

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** "SANTO ANDRE (TERMINAL METROPOLITANO OESTE)" -> "Terminal Metropolitano Oeste" */
const detail = (place: string) => placeName(/\(([^)]+)\)/.exec(place)?.[1] ?? "");

/**
 * Lines matching the query: code prefix first, then code anywhere, then a city or
 * terminal name. Accents and case are ignored, so "santo andre" finds "SANTO ANDRÉ".
 */
export function suggest(catalog: CatalogLine[], query: string): CatalogLine[] {
  const q = norm(query.trim());
  if (!q) return [];
  const rank = (l: CatalogLine) => {
    const code = norm(l.code);
    if (code.startsWith(q)) return 0;
    if (code.includes(q)) return 1;
    if (norm(`${l.origin} ${l.destination}`).includes(q)) return 2;
    return -1;
  };
  return catalog
    .map((l) => ({ l, r: rank(l) }))
    .filter(({ r }) => r >= 0)
    .sort((a, b) => a.r - b.r || a.l.code.localeCompare(b.l.code))
    .slice(0, MAX_SUGGESTIONS)
    .map(({ l }) => l);
}

interface Props {
  catalog: CatalogLine[];
  value: string;
  onChange: (value: string) => void;
  /** A suggestion was chosen. */
  onPick: (code: string) => void;
  /** Codes already on screen: listed, but not pickable. */
  shown: string[];
  disabled?: boolean;
}

/** The line field with its own suggestion list (code, cities and terminals of each line). */
export function LineSearch({ catalog, value, onChange, onPick, shown, disabled }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const listId = useId();
  const options = open ? suggest(catalog, value) : [];
  const pickable = (l: CatalogLine) => !shown.includes(l.code);

  const pick = (l: CatalogLine) => {
    if (!pickable(l)) return;
    setOpen(false);
    onPick(l.code);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false);
    else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && options.length > 0) {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + step + options.length) % options.length);
    } else if (e.key === "Enter" && options[active]) {
      // Enter on a highlighted suggestion picks it; with no list it submits the typed code.
      e.preventDefault();
      pick(options[active]);
    }
  };

  // Not `relative`: the list spans the nearest positioned ancestor (the whole search row),
  // so on a phone it is wider than the field beside its button.
  return (
    <div>
      <Input
        role="combobox"
        aria-label="Linha da EMTU"
        aria-autocomplete="list"
        aria-expanded={options.length > 0}
        aria-controls={listId}
        aria-activedescendant={options[active] ? `${listId}-${options[active].code}` : undefined}
        autoComplete="off"
        placeholder="Número da linha ou cidade (ex.: 287, Diadema)"
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
        className="w-full"
        disabled={disabled}
      />
      {open && value.trim() !== "" && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Sugestões de linhas"
          className="
            absolute inset-x-0 top-full z-30 mt-1 max-h-80 overflow-auto
            rounded-md border border-mist-600 bg-gray-900 py-1 text-sm shadow-xl
          "
        >
          {options.length === 0 ? (
            <li className="px-3 py-2 text-mist-400">
              {catalog.length === 0 ? "Sugestões indisponíveis: digite o número da linha" : "Nenhuma linha encontrada"}
            </li>
          ) : (
            options.map((l, i) => (
              <li
                key={l.code}
                id={`${listId}-${l.code}`}
                role="option"
                aria-selected={i === active}
                aria-disabled={!pickable(l)}
                // mousedown would blur the field and close the list before the click lands
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(l)}
                className={`
                  flex items-center gap-3 px-3 py-2
                  ${i === active ? "bg-mist-900" : ""}
                  ${pickable(l) ? "cursor-pointer" : "opacity-50"}
                `}
              >
                <span
                  className="
                    min-w-12 rounded-md px-1.5 py-0.5 text-center font-bold
                    text-gray-950
                  "
                  style={{ backgroundColor: lineColor(l.code) }}
                >
                  {l.code}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate">
                    {placeName(l.origin)} ↔ {placeName(l.destination)}
                  </span>
                  <span className="truncate text-xs text-mist-400">
                    {[detail(l.origin), detail(l.destination)].filter(Boolean).join(" · ")}
                  </span>
                </span>
                {!pickable(l) && <span className="text-xs text-mist-400">Na lista</span>}
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
