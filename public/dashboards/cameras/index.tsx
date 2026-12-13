import React, { useCallback, useEffect, useState } from "react";

import type { CameraStatus } from "@server/modules/cameras/service/network";
import { Button } from "@public/components/Button";
import {
  DashboardData,
  useGlobalDrawer,
} from "@public/components/GlobalDrawerContext";
import { IconButton } from "@public/components/IconButton";
import { useToast } from "@public/components/Toast";

import { ArrowPathIcon, Bars3Icon, SignalIcon } from "@heroicons/react/24/outline";

import { getCamerasEdenClient } from "./client";
import { RegisteredCameras } from "./RegisteredCameras";

function CameraCard({ camera }: { camera: CameraStatus }) {
  return (
    <div className="flex flex-col gap-2 rounded-md bg-gray-800 p-3 text-sm">
      <div>
        <p className="text-base">{camera.deviceName ?? camera.hostName}</p>
        <p className="text-xs text-mist-400">
          {camera.hostName} · {camera.version}
        </p>
      </div>
      {camera.interfaces.map((i) => (
        <p key={i.mac} className="flex justify-between gap-2">
          <span>✅ {i.registeredName ?? "Não cadastrada"}</span>
          <span className="text-mist-400">{i.ip} · {i.mac}</span>
        </p>
      ))}
      {camera.silent.map((i) => (
        <p key={i.mac} className="flex justify-between gap-2 text-red-400">
          <span>⚠️ {i.name} não respondeu</span>
          <span>{i.ip} · {i.mac}</span>
        </p>
      ))}
    </div>
  );
}

export function CamerasDashboard() {
  const [cameras, setCameras] = useState<CameraStatus[]>();
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const globalDrawer = useGlobalDrawer();

  const scan = useCallback(async () => {
    setLoading(true);
    const { data, error } = await getCamerasEdenClient().api.cameras.discovery.get();
    if (error) showToast("Falha ao buscar as câmeras", "error");
    else setCameras(data);
    setLoading(false);
  }, [showToast]);

  useEffect(() => {
    scan();
  }, [scan]);

  return (
    <div className="flex flex-col gap-3 p-3">
      <div className="flex items-center gap-2">
        <IconButton onClick={() => globalDrawer.setIsOpen(true)} aria-label="Abrir menu">
          <Bars3Icon className="size-5" />
        </IconButton>
        <h1 className="flex-1 text-xl">Rede das câmeras</h1>
        <Button onClick={scan} isLoading={loading}>
          <ArrowPathIcon className="size-5" /> Buscar
        </Button>
      </div>

      {loading && <p className="text-mist-400">Procurando câmeras na rede…</p>}
      {!loading && cameras?.length === 0 && (
        <p className="text-mist-400">Nenhuma câmera respondeu.</p>
      )}
      <div className="flex stagger-in flex-col gap-3">
        {cameras?.map((camera) => <CameraCard key={camera.hostName} camera={camera} />)}
      </div>
      <RegisteredCameras />
    </div>
  );
}

export const camerasDashboard: DashboardData = {
  id: "cameras",
  content: CamerasDashboard,
  icon: SignalIcon,
  name: "Rede das câmeras",
};
