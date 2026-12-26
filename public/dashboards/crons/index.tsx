import React, { useCallback, useEffect, useState } from "react";

import { Button } from "@public/components/Button";
import {
  DashboardData,
  useGlobalDrawer,
} from "@public/components/GlobalDrawerContext/context";
import { IconButton } from "@public/components/IconButton";
import { Switch } from "@public/components/Switch";
import { useToast } from "@public/components/Toast";

import {
  Bars3Icon,
  PlayIcon,
  ServerStackIcon,
} from "@heroicons/react/24/outline";

import { getCronsEdenClient } from "./client";

interface CronJob {
  name: string;
  label: string;
  schedule: string;
  scheduleLabel: string;
  enabled: boolean;
}

interface CronListResponse {
  ok: boolean;
  jobs: CronJob[];
}

interface CronRunResponse {
  ok: boolean;
  job?: string;
  elapsed?: number;
  error?: string;
}

const REFRESH_INTERVAL_MS = 30000;

export function CronsDashboard() {
  const { showToast } = useToast();
  const globalDrawer = useGlobalDrawer();
  const [jobs, setJobs] = useState<CronJob[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [runningJobs, setRunningJobs] = useState<Set<string>>(new Set());
  const [lastResult, setLastResult] = useState<
    Record<string, { elapsed: number } | { error: string }>
  >({});

  const fetchJobs = useCallback(
    async (useLoading: boolean) => {
      if (useLoading) setIsLoading(true);
      const client = getCronsEdenClient();
      const { data, error } = await client.api.crons.list.get();
      if (error) {
        showToast("Falha ao buscar tarefas agendadas", "error");
      } else {
        const resp = data as unknown as CronListResponse | undefined;
        if (resp?.ok) {
          setJobs(resp.jobs ?? []);
        }
      }
      if (useLoading) setIsLoading(false);
    },
    [showToast],
  );

  useEffect(() => {
    fetchJobs(true);
    const interval = setInterval(() => fetchJobs(false), REFRESH_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [fetchJobs]);

  const toggleJob = useCallback(
    async ({ name: jobName, label }: CronJob, enabled: boolean) => {
      // optimistic: the switch moves at once and goes back if the server refuses
      const set = (value: boolean) =>
        setJobs((current) => current.map((j) => (j.name === jobName ? { ...j, enabled: value } : j)));
      set(enabled);
      const { error } = await getCronsEdenClient().api.crons({ jobName }).enabled.put({ enabled });
      if (error) {
        set(!enabled);
        showToast(`Falha ao ${enabled ? "ativar" : "desativar"} ${label}`, "error");
        return;
      }
      showToast(`${label} ${enabled ? "ativada" : "desativada"}`, "success");
    },
    [showToast],
  );

  const runJob = useCallback(
    async ({ name: jobName, label }: CronJob) => {
      const updated = new Set(runningJobs);
      updated.add(jobName);
      setRunningJobs(updated);

      const client = getCronsEdenClient();
      const { data, error } = await client.api.crons.run({ jobName }).post();

      const afterRun = new Set(runningJobs);
      afterRun.delete(jobName);
      setRunningJobs(afterRun);

      if (error) {
        const errorMessage =
          "message" in error && typeof error.message === "string"
            ? error.message
            : "Erro desconhecido";
        setLastResult((prev) => ({
          ...prev,
          [jobName]: { error: errorMessage },
        }));
        showToast(`Falha ao executar ${label}`, "error");
        return;
      }

      const resp = data as unknown as CronRunResponse | undefined;
      if (!resp?.ok) {
        setLastResult((prev) => ({
          ...prev,
          [jobName]: { error: resp?.error ?? "Erro desconhecido" },
        }));
        showToast(resp?.error ?? `Falha ao executar ${label}`, "error");
      } else {
        setLastResult((prev) => ({
          ...prev,
          [jobName]: { elapsed: resp.elapsed! },
        }));
        showToast(`${label} concluído em ${resp.elapsed}ms`, "success");
      }
    },
    [runningJobs, showToast],
  );

  return (
    <div className="flex flex-col gap-4 p-3">
      <div className="flex items-center gap-2">
        <IconButton
          onClick={() => globalDrawer.setIsOpen(true)}
          aria-label="Abrir menu"
        >
          <Bars3Icon className="size-5" />
        </IconButton>
        <h1 className="text-xl">Tarefas agendadas</h1>
      </div>

      {isLoading ? (
        <p className="text-sm text-mist-400">Carregando tarefas...</p>
      ) : jobs.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-16 text-center">
          <ServerStackIcon className="size-10 text-mist-500" />
          <p className="text-mist-200">Nenhuma tarefa agendada</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-md bg-gray-800">
          <table className="w-full text-sm">
            <thead>
              <tr
                className="
                  border-b border-gray-700 text-left text-xs text-mist-400
                "
              >
                <th className="px-3 py-2 font-normal">Tarefa</th>
                <th className="px-3 py-2 font-normal">Ativa</th>
                <th className="px-3 py-2 font-normal">Agendamento</th>
                <th className="
                  hidden px-3 py-2 font-normal
                  sm:table-cell
                ">
                  Última execução
                </th>
                <th className="px-3 py-2 font-normal" />
              </tr>
            </thead>
            <tbody className="stagger-in">
              {jobs.map((job) => (
                <tr
                  key={job.name}
                  className="
                    border-b border-gray-700
                    last:border-0
                    hover:bg-gray-700/40
                  "
                >
                  <td className="px-3 py-2">
                    <span className="text-mist-100">{job.label}</span>
                    <br />
                    <span className="text-[10px] text-mist-400">
                      {job.name}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <Switch
                      checked={job.enabled}
                      onChange={(value) => toggleJob(job, value)}
                      label={job.enabled ? "Ativa" : "Pausada"}
                    />
                  </td>
                  <td className={`
                    px-3 py-2
                    ${job.enabled ? "" : "opacity-50"}
                  `}>
                    <span className="text-xs text-mist-300">
                      {job.scheduleLabel}
                    </span>
                    <br />
                    <span className="text-[10px] text-mist-500">
                      {job.schedule}
                    </span>
                  </td>
                  <td className="
                    hidden px-3 py-2
                    sm:table-cell
                  ">
                    {runningJobs.has(job.name) ? (
                      <span className="text-xs text-yellow-300">
                        Executando...
                      </span>
                    ) : job.name in lastResult ? (
                      "elapsed" in lastResult[job.name] ? (
                        <span className="text-xs text-green-300">
                          OK —{" "}
                          {
                            (lastResult[job.name] as { elapsed: number })
                              .elapsed
                          }
                          ms
                        </span>
                      ) : (
                        <span className="text-xs text-red-300">Erro</span>
                      )
                    ) : (
                      <span className="text-xs text-mist-400">—</span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-right">
                    <Button
                      variant="secondary"
                      aria-label={`Executar ${job.label}`}
                      isLoading={runningJobs.has(job.name)}
                      disabled={runningJobs.has(job.name)}
                      onClick={() => runJob(job)}
                    >
                      <PlayIcon className="size-4" />
                      <span className="
                        hidden
                        sm:inline
                      ">Executar</span>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export const cronsDashboard: DashboardData = {
  id: "crons",
  content: CronsDashboard,
  icon: ServerStackIcon,
  name: "Tarefas agendadas",
};
