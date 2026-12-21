import React, { useId, useState } from "react";

import { Input } from "@public/components/Input";

const MAX_SUGGESTIONS = 8;

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

export interface SearchableStation { name: string; lines: number[] }

/** Stations whose name starts with the query first, then those with it anywhere; accents and case ignored. */
export function suggest(stations: SearchableStation[], query: string): SearchableStation[] {
  const q = norm(query.trim());
  if (!q) return [];
  const rank = (s: SearchableStation) => {
    const name = norm(s.name);
    return name.startsWith(q) ? 0 : name.includes(q) ? 1 : -1;
  };
  return stations
    .map((s) => ({ s, r: rank(s) }))
    .filter(({ r }) => r >= 0)
    .sort((a, b) => a.r - b.r || a.s.name.localeCompare(b.s.name))
    .slice(0, MAX_SUGGESTIONS)
    .map(({ s }) => s);
}

interface Props {
  stations: SearchableStation[];
  /** Each line's colour, for the dots beside a suggestion. */
  color: (code: number) => string;
  onPick: (name: string) => void;
}

/** The station field with its suggestion list, like the bus line search. */
export function StationSearch({ stations, color, onPick }: Props) {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const listId = useId();
  const options = open ? suggest(stations, value) : [];

  const pick = (s: SearchableStation) => {
    setValue(s.name);
    setOpen(false);
    onPick(s.name);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false);
    else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && options.length > 0) {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + step + options.length) % options.length);
    } else if (e.key === "Enter" && options[active]) {
      e.preventDefault();
      pick(options[active]);
    }
  };

  return (
    <div className="relative">
      <Input
        role="combobox"
        aria-label="Buscar estação"
        aria-autocomplete="list"
        aria-expanded={options.length > 0}
        aria-controls={listId}
        aria-activedescendant={options[active] ? `${listId}-${active}` : undefined}
        autoComplete="off"
        placeholder="Buscar estação (ex.: Luz, Paulista)"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
        className="w-full"
      />
      {open && value.trim() !== "" && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Sugestões de estações"
          className="
            absolute inset-x-0 top-full z-30 mt-1 max-h-80 overflow-auto
            rounded-md border border-mist-600 bg-gray-900 py-1 text-sm shadow-xl
          "
        >
          {options.length === 0 ? (
            <li className="px-3 py-2 text-mist-400">Nenhuma estação encontrada</li>
          ) : (
            options.map((s, i) => (
              <li
                key={s.name}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                // mousedown would blur the field and close the list before the click lands
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(s)}
                className={`
                  flex cursor-pointer items-center gap-2 px-3 py-2
                  ${i === active ? "bg-mist-900" : ""}
                `}
              >
                <span className="flex-1">{s.name}</span>
                {s.lines.map((code) => (
                  <span key={code} className="size-2.5 rounded-full" style={{ backgroundColor: color(code) }} />
                ))}
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
