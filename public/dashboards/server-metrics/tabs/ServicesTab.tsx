import React, { useState } from "react";

import { Button } from "@public/components/Button";
import { Input } from "@public/components/Input";
import { Modal } from "@public/components/Modal";
import { SegmentedControl } from "@public/components/SegmentedControl";
import { Select } from "@public/components/Select";
import { useToast } from "@public/components/Toast";

import { post, useHost } from "../api";
import { ActionButton, useAction } from "../component/actions";
import { Card, Facts, Loading, Table } from "../component/ui";
import { dateTime } from "../format";

interface Unit {
  unit: string;
  description: string;
  active: string;
  sub: string;
  enabled: string;
  next?: number | null;
  last?: number | null;
}

type Kind = "service" | "target" | "socket" | "timer" | "path";
type Scope = "system" | "user";

const KINDS: [Kind, string][] = [["service", "Serviços"], ["target", "Targets"], ["socket", "Sockets"], ["timer", "Timers"], ["path", "Paths"]];
const VERBS: [string, string][] = [
  ["start", "Iniciar"], ["stop", "Parar"], ["restart", "Reiniciar"], ["enable", "Habilitar"],
  ["disable", "Desabilitar"], ["reset-failed", "Limpar falha"], ["mask", "Mascarar"], ["unmask", "Desmascarar"],
];
const PINS = "server.pinnedUnits";

const distinct = (values: string[]) => [{ value: "", label: "Todos" }, ...[...new Set(values.filter(Boolean))].map((v) => ({ value: v, label: v }))];

function UnitDetail({ name, scope, onChange }: { name: string; scope: Scope; onChange: () => void }) {
  const { data, error, reload } = useHost<{ properties: Record<string, string>; log: string[] }>("/unit", { name, scope });
  const { showToast } = useToast();
  const ask = useAction();
  if (!data) return <Loading error={error} />;
  const p = data.properties;
  const done = () => {
    reload();
    onChange();
  };

  const act = async (verb: string, label: string) => {
    if (scope === "system") return ask({ action: "unit", title: `${label} ${name}`, args: { unit: name, verb }, onDone: done });
    try {
      await post("/user-unit", { unit: name, verb });
      showToast("Feito", "success");
      done();
    } catch (failure) {
      showToast((failure as Error).message, "error");
    }
  };

  return (
    <div className="flex max-h-[70dvh] flex-col gap-2 overflow-y-auto" data-o2-privacy="mask">
      <Facts rows={[
        ["Descrição", p.Description],
        ["Estado", `${p.ActiveState} (${p.SubState})`],
        ["Arquivo", `${p.FragmentPath} — ${p.UnitFileState || "sem estado"}`],
        ...["Requires", "Wants", "After", "Before", "Conflicts", "Triggers", "TriggeredBy"]
          .filter((key) => p[key])
          .map((key): [string, string] => [key, p[key]!]),
      ]} />
      <div className="flex flex-wrap gap-1">
        {VERBS.map(([verb, label]) => (
          <Button key={verb} type="button" variant="secondary" className="
            border border-mist-600
          " onClick={() => act(verb, label)}>
            {label}
          </Button>
        ))}
      </div>
      <pre className="text-xs whitespace-pre-wrap">{data.log.join("\n")}</pre>
    </div>
  );
}

export function ServicesTab({ initialUnit }: { initialUnit?: string }) {
  const [kind, setKind] = useState<Kind>("service");
  const [scope, setScope] = useState<Scope>("system");
  const [filter, setFilter] = useState("");
  const [active, setActive] = useState("");
  const [enabled, setEnabled] = useState("");
  const [open, setOpen] = useState<string | null>(initialUnit ?? null);
  const [pinned, setPinned] = useState<string[]>(() => JSON.parse(localStorage.getItem(PINS) ?? "[]"));
  const { data, error, reload } = useHost<{ units: Unit[] }>("/units", { type: kind, scope }, 15_000);

  const pin = (unit: string) => {
    const next = pinned.includes(unit) ? pinned.filter((u) => u !== unit) : [...pinned, unit];
    localStorage.setItem(PINS, JSON.stringify(next));
    setPinned(next);
  };

  const units = data?.units ?? [];
  const rows = units
    .filter((u) => `${u.unit} ${u.description}`.toLowerCase().includes(filter.toLowerCase()))
    .filter((u) => (!active || u.active === active) && (!enabled || u.enabled === enabled))
    .sort((a, b) => Number(pinned.includes(b.unit)) - Number(pinned.includes(a.unit)));

  return (
    <Card
      title="systemd"
      actions={<>
        <SegmentedControl options={[["system", "Sistema"], ["user", "Usuário"]]} value={scope} onChange={setScope} />
        {kind === "timer" && (
          <ActionButton spec={{
            action: "create-timer",
            title: "Criar temporizador",
            warning: "O comando roda com o usuário do Integra, via /bin/sh.",
            fields: [
              { name: "name", label: "Nome" },
              { name: "description", label: "Descrição" },
              { name: "command", label: "Comando" },
              { name: "trigger", label: "Gatilho", type: "select", value: "calendar", options: [["calendar", "Em horário"], ["boot", "Após iniciar o sistema"]] },
              { name: "calendar", label: "Quando (OnCalendar: daily, *-*-* 03:00)" },
              { name: "delay", label: "Atraso após o boot (30s, 5min, 1h)" },
            ],
            onDone: reload,
          }}>
            Criar timer
          </ActionButton>
        )}
      </>}
    >
      <SegmentedControl options={KINDS} value={kind} onChange={setKind} buttonClassName="px-2 py-1" />
      <div className="flex flex-wrap items-end gap-2">
        <Input id="unit-filter" aria-label="Filtrar" placeholder="Filtrar por nome ou descrição" value={filter} onChange={(e) => setFilter(e.target.value)} />
        <Select aria-label="Estado ativo" value={active} onChange={setActive} options={distinct(units.map((u) => u.active))} />
        <Select aria-label="Estado do arquivo" value={enabled} onChange={setEnabled} options={distinct(units.map((u) => u.enabled))} />
      </div>
      {!data ? <Loading error={error} /> : (
        <Table
          rows={rows}
          id={(u) => u.unit}
          onOpen={(u) => setOpen(u.unit)}
          columns={[
            {
              title: "Fixar",
              render: (u) => (
                <button
                  type="button"
                  aria-label={`Fixar ${u.unit}`}
                  className="cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    pin(u.unit);
                  }}
                >
                  {pinned.includes(u.unit) ? "★" : "☆"}
                </button>
              ),
            },
            { title: "Unidade", render: (u) => u.unit },
            { title: "Descrição", render: (u) => u.description },
            { title: "Estado", render: (u) => <span className={u.active === "failed" ? `
              text-red-400
            ` : ""}>{u.active} ({u.sub})</span> },
            { title: "Arquivo", render: (u) => u.enabled },
            ...(kind === "timer"
              ? [
                  { title: "Próxima", render: (u: Unit) => dateTime(u.next) },
                  { title: "Última", render: (u: Unit) => dateTime(u.last) },
                ]
              : []),
          ]}
        />
      )}
      <Modal isOpen={Boolean(open)} onClose={() => setOpen(null)} title={open ?? ""}>
        {open && <UnitDetail key={open} name={open} scope={scope} onChange={reload} />}
      </Modal>
    </Card>
  );
}
