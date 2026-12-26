import React, { useEffect, useMemo, useState } from "react";

import { PlayCircleIcon } from "@heroicons/react/24/outline";

import { SpeedVideo } from "./SpeedVideo";
import { type MotionBucket, Timeline } from "./Timeline";

interface DaySummary {
  day: string;
  /** Hours (local, "00".."23") that have at least one mirrored recording. */
  hours: string[];
}

interface CatalogEvent {
  file: string;
  begin: number;
  end: number;
}

/** The recording currently loaded in the player. */
interface Clip {
  file: string;
  begin: number;
  end: number;
}

const unix = (date: Date) => Math.floor(date.getTime() / 1000);

/** A local day as unix seconds; today ends now. */
function dayRange(day: string) {
  const start = new Date(`${day}T00:00:00`);
  const next = new Date(start);
  next.setDate(start.getDate() + 1);
  return { start: unix(start), end: Math.min(unix(next), unix(new Date())) };
}

/** Start of the local hour holding `time`. */
function hourOf(time: number) {
  const date = new Date(time * 1000);
  date.setMinutes(0, 0, 0);
  return unix(date);
}

function dayLabel(day: string) {
  const today = new Date();
  const yesterday = new Date(today.getTime() - 86_400_000);
  if (day === today.toLocaleDateString("sv")) return "Hoje";
  if (day === yesterday.toLocaleDateString("sv")) return "Ontem";
  return new Date(`${day}T00:00:00`).toLocaleDateString("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
  });
}

/** A JSON value, or `fallback` when the request, the device link or the body fails. */
const getJson = <T,>(url: string, fallback: T) =>
  fetch(url)
    .then((res) => (res.ok ? (res.json() as Promise<T>) : fallback))
    .catch(() => fallback);

/**
 * Day-by-day playback straight from the camera's own recordings catalog:
 * replaces Frigate's history + review. There is no AI "review" severity here,
 * only the firmware's own motion flag, so the timeline shows motion bars and
 * no alert/detection bands.
 */
