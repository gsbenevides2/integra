import React, { useState } from "react";

import { Switch } from "@public/components/Switch";
import { useToast } from "@public/components/Toast";

import { list, put, useHost } from "../api";
import { Card, Chart, Facts, Loading, type Point, Table, useRates } from "../component/ui";
import { bytes } from "../format";
import type { Overview } from "../types";

export interface HistoryPoint {
  collectedAt: string;
  cpuPercent?: number | null;
  cpuTemperature?: number | null;
  load1?: number | null;
  swapUsedMb?: number | null;
  diskReadKbs?: number | null;
  diskWriteKbs?: number | null;
}

const COLLECTORS: [job: string, label: string][] = [
  ["serverMetrics.collect", "Coletar métricas e exportar"],
  ["serverMetrics.speedtest", "Teste de velocidade periódico"],
];

/** Collection is two cron jobs; this is the same switch the Crons screen has. */
function Collectors() {
  const { showToast } = useToast();
  const [jobs, setJobs] = useState<{ name: string; enabled: boolean }[] | null>(null);
  const load = () => list<{ name: string; enabled: boolean }[]>("/api/crons").then(setJobs, () => setJobs([]));
  React.useEffect(() => {
    load();
  }, []);
  const toggle = async (name: string, enabled: boolean) => {
    try {
      await put(`/api/crons/${name}/enabled`, { enabled });
      await load();
    } catch (failure) {
      showToast((failure as Error).message, "error");
    }
  };
  return (
    <Card title="Configurações de métricas">
      {COLLECTORS.map(([name, label]) => (
        <Switch
          key={name}
          label={label}
          disabled={!jobs?.some((j) => j.name === name)}
          checked={Boolean(jobs?.find((j) => j.name === name)?.enabled)}
          onChange={(enabled) => toggle(name, enabled)}
        />
      ))}
    </Card>
  );
}

const HISTORY: [title: string, lines: [keyof HistoryPoint & string, string][]][] = [
  ["CPU (%) e temperatura (°C)", [["cpuPercent", "CPU"], ["cpuTemperature", "Temperatura"]]],
  ["Carga (1 min)", [["load1", "Carga"]]],
  ["Swap usada (MB)", [["swapUsedMb", "Swap"]]],
  ["Disco (kB/s)", [["diskReadKbs", "Leitura"], ["diskWriteKbs", "Escrita"]]],
];

export function MetricsLive({ history }: { history: HistoryPoint[] }) {
  const { data, error, at } = useHost<Overview>("/overview", {}, 5000);
  const disks = useRates(data?.disks, at, ["read", "written"]);
  const net = useRates(data?.network.filter((n) => n.name !== "lo"), at, ["rx", "tx"]);
  const points = history.map((h) => ({ ...h, time: new Date(h.collectedAt).toLocaleTimeString("pt-BR") })) as unknown as Point[];

  return (
    <div className="
      grid grid-cols-1 gap-3
      lg:grid-cols-2
    ">
      {!data ? <Loading error={error} /> : <>
        <Card title="CPU e memória agora">
          <Facts rows={[
            ["Uso", `${data.cpu.percent}% de ${data.cpu.cores} CPUs`],
            ["Temperatura", data.cpu.temperature === null ? "—" : `${data.cpu.temperature} °C`],
            ["Carga 1, 5 e 15 min", data.cpu.load.map((l) => l.toFixed(2)).join(" · ")],
            ["RAM disponível", bytes(data.memory.available)],
            ["Swap disponível", bytes(data.memory.swapFree)],
          ]} />
        </Card>
        <Card title="Espaço livre">
          {data.filesystems.map((fs) => (
            <p key={fs.target} className={`
              flex justify-between gap-2 text-sm
              ${fs.used / fs.size > 0.85 ? `text-orange-300` : ""}
            `}>
              <span>{fs.target}</span>
              <span>{fs.used / fs.size > 0.85 && "⚠ "}{bytes(fs.avail)} livre</span>
            </p>
          ))}
        </Card>
        <Card title="Serviços que mais usam memória">
          <Table rows={data.services.memory} id={(s) => s.unit} columns={[{ title: "Serviço", render: (s) => s.unit }, { title: "Usado", render: (s) => bytes(s.memory) }]} />
        </Card>
        <Card title="Serviços que mais usam disco">
          <Table rows={data.services.io} id={(s) => s.unit} columns={[{ title: "Serviço", render: (s) => s.unit }, { title: "Leitura", render: (s) => bytes(s.read) }, { title: "Escrita", render: (s) => bytes(s.written) }]} />
        </Card>
        <Card title="Discos agora (kB/s)"><Chart data={disks.points} lines={[["read", "Leitura"], ["written", "Escrita"]]} /></Card>
        <Card title="Rede agora (kB/s)">
          <Chart data={net.points} lines={[["rx", "Entrada"], ["tx", "Saída"]]} />
          <Table
            rows={data.network}
            id={(n) => n.name}
            columns={[
              { title: "Interface", render: (n) => n.name },
              { title: "Entrada", render: (n) => net.rates[n.name]?.[0] ?? "—" },
              { title: "Saída", render: (n) => net.rates[n.name]?.[1] ?? "—" },
            ]}
          />
        </Card>
      </>}
      {HISTORY.map(([title, lines]) => (
        <Card key={title} title={`Histórico: ${title}`}><Chart data={points} lines={lines} /></Card>
      ))}
      <Collectors />
    </div>
  );
}
