import React, { type FormEvent, useState } from "react";

import { Button } from "@public/components/Button";
import { Input } from "@public/components/Input";
import { Select } from "@public/components/Select";

import { type LogFilters, LogList } from "../component/LogList";
import { Card } from "../component/ui";
import type { Navigate } from "../types";

const PERIODS = [
  { value: "-1h", label: "Última hora" },
  { value: "-24h", label: "Últimas 24 horas" },
  { value: "-7d", label: "Últimos 7 dias" },
  { value: "", label: "Tudo" },
];

const PRIORITIES = [
  { value: "crit", label: "Crítico e acima" },
  { value: "err", label: "Erro e acima" },
  { value: "warning", label: "Aviso e acima" },
  { value: "info", label: "Informação e acima" },
  { value: "", label: "Tudo" },
];

/** `priority:err identifier:sudo text` — fields first, the rest is searched. */
export function parseSearch(text: string): LogFilters {
  const filters: LogFilters = {};
  const rest: string[] = [];
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const match = /^(priority|identifier|unit|since):(.+)$/.exec(word);
    if (match) filters[match[1] as keyof LogFilters] = match[2];
    else rest.push(word);
  }
  if (rest.length) filters.search = rest.join(" ");
  return filters;
}

export function LogsTab({ navigate }: { navigate: Navigate }) {
  const [since, setSince] = useState("-24h");
  const [priority, setPriority] = useState("err");
  const [identifier, setIdentifier] = useState("");
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");
  const [follow, setFollow] = useState(true);
  const [identifiers, setIdentifiers] = useState<string[]>([]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSearch(text);
  };

  return (
    <Card
      title="Logs"
      actions={<Button type="button" variant="secondary" onClick={() => setFollow(!follow)}>{follow ? "Pausar" : "Acompanhar"}</Button>}
    >
      <form onSubmit={submit} className="flex flex-wrap items-end gap-2">
        <Select aria-label="Período" value={since} onChange={setSince} options={PERIODS} />
        <Select aria-label="Prioridade" value={priority} onChange={setPriority} options={PRIORITIES} />
        <Select
          aria-label="Identificador"
          value={identifier}
          onChange={setIdentifier}
          options={[{ value: "", label: "Todos" }, ...identifiers.map((i) => ({ value: i, label: i }))]}
        />
        <Input id="log-search" aria-label="Busca" placeholder="texto, unit:ssh.service..." value={text} onChange={(e) => setText(e.target.value)} />
        <Button type="submit">Buscar</Button>
      </form>
      <LogList
        filters={{ since, priority, identifier, ...parseSearch(search) }}
        follow={follow}
        navigate={navigate}
        onIdentifiers={setIdentifiers}
      />
    </Card>
  );
}
