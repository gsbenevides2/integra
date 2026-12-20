import React, { useMemo, useState } from "react";

import { Select } from "@public/components/Select";

import { TrashIcon } from "@heroicons/react/24/outline";

import { iconFor } from "../Topology/icons";

interface GridDevice {
  id: string;
  name: string;
  brand: string;
  type: "router" | "client";
  isController: boolean;
  icon?: string | null;
  interfaces: { mac: string; ip: string }[];
}

type Filter = "all" | "online" | "offline" | "router" | "client";

const FILTERS: { label: string; value: Filter }[] = [
  { label: "Todos", value: "all" },
  { label: "Conectados", value: "online" },
  { label: "Desconectados", value: "offline" },
  { label: "Roteadores", value: "router" },
  { label: "Clientes", value: "client" },
];

const rank = (d: GridDevice) => (d.type === "router" ? (d.isController ? 0 : 1) : 2);
const kindLabel = (d: GridDevice) =>
  d.type === "client" ? "Cliente" : d.isController ? "Roteador (controlador)" : "Roteador (agente)";

/** Registered devices as cards, with how many are up and a filter. */
export function DeviceGrid<D extends GridDevice>({
  devices,
  isOnline,
  onOpen,
  onRemove,
}: {
  devices: D[];
  isOnline: (device: D) => boolean;
  onOpen: (device: D) => void;
  onRemove: (device: D) => unknown;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const online = devices.filter(isOnline).length;
  const shown = useMemo(
    () =>
      devices
        .filter(
          (d) =>
            filter === "all" ||
            (filter === "online" ? isOnline(d) : filter === "offline" ? !isOnline(d) : d.type === filter),
        )
        .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name)),
    [devices, filter, isOnline],
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-end justify-between gap-2 text-xs">
        <p className="flex gap-3">
          <span className="text-green-400">{online} {online === 1 ? "conectado" : "conectados"}</span>
          <span className="text-red-400">{devices.length - online} {devices.length - online === 1 ? "desconectado" : "desconectados"}</span>
        </p>
        <div className="w-44">
          <Select
            aria-label="Filtrar dispositivos"
            value={filter}
            onChange={(e) => setFilter(e.target.value as Filter)}
            options={FILTERS}
          />
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="rounded-md bg-gray-800 p-3 text-sm text-mist-400">
          {devices.length === 0 ? "Nenhum dispositivo cadastrado." : "Nenhum dispositivo neste filtro."}
        </p>
      ) : (
        <div
          className="
            grid grid-cols-1 gap-2
            sm:grid-cols-2
            xl:grid-cols-3
          "
        >
          {shown.map((device) => {
            const up = isOnline(device);
            const Icon = iconFor({ kind: device.type === "router" ? "router" : "client", label: device.name, icon: device.icon ?? undefined });
            const first = device.interfaces[0];
            return (
              <div
                key={device.id}
                className={`
                  flex items-stretch overflow-hidden rounded-md border
                  bg-gray-800
                  ${up ? `border-green-900` : `border-red-950`}
                `}
              >
                <button
                  type="button"
                  aria-label={`Abrir ${device.name}`}
                  onClick={() => onOpen(device)}
                  className="
                    flex min-w-0 flex-1 cursor-pointer items-center gap-3 p-3
                    text-left transition-colors
                    hover:bg-gray-700/40
                  "
                >
                  <span
                    className={`
                      flex size-10 shrink-0 items-center justify-center
                      rounded-full border-2
                      ${up ? `border-green-700 text-green-500` : `
                        border-red-800 text-red-500
                      `}
                    `}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="
                      truncate text-sm
                      first-letter:uppercase
                    ">{device.name}</span>
                    <span className="truncate text-xs text-mist-400">
                      {kindLabel(device)} · <span className="
                        first-letter:uppercase
                      ">{device.brand}</span>
                    </span>
                    {first && (
                      <span className="
                        truncate font-mono text-[10px] text-mist-500
                      ">
                        {first.ip} · {first.mac}
                        {device.interfaces.length > 1 && ` (+${device.interfaces.length - 1})`}
                      </span>
                    )}
                    <span className={`
                      text-xs
                      ${up ? "text-green-400" : `text-red-400`}
                    `}>
                      {up ? "Conectado" : "Desconectado"}
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  aria-label={`Remover ${device.name}`}
                  onClick={() => onRemove(device)}
                  className="
                    m-2 flex size-9 shrink-0 cursor-pointer items-center
                    justify-center self-center rounded-full text-red-400
                    transition-colors
                    hover:bg-red-900/40
                  "
                >
                  <TrashIcon className="pointer-events-none size-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
