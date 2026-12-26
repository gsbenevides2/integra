import React, { useEffect, useState } from "react";

import { Button } from "@public/components/Button";
import { Drawer } from "@public/components/Drawer";

import { ArrowDownTrayIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

import { SpeedVideo } from "./SpeedVideo";

const PAGE_SIZE = 30;

interface CatalogEvent {
  file: string;
  begin: number;
  end: number;
}

const when = (seconds: number) => new Date(seconds * 1000).toLocaleString("pt-BR");

function Detail({ term, value }: { term: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-xs text-mist-400">{term}</dt>
      <dd className="text-mist-100">{value}</dd>
    </div>
  );
}

/**
 * Motion clips straight from the camera's own catalog (`hasMotion` recordings,
 * their real length): replaces Frigate's events. There is no object detection
 * here, just the firmware's own motion flag — so no label filter, no zones.
 */
export function EventsTab({ name }: { name: string }) {
  const [deviceId, setDeviceId] = useState<string | null>(null);
  const [events, setEvents] = useState<CatalogEvent[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/cameras/devices/by-frigate/${name}`)
      .then((res) => (res.ok ? (res.json() as Promise<{ id: string }>) : null))
      .then((device) => setDeviceId(device?.id ?? null))
      .catch(() => setDeviceId(null));
  }, [name]);

  const load = (before?: number) => {
    if (!deviceId) return Promise.resolve();
    setIsLoading(true);
    const query = new URLSearchParams({ limit: String(PAGE_SIZE) });
    if (before) query.set("before", String(before));
    return fetch(`/api/cameras/devices/${deviceId}/events?${query}`)
      .then((res) => (res.ok ? (res.json() as Promise<CatalogEvent[]>) : []))
      .then((page) => {
        setEvents((current) => (before ? [...current, ...page] : page));
        setHasMore(page.length === PAGE_SIZE);
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    setSelectedFile(null);
    setEvents([]);
    if (deviceId) load();
    else setIsLoading(false);
  }, [deviceId]);

  const index = events.findIndex((event) => event.file === selectedFile);
  const selected = events[index] ?? null;
  // The list is newest first, so "newer" is the previous index.
  const go = (step: number) => {
    const next = events[index + step];
    if (next) setSelectedFile(next.file);
  };

  const media = (event: CatalogEvent, asset: "thumbnail.jpg" | "clip.mp4") =>
    `/api/cameras/devices/${deviceId}/recordings/${asset}?file=${encodeURIComponent(event.file)}`;

  return (
    <div className="flex flex-col gap-3">
      {!isLoading && events.length === 0 && (
        <p className="text-sm text-mist-400">Nenhum evento.</p>
      )}
      <div
        className="
          grid stagger-in grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-2
        "
      >
        {events.map((event) => (
          <button
            key={event.file}
            type="button"
            onClick={() => setSelectedFile(event.file)}
            className={`
              flex cursor-pointer flex-col overflow-hidden rounded-lg
              bg-gray-800 text-left text-xs transition-transform
              hover:-translate-y-0.5
            `}
          >
            <img
              src={media(event, "thumbnail.jpg")}
              alt="Movimento"
              loading="lazy"
              className="aspect-video w-full object-cover"
            />
            <span className="p-2">
              Movimento
              <br />
              <span className="text-mist-400">{when(event.begin)}</span>
            </span>
          </button>
        ))}
      </div>
      {hasMore && (
        <Button
          variant="secondary"
          isLoading={isLoading}
          onClick={() => load(events[events.length - 1]?.begin)}
          className="self-center"
        >
          Carregar mais
        </Button>
      )}
      <Drawer
        isOpen={!!selected}
        onClose={() => setSelectedFile(null)}
        enableSwipeClose
        size="large"
        title={selected ? `Movimento · ${when(selected.begin)}` : ""}
      >
        {selected && (
          <div className="flex flex-col gap-4">
            <div className="
              relative aspect-video overflow-hidden rounded-lg bg-gray-800
            ">
              <SpeedVideo
                key={selected.file}
                src={media(selected, "clip.mp4")}
                controls
                autoPlay
                playsInline
                className="size-full animate-fade-up object-contain"
              />
            </div>
            <dl className="
              grid grid-cols-2 gap-3 rounded-lg bg-gray-800 p-3 text-sm
            ">
              <Detail term="Início" value={when(selected.begin)} />
              <Detail term="Duração" value={`${Math.max(1, selected.end - selected.begin)} s`} />
            </dl>
            <div className="flex items-center justify-between gap-2">
              <Button
                variant="secondary"
                disabled={index <= 0}
                onClick={() => go(-1)}
                aria-label="Evento mais recente"
              >
                <ChevronLeftIcon className="size-4" /> Mais recente
              </Button>
              <a
                href={media(selected, "clip.mp4")}
                download={`camera-${selected.file.split("/").at(-1)}.mp4`}
                aria-label="Baixar clipe"
                className="
                  rounded-full p-2
                  hover:bg-gray-800
                "
              >
                <ArrowDownTrayIcon className="size-5" />
              </a>
              <Button
                variant="secondary"
                disabled={index >= events.length - 1}
                onClick={() => go(1)}
                aria-label="Evento mais antigo"
              >
                Mais antigo <ChevronRightIcon className="size-4" />
              </Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
