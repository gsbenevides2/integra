import React, { useState } from "react";

import { IconButton } from "@public/components/IconButton";
import { SegmentedControl } from "@public/components/SegmentedControl";

import { ArrowLeftIcon } from "@heroicons/react/24/outline";

import { DeviceTab } from "./device/DeviceTab";
import type { Camera } from "./device/forms";
import { EventsTab } from "./EventsTab";
import { HistoryTab } from "./HistoryTab";
import { LiveTab } from "./LiveTab";

const TABS = [
  ["live", "Ao vivo"],
  ["events", "Eventos"],
  ["history", "Histórico"],
  ["device", "Aparelho"],
] as const;

type Tab = (typeof TABS)[number][0];

export function CameraPage({
  camera,
  onBack,
}: {
  camera: Camera;
  onBack: () => void;
}) {
  const [tab, setTab] = useState<Tab>("live");

  return (
    <div className="flex animate-fade-in flex-col gap-4 p-3">
      <div className="flex items-center gap-2">
        <IconButton onClick={onBack} aria-label="Voltar">
          <ArrowLeftIcon className="size-5" />
        </IconButton>
        <h1 className="
          text-xl
          first-letter:uppercase
        ">{camera.name}</h1>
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
        {tab === "live" && <LiveTab name={camera.name} deviceId={camera.id} />}
        {tab === "events" && <EventsTab deviceId={camera.id} />}
        {tab === "history" && <HistoryTab deviceId={camera.id} />}
        {tab === "device" && <DeviceTab camera={camera} />}
      </div>
    </div>
  );
}