export function HistoryTab({ name }: { name: string }) {
  const [deviceId, setDeviceId] = useState<string | null>(null);
  useEffect(() => {
    fetch(`/api/cameras/devices/by-frigate/${name}`)
      .then((res) => (res.ok ? (res.json() as Promise<{ id: string }>) : null))
      .then((device) => setDeviceId(device?.id ?? null))
      .catch(() => setDeviceId(null));
  }, [name]);
  const base = deviceId ? `/api/cameras/devices/${deviceId}` : null;

  const [days, setDays] = useState<DaySummary[] | null>(null);
  const [day, setDay] = useState("");
  const [motion, setMotion] = useState<MotionBucket[]>([]);
  const [clip, setClip] = useState<Clip | null>(null);
  /** The instant on the playhead. */
  const [time, setTime] = useState<number | null>(null);
  const [events, setEvents] = useState<CatalogEvent[]>([]);

  useEffect(() => {
    // Switching cameras keeps this component: drop the previous camera's days
    // and any late answer for it.
    let live = true;
    setDays(null);
    setDay("");
    setClip(null);
    setTime(null);
    if (!base) return;
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    getJson<DaySummary[]>(`${base}/recordings/summary?timezone=${timezone}`, []).then((summary) => {
      if (!live) return;
      setDays(summary);
      setDay(summary[0]?.day ?? "");
    });
    return () => {
      live = false;
    };
  }, [base]);

  // Frozen when the day is picked: today's end would otherwise move every render.
  const range = useMemo(() => (day ? dayRange(day) : null), [day]);
  useEffect(() => {
    setMotion([]);
    if (!base || !range) return;
    let live = true;
    getJson<MotionBucket[]>(`${base}/motion?after=${range.start}&before=${range.end}`, []).then(
      (list) => live && setMotion(list),
    );
    return () => {
      live = false;
    };
  }, [base, range]);

  const clipHour = clip === null ? null : hourOf(clip.begin);
  useEffect(() => {
    setEvents([]);
    if (!base || clipHour === null) return;
    let live = true;
    getJson<CatalogEvent[]>(`${base}/events?limit=100&after=${clipHour}&before=${clipHour + 3600}`, []).then(
      (list) => live && setEvents([...list].reverse()),
    );
    return () => {
      live = false;
    };
  }, [base, clipHour]);

  if (!deviceId || !days) return <p className="text-sm text-mist-400">Carregando...</p>;
  if (days.length === 0 || !range) {
    return <p className="text-sm text-mist-400">Sem gravações.</p>;
  }

  const recordedHours = (days.find((item) => item.day === day)?.hours ?? [])
    .map((hour) => unix(new Date(`${day}T${hour}:00:00`)))
    .sort((a, b) => a - b);
  const recorded = new Set(recordedHours);

  const seek = (target: number) => {
    setTime(target);
    if (!recorded.has(hourOf(target))) return setClip(null);
    getJson<Clip | null>(`${base}/recordings/at?time=${Math.floor(target)}`, null).then(setClip);
  };

  const pickDay = (next: string) => {
    setDay(next);
    setClip(null);
    setTime(null);
  };

  return (
    <div
      className="
        grid grid-cols-1 gap-4
        lg:h-[calc(100dvh-7.75rem)] lg:grid-cols-[minmax(0,1fr)_8rem]
      "
    >
      <div className="flex min-h-0 min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            role="listbox"
            aria-label="Dia"
            className="flex min-w-0 stagger-in gap-2 overflow-x-auto pb-1"
          >
            {days.map((item) => (
              <button
                key={item.day}
                type="button"
                role="option"
                aria-selected={item.day === day}
                onClick={() => pickDay(item.day)}
                className={`
                  shrink-0 cursor-pointer rounded-full border px-3 py-1 text-sm
                  capitalize
                  ${
                    item.day === day
                      ? "border-blue-500 bg-blue-950 text-white"
                      : `
                        border-gray-700 text-mist-300
                        hover:bg-gray-800
                      `
                  }
                `}
              >
                {dayLabel(item.day)}
              </button>
            ))}
          </div>
          <p className="text-sm text-mist-300 tabular-nums">
            {time === null
              ? dayLabel(day)
              : `${dayLabel(day)}, ${new Date(time * 1000).toLocaleTimeString("pt-BR")}`}
          </p>
        </div>

        <div
          className="
            relative aspect-video w-full overflow-hidden rounded-lg bg-gray-800
            lg:aspect-auto lg:min-h-0 lg:flex-1
          "
        >
          {clip !== null ? (
            <SpeedVideo
              key={clip.file}
              src={`${base}/recordings/clip.mp4?file=${encodeURIComponent(clip.file)}`}
              controls
              autoPlay
              playsInline
              onTimeUpdate={(e) => setTime(clip.begin + e.currentTarget.currentTime)}
              onEnded={() => {
                getJson<Clip | null>(`${base}/recordings/next?after=${clip.begin}`, null).then((next) => {
                  if (!next || next.begin >= range.end) return;
                  setTime(next.begin);
                  setClip(next);
                });
              }}
              className="size-full animate-fade-up object-contain"
            />
          ) : (
            <div
              className="
                flex size-full flex-col items-center justify-center gap-2
                text-mist-500
              "
            >
              <PlayCircleIcon className="size-12" />
              <p className="text-sm">
                {time === null
                  ? "Escolha um momento na linha do tempo"
                  : "Sem gravação neste horário"}
              </p>
            </div>
          )}
        </div>

        {events.length > 0 && (
          <section className="flex shrink-0 flex-col gap-2">
            <h2 className="text-xs text-mist-400">Movimento nesta hora</h2>
            <div className="flex stagger-in gap-2 overflow-x-auto pb-1">
              {events.map((event) => (
                <button
                  key={event.file}
                  type="button"
                  onClick={() => seek(event.begin)}
                  aria-current={event.file === clip?.file ? true : undefined}
                  className="
                    flex shrink-0 cursor-pointer flex-col gap-1 rounded-lg
                    bg-gray-800 p-1.5 text-left text-xs
                    hover:bg-gray-700
                    aria-current:bg-blue-950 aria-current:ring-1
                    aria-current:ring-blue-500
                  "
                >
                  <img
                    src={`${base}/recordings/thumbnail.jpg?file=${encodeURIComponent(event.file)}`}
                    alt="Movimento"
                    loading="lazy"
                    className="aspect-video w-28 rounded-sm object-cover"
                  />
                  <span>{new Date(event.begin * 1000).toLocaleTimeString("pt-BR")}</span>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>

      <div
        className="
          h-72 min-h-0
          lg:h-full
        "
      >
        <Timeline
          key={day}
          start={range.start}
          end={range.end}
          motion={motion}
          reviews={[]}
          recorded={recorded}
          current={time}
          onSeek={seek}
        />
      </div>
    </div>
  );
}
