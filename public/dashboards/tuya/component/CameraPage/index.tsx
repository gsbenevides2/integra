import React, { useEffect, useState } from "react";

import { IconButton } from "@public/components/IconButton";
import { SegmentedControl } from "@public/components/SegmentedControl";

import { ArrowLeftIcon } from "@heroicons/react/24/outline";

import { ControlsTab } from "./ControlsTab";
import { getCamerasEdenClient } from "./device/client";
import { DeviceTab } from "./device/DeviceTab";
import { EventsTab } from "./EventsTab";
import { HistoryTab } from "./HistoryTab";
import { LiveTab } from "./LiveTab";

const TABS = [
  ["live", "Ao vivo"],
  ["events", "Eventos"],
  ["history", "Histórico"],
  ["controls", "Controles"],
  ["device", "Aparelho"],
] as const;

type Tab = (typeof TABS)[number][0];

export interface CameraState {
  ptz: { features: string[]; presets: string[] } | null;
}

export function CameraPage({
  name,
  onBack,
}: {
  name: string;
  onBack: () => void;
}) {
  const [tab, setTab] = useState<Tab>("live");
  const [state, setState] = useState<CameraState | null>(null);

  // PTZ aqui é DVRIP puro (sem ONVIF do Frigate): toda câmera ligada a um
  // dispositivo nativo tem PTZ. As posições de fato vêm do PresetPanel, que
  // já busca direto no dispositivo.
  useEffect(() => {
    getCamerasEdenClient()
      .api.cameras.devices["by-frigate"]({ name })
      .get()
      .then(({ data }) => setState({ ptz: data ? { features: [], presets: [] } : null }))
      .catch(() => setState({ ptz: null }));
  }, [name]);

  return (
    <div className="flex animate-fade-in flex-col gap-4 p-3">
      <div className="flex items-center gap-2">
        <IconButton onClick={onBack} aria-label="Voltar">
          <ArrowLeftIcon className="size-5" />
        </IconButton>
        <h1 className="
          text-xl
          first-letter:uppercase
        ">{name}</h1>
      </div>
      <SegmentedControl
        options={TABS}
        value={tab}
        onChange={setTab}
        className="
          rounded-lg bg-gray-800 text-sm
          sm:max-w-xl
        "
        pillClassName="rounded-md bg-gray-950"
        buttonClassName="px-3 py-1.5"
      />
      <div key={tab} className="animate-fade-in">
        {tab === "live" && <LiveTab name={name} ptz={state?.ptz ?? null} />}
        {tab === "events" && <EventsTab name={name} />}
        {tab === "history" && <HistoryTab name={name} />}
        {tab === "controls" && <ControlsTab />}
        {tab === "device" && <DeviceTab name={name} />}
      </div>
    </div>
  );
}
