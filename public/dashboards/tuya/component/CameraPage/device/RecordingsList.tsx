import React, { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@public/components/Button";
import { Input } from "@public/components/Input";
import { useToast } from "@public/components/Toast";

import { ArrowDownTrayIcon, CheckIcon, PlayIcon } from "@heroicons/react/24/outline";

import { getCamerasEdenClient } from "./client";
import { type Camera, errorMessage } from "./forms";

interface Recording {
  begin: string;
  end: string;
  /** KiB */
  size: number;
  file: string;
}

interface Job {
  status: "queued" | "downloading" | "converting" | "ready" | "error";
  received: number;
  total: number;
  error?: string;
}

/** What to do once a recording is ready. */
type Intent = "play" | "save" | "prefetch";

export const POLL_MS = 1000;

const recordings = (camera: Camera) => getCamerasEdenClient().api.cameras.devices({ id: camera.id }).recordings;
const fileUrl = (camera: Camera, r: Recording, download = false) =>
  `/api/cameras/devices/${camera.id}/recordings/file.mp4?file=${encodeURIComponent(r.file)}${download ? "&download=true" : ""}`;
const mb = (bytes: number) => (bytes / 1024 / 1024).toFixed(0);
const time = (r: Recording) => `${r.begin.slice(11)} – ${r.end.slice(11)}`;

function saveFile(href: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = "";
  a.click();
}

/** Recordings grouped by hour, most recent first. */
function byHour(list: Recording[]) {
  const groups = new Map<string, Recording[]>();
  for (const r of list) groups.set(r.begin.slice(11, 13), [...(groups.get(r.begin.slice(11, 13)) ?? []), r]);
  return [...groups].reverse();
}

function JobState({ job }: { job?: Job }) {
  if (!job) return null;
  if (job.status === "downloading") {
    const percent = job.total ? Math.min(100, (job.received / job.total) * 100) : 0;
    return (
      <span className="flex w-28 flex-col gap-0.5" aria-label={`Baixando ${mb(job.received)} de ${mb(job.total)} MB`}>
        <span className="h-1 overflow-hidden rounded-full bg-gray-700">
          <span className="
            block h-full bg-mist-400 transition-[width] duration-500
          " style={{ width: `${percent}%` }} />
        </span>
        <span className="text-[10px] text-mist-400">
          {mb(job.received)} de {mb(job.total)} MB
        </span>
      </span>
    );
  }
  if (job.status === "queued") return <span className="text-xs text-mist-500">Na fila</span>;
  if (job.status === "converting") return <span className="
    animate-pulse text-xs text-mist-400
  ">Convertendo…</span>;
  if (job.status === "ready") return <CheckIcon className="
    size-4 text-green-400
  " aria-label="Pronta" />;
  return (
    <span className="max-w-40 truncate text-xs text-red-400" title={job.error}>
      {job.error}
    </span>
  );
}

/**
 * The SD card's recordings for a day, grouped by hour. Watching or saving one
 * asks the server to pull it from the camera (~1 MB/s, one at a time) and
 * convert it; the row shows the progress and the action happens once it is
 * ready. While one plays, the next is fetched, and it follows on its own.
 */
export function RecordingsList({ camera }: { camera: Camera }) {
  const [date, setDate] = useState(() => new Date().toLocaleDateString("sv-SE"));
  const [list, setList] = useState<Recording[]>();
  const [loading, setLoading] = useState(false);
  const [jobs, setJobs] = useState<Record<string, Job>>({});
  const [playing, setPlaying] = useState<Recording>();
  const intents = useRef(new Map<string, Intent>());
  const { showToast } = useToast();

  const load = async () => {
    setLoading(true);
    setPlaying(undefined);
    const { data, error } = await recordings(camera).get({ query: { date } });
    setLoading(false);
    if (error) return showToast(errorMessage(error, "Falha ao listar as gravações"), "error");
    setList(data);
  };

  const onReady = useCallback(
    (r: Recording) => {
      const intent = intents.current.get(r.file);
      intents.current.delete(r.file);
      if (intent === "play") setPlaying(r);
      if (intent === "save") saveFile(fileUrl(camera, r, true));
    },
    [camera],
  );

  const request = async (r: Recording, intent: Intent) => {
    const current = jobs[r.file];
    if (current?.status === "ready") {
      if (intent !== "prefetch") {
        intents.current.set(r.file, intent);
        onReady(r);
      }
      return;
    }
    // a prefetch never downgrades what the user asked for
    if (intent !== "prefetch" || !intents.current.has(r.file)) intents.current.set(r.file, intent);
    if (current && current.status !== "error") return;
    const { data, error } = await recordings(camera).prepare.post({ file: r.file, size: r.size });
    if (error) return showToast(errorMessage(error, "Falha ao pedir a gravação"), "error");
    setJobs((j) => ({ ...j, [r.file]: data }));
    // already converted on the server (another tab, or this list opened again)
    if (data.status === "ready") onReady(r);
  };

  // polls the recordings still on their way
  const pending = list?.filter((r) => ["queued", "downloading", "converting"].includes(jobs[r.file]?.status ?? "")) ?? [];
  const pendingKey = pending.map((r) => r.file).join("|");
  useEffect(() => {
    if (!pendingKey) return;
    const timer = setInterval(async () => {
      for (const r of pending) {
        const { data, error } = await recordings(camera).job.get({ query: { file: r.file } });
        if (error) {
          // the server forgot it (restart, or dropped from its cache): a click starts over
          setJobs((j) => ({ ...j, [r.file]: { status: "error", received: 0, total: 0, error: errorMessage(error, "Gravação não preparada") } }));
          continue;
        }
        setJobs((j) => ({ ...j, [r.file]: data }));
        if (data.status === "ready") onReady(r);
        if (data.status === "error" && intents.current.get(r.file) !== "prefetch") showToast(data.error ?? "Falha ao baixar a gravação", "error");
      }
    }, POLL_MS);
    return () => clearInterval(timer);
    // pending is derived from pendingKey
  }, [pendingKey, camera, onReady, showToast]);

  const next = playing && list?.[list.findIndex((r) => r.file === playing.file) + 1];
  // fetch the next one while this one plays
  useEffect(() => {
    if (next) request(next, "prefetch");
    // only when the playing recording changes
  }, [next?.file]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-end gap-2">
        <Input id="camera-recordings-date" label="Dia" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <Button onClick={load} isLoading={loading}>
          Listar
        </Button>
      </div>
      {playing && (
        <div className="flex animate-fade-up flex-col gap-1">
          <video
            key={playing.file}
            src={fileUrl(camera, playing)}
            aria-label={`Gravação ${playing.begin.slice(11)}`}
            controls
            autoPlay
            playsInline
            onEnded={() => next && request(next, "play")}
            className="aspect-video w-full rounded-lg bg-gray-900"
          />
          <p className="text-xs text-mist-400">
            {time(playing)}
            {next && ` · a seguir ${next.begin.slice(11)}`}
          </p>
        </div>
      )}
      {list && list.length === 0 && <p className="
        animate-fade-in text-sm text-mist-400
      ">Nenhuma gravação neste dia.</p>}
      {list && list.length > 0 && (
        <div className="flex animate-fade-up flex-col gap-2">
          <p className="text-xs text-mist-400">
            {list.length} arquivos, {(list.reduce((sum, r) => sum + r.size, 0) / 1024 / 1024).toFixed(1)} GB. A câmera envia cerca de 1 MB/s: um
            arquivo de 5 minutos leva uns 40 segundos para chegar.
          </p>
          <div className="
            flex max-h-[50vh] flex-col gap-1 overflow-auto text-sm
          ">
            {byHour(list).map(([hour, group], index) => (
              <details key={hour} open={index === 0} className="
                group rounded-lg bg-gray-900/40
              ">
                <summary className="
                  flex cursor-pointer items-center justify-between px-2 py-1.5
                  text-mist-300 select-none
                  hover:bg-gray-700/40
                ">
                  <span className="font-semibold">{hour}h</span>
                  <span className="text-xs text-mist-500">
                    {group.length} gravações · {mb(group.reduce((sum, r) => sum + r.size, 0) * 1024)} MB
                  </span>
                </summary>
                <ul className="px-1 pb-1">
                  {group.map((r) => (
                    <li
                      key={r.file}
                      className={`
                        flex items-center gap-2 rounded-sm p-1
                        ${playing?.file === r.file ? `
                          bg-gray-700/60 text-mist-100
                        ` : ""}
                      `}
                    >
                      <button
                        type="button"
                        onClick={() => request(r, "play")}
                        className="
                          flex flex-1 cursor-pointer items-center gap-2
                          text-left
                          hover:text-mist-200
                        "
                      >
                        <PlayIcon className="size-4 shrink-0" />
                        {time(r)}
                      </button>
                      <JobState job={jobs[r.file]} />
                      <span className="w-12 text-right text-xs text-mist-400">{mb(r.size * 1024)} MB</span>
                      <button
                        type="button"
                        onClick={() => request(r, "save")}
                        aria-label={`Baixar ${r.begin.slice(11)}`}
                        className="
                          cursor-pointer rounded-sm p-1 text-mist-400
                          hover:bg-gray-700 hover:text-mist-200
                        "
                      >
                        <ArrowDownTrayIcon className="size-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
