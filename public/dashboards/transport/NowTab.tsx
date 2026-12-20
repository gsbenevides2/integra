import React, { useCallback, useEffect, useState } from "react";

import type { LegStatus, MotivaAlert } from "@server/modules/motiva-trilhos/model";
import type { NearbyStop } from "@server/modules/nearby-bus/model";
import { MONITORED_LINE_CODES, TRAIN_LINES } from "@server/modules/train-status/model";
import { useToast } from "@public/components/Toast";
import { getMotivaTrilhosEdenClient } from "@public/dashboards/motiva-trilhos/client";
import { LegCard } from "@public/dashboards/motiva-trilhos/index";
import { getNearbyBusEdenClient } from "@public/dashboards/nearby-bus/client";
import { etaLabel, lineColor, placeName } from "@public/dashboards/nearby-bus/format";
import { PLACES } from "@public/dashboards/nearby-bus/index";
import { getTrainStatusEdenClient } from "@public/dashboards/train-status/client";
import type { TrainLineRow } from "@public/dashboards/train-status/index";

import { ArrowsRightLeftIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline";

const POLL_INTERVAL_MS = 15_000;

type Trip = LegStatus["trip"];

/** Bus leg of each trip: from home (Pena) to the train, or from Terminal Ribeirão Pires back home. */
const BUS_STOP: Record<Trip, (typeof PLACES)[keyof typeof PLACES]> = {
  "to-work": PLACES.pena,
  "to-home": PLACES.terminal,
};

export const defaultTrip = (now = new Date()): Trip => (now.getHours() < 12 ? "to-work" : "to-home");

interface NowData {
  legs?: LegStatus[];
  stops?: NearbyStop[];
  troubled?: TrainLineRow[];
  alert?: MotivaAlert | null;
}

/** The commute at a glance: next bus, next trains, and anything wrong on the way. */
export function NowTab() {
  const [trip, setTrip] = useState<Trip>(defaultTrip);
  const [now, setNow] = useState<NowData>({});
  const { showToast } = useToast();

  const fetchAll = useCallback(async () => {
    const stop = BUS_STOP[trip];
    const [legs, stops, lines, alert] = await Promise.all([
      getMotivaTrilhosEdenClient().api["motiva-trilhos"].get(),
      getNearbyBusEdenClient().api["nearby-bus"].get({ query: { lat: stop.lat, lng: stop.lng } }),
      getTrainStatusEdenClient().api["train-status"].lines.get(),
      getMotivaTrilhosEdenClient().api["motiva-trilhos"].alert.get(),
    ]);
    if (legs.error || stops.error || lines.error || alert.error) showToast("Falha ao atualizar o trajeto", "error");
    setNow((prev) => ({
      legs: legs.data?.legs ?? prev.legs,
      stops: stops.data?.stops ?? prev.stops,
      troubled: lines.data
        ? (lines.data as unknown as TrainLineRow[]).filter(
            (l) => MONITORED_LINE_CODES.includes(l.lineCode) && (l.status === "WARNING" || l.status === "CRITICAL"),
          )
        : prev.troubled,
      alert: alert.data ? alert.data.alert : prev.alert,
    }));
  }, [trip, showToast]);

  useEffect(() => {
    setNow((prev) => ({ ...prev, stops: undefined }));
    fetchAll();
    const interval = setInterval(fetchAll, POLL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [fetchAll]);

  const busSection = (
    <>
      <p className="text-xs text-mist-400">Ônibus · {BUS_STOP[trip].label}</p>
      {!now.stops ? (
        <p className="text-mist-400">Buscando ônibus…</p>
      ) : now.stops.length === 0 ? (
        <p className="text-mist-400">Nenhum ônibus neste ponto</p>
      ) : (
        now.stops.map((s) => {
          const first = s.arrivals[0];
          return (
            <div key={`${s.line}-${s.direction}`} className="
              flex items-center gap-3 rounded-md bg-gray-800 p-3 text-sm
            ">
              <span
                className="
                  rounded-md px-2 py-0.5 text-base font-bold text-gray-950
                "
                style={{ backgroundColor: lineColor(s.line) }}
              >
                {s.line}
              </span>
              <p className="min-w-0 flex-1 truncate text-base">{placeName(s.destination)}</p>
              {first ? (
                <span className="text-right">
                  <span className="text-2xl font-semibold">{etaLabel(first.etaMin)}</span>
                  <span className="block text-xs text-mist-400">
                    {first.source === "live" ? "ao vivo" : `saída ${first.time}`}
                  </span>
                </span>
              ) : (
                <span className="text-mist-400">Sem mais horários hoje</span>
              )}
            </div>
          );
        })
      )}
    </>
  );
  const trainSection = (
    <>
      <p className="text-xs text-mist-400">Trens</p>
      {!now.legs ? (
        <p className="text-mist-400">Buscando próximos trens…</p>
      ) : (
        now.legs.filter((l) => l.trip === trip).map((leg) => <LegCard key={leg.id} leg={leg} />)
      )}
    </>
  );

  return (
    <div className="flex stagger-in flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-lg">{trip === "to-work" ? "Indo para o trabalho" : "Voltando para casa"}</p>
        <button
          type="button"
          onClick={() => setTrip(trip === "to-work" ? "to-home" : "to-work")}
          className="
            flex items-center gap-1 rounded-full border border-mist-700 px-3
            py-1 text-sm text-mist-300
          "
        >
          <ArrowsRightLeftIcon className="size-4" />
          Inverter
        </button>
      </div>

      {now.alert && (
        <div role="alert" className="
          flex gap-2 rounded-md bg-red-950 p-3 text-sm text-red-200
        ">
          <ExclamationTriangleIcon className="size-5 shrink-0" />
          <p>
            <span className="font-semibold">Aviso da Motiva: </span>
            {[now.alert.title, now.alert.message].filter(Boolean).join(" — ")}
          </p>
        </div>
      )}
      {now.troubled?.map((l) => (
        <div key={l.lineCode} role="alert" className="
          flex gap-2 rounded-md bg-amber-950 p-3 text-sm text-amber-200
        ">
          <ExclamationTriangleIcon className="size-5 shrink-0" />
          <p>
            <span className="font-semibold">
              Linha {l.lineCode}-{TRAIN_LINES.find((t) => t.code === l.lineCode)?.color}: {l.situation}
            </span>
            {l.description && ` — ${l.description}`}
          </p>
        </div>
      ))}
      {now.troubled?.length === 0 && !now.alert && (
        <p className="text-sm text-green-400">Linhas {MONITORED_LINE_CODES.join(", ")} operando normalmente</p>
      )}

      {/* Bus then trains going to work; trains then bus coming home. */}
      {trip === "to-work" ? (
        <>
          {busSection}
          {trainSection}
        </>
      ) : (
        <>
          {trainSection}
          {busSection}
        </>
      )}
    </div>
  );
}
