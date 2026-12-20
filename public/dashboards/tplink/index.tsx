import React, { useCallback, useEffect, useState } from "react";

import { Button } from "@public/components/Button";
import { useConfirm } from "@public/components/ConfirmContext";
import { Drawer } from "@public/components/Drawer";
import {
  DashboardData,
  useGlobalDrawer,
} from "@public/components/GlobalDrawerContext";
import { IconButton } from "@public/components/IconButton";
import { Input } from "@public/components/Input";
import { Modal } from "@public/components/Modal";
import { Select } from "@public/components/Select";
import { useToast } from "@public/components/Toast";

import {
  ArrowPathIcon,
  Bars3Icon,
  PlusIcon,
  PowerIcon,
  WifiIcon,
} from "@heroicons/react/24/outline";

import { getTuyaEdenClient } from "../tuya/client";
import { TuyaDeviceDrawer } from "../tuya/component/DeviceDrawer";
import { getTplinkEdenClient } from "./client";
import { DeviceDrawerContent } from "./component/DeviceDrawerContent";
import { DeviceGrid } from "./component/DeviceGrid";
import { RouterStatusChart } from "./component/RouterStatusChart";
import { RouterStatusPanel } from "./component/RouterStatusPanel";
import { Topology } from "./component/Topology";
import { findTuyaDevice } from "./component/Topology/buildTopology";
import { UnregisteredDevices } from "./component/UnregisteredDevices";

interface Interface {
  id: string;
  name: string;
  mac: string;
  ip: string;
  deviceId: string;
  reservedIp: boolean;
  allowList: boolean;
}

interface Device {
  id: string;
  name: string;
  brand: string;
  type: "router" | "client";
  isController: boolean;
  icon?: string | null;
  interfaces: Interface[];
}

interface RouterStatus {
  wanIp: string;
  connectionStatus: string;
  connectionUptime: string;
  routerUptime: string;
  firmwareVersion: string;
  hardwareVersion: string;
  cpuUsage: number | null;
  memoryUsage: number | null;
  totalDownload: string | null;
  totalUpload: string | null;
}

interface RouterStatusHistoryPoint {
  id: string;
  cpuUsage: number | null;
  memoryUsage: number | null;
  connectionStatus: string;
  collectedAt: string;
}

interface OnlineDevice {
  mac: string;
  ip: string;
  vendor: string;
  name: string;
  routerInterface: string;
  parentMac?: string | null;
  link?: string | null;
}

function NewDeviceForm({
  isOpen,
  onCreated,
  onClose,
}: {
  isOpen: boolean;
  onCreated: () => void;
  onClose: () => void;
}) {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [type, setType] = useState<"router" | "client">("client");
  const [isController, setIsController] = useState(false);
  const [routerPassword, setRouterPassword] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const submit = useCallback(async () => {
    if (!name || !brand) {
      showToast("Preencha nome e marca", "error");
      return;
    }
    setIsSaving(true);
    const client = getTplinkEdenClient();
    const { error } = await client.api.tplink.devices.post({
      name,
      brand,
      type,
      isController: type === "router" ? isController : undefined,
      routerPassword:
        type === "router" && routerPassword ? routerPassword : undefined,
    });
    setIsSaving(false);
    if (error) {
      showToast("Falha ao criar dispositivo", "error");
      return;
    }
    showToast("Dispositivo criado", "success");
    setName("");
    setBrand("");
    setRouterPassword("");
    setIsController(false);
    onCreated();
    onClose();
  }, [
    name,
    brand,
    type,
    isController,
    routerPassword,
    onCreated,
    onClose,
    showToast,
  ]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Novo dispositivo">
      <div className="flex flex-col gap-2">
        <Input
          label="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          label="Marca"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        />
        <Select
          label="Tipo"
          value={type}
          onChange={(e) => setType(e.target.value as "router" | "client")}
          options={[
            { label: "Cliente", value: "client" },
            { label: "Roteador", value: "router" },
          ]}
        />
        {type === "router" && (
          <Input
            label="Senha de admin do roteador"
            type="password"
            value={routerPassword}
            onChange={(e) => setRouterPassword(e.target.value)}
          />
        )}
        {type === "router" && (
          <label className="flex items-center gap-2 text-xs text-mist-300">
            <input
              type="checkbox"
              checked={isController}
              onChange={(e) => setIsController(e.target.checked)}
            />
            Este roteador é o controlador
          </label>
        )}
      </div>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button onClick={submit} isLoading={isSaving}>
          Criar
        </Button>
      </div>
    </Modal>
  );
}

function TplinkDashboard() {
  const { showToast } = useToast();
  const confirm = useConfirm();
  const globalDrawer = useGlobalDrawer();
  const [devices, setDevices] = useState<Device[]>([]);
  const [onlineDevices, setOnlineDevices] = useState<OnlineDevice[]>([]);
  const [tuyaDevices, setTuyaDevices] = useState<
    { id: string; name: string; mac: string }[]
  >([]);
  const [routerStatus, setRouterStatus] = useState<RouterStatus | null>(null);
  const [routerStatusHistory, setRouterStatusHistory] = useState<
    RouterStatusHistoryPoint[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [showNewDeviceForm, setShowNewDeviceForm] = useState(false);
  const [openDeviceId, setOpenDeviceId] = useState<string | null>(null);
  const [openTuyaId, setOpenTuyaId] = useState<string | null>(null);

  const fetchAll = useCallback(async (useLoading: boolean) => {
    if (useLoading) setIsLoading(true);
    const client = getTplinkEdenClient();
    const [devicesRes, statusRes, checkRes, statusHistoryRes, tuyaRes] =
      await Promise.all([
        client.api.tplink.devices.get(),
        client.api.tplink.settings["latest-router-status"].get(),
        client.api.tplink.checks.latest.get(),
        client.api.tplink.settings["router-status-history"].get({ query: {} }),
        // names Tuya devices on the topology; users without Tuya access just see hostnames
        getTuyaEdenClient().api.tuya.devices.macs.get(),
      ]);
    if (tuyaRes.data) setTuyaDevices(tuyaRes.data);
    if (devicesRes.data) setDevices(devicesRes.data as unknown as Device[]);
    if (statusRes.data)
      setRouterStatus(statusRes.data as unknown as RouterStatus);
    if (checkRes.data)
      setOnlineDevices(
        (checkRes.data as { devices: OnlineDevice[] }).devices ?? [],
      );
    if (statusHistoryRes.data)
      setRouterStatusHistory(
        (
          statusHistoryRes.data as unknown as {
            snapshots: RouterStatusHistoryPoint[];
          }
        ).snapshots ?? [],
      );
    if (useLoading) setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchAll(true);
    const interval = setInterval(() => fetchAll(false), 15000);
    return () => clearInterval(interval);
  }, [fetchAll]);

  const onlineMacs = new Set(onlineDevices.map((d) => d.mac.toUpperCase()));

  function isDeviceOnline(device: Device) {
    return device.interfaces.some((iface) =>
      onlineMacs.has(iface.mac.toUpperCase()),
    );
  }

  const sync = useCallback(async () => {
    setIsSyncing(true);
    const client = getTplinkEdenClient();
    const { error } = await client.api.tplink.router.sync.post();
    setIsSyncing(false);
    if (error) {
      showToast("Falha ao sincronizar com o roteador", "error");
      return;
    }
    showToast("Sincronização concluída", "success");
    fetchAll(false);
  }, [fetchAll, showToast]);

  const restartNetwork = useCallback(async () => {
    const ok = await confirm({
      title: "Reiniciar rede",
      message:
        "Isso vai reiniciar todos os roteadores (agentes e controller). Continuar?",
    });
    if (!ok) return;
    const client = getTplinkEdenClient();
    const { error } = await client.api.tplink.router["restart-network"].post();
    if (error) {
      showToast("Falha ao reiniciar a rede", "error");
      return;
    }
    showToast("Reinício disparado", "success");
  }, [confirm, showToast]);

  const removeDevice = useCallback(
    async (device: Device) => {
      const ok = await confirm({
        message: `Remover o dispositivo "${device.name}"?`,
      });
      if (!ok) return false;
      const client = getTplinkEdenClient();
      const { error } = await client.api.tplink
        .devices({ id: device.id })
        .delete();
      if (error) {
        showToast("Falha ao remover dispositivo", "error");
        return false;
      }
      fetchAll(false);
      return true;
    },
    [confirm, fetchAll, showToast],
  );

  const openDevice = devices.find((d) => d.id === openDeviceId) ?? null;
  const tuya = openDevice
    ? findTuyaDevice(
        openDevice.interfaces.map((i) => i.mac),
        tuyaDevices,
      )
    : undefined;

  return (
    <div className="flex animate-fade-in flex-col gap-4 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <IconButton
            onClick={() => globalDrawer.setIsOpen(true)}
            aria-label="Abrir menu"
          >
            <Bars3Icon className="size-5" />
          </IconButton>
          <h1 className="text-xl">Rede TP-Link</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={sync} isLoading={isSyncing}>
            <ArrowPathIcon className="size-4" /> Sincronizar
          </Button>
          <Button variant="secondary" onClick={restartNetwork}>
            <PowerIcon className="size-4" /> Reiniciar rede
          </Button>
        </div>
      </div>

      {isLoading ? (
        <p className="animate-pulse text-sm text-mist-400">Carregando...</p>
      ) : (
        <div className="flex stagger-in flex-col gap-4">
          <div
            className="
              grid grid-cols-1 gap-4
              xl:grid-cols-4
            "
          >
            <div className="
              flex
              *:flex-1
              xl:col-span-1
            ">
              <RouterStatusPanel status={routerStatus} />
            </div>
            {routerStatusHistory.length > 0 && (
              <div className="
                flex
                *:flex-1
                xl:col-span-3
              ">
                <RouterStatusChart data={routerStatusHistory} />
              </div>
            )}
          </div>

          <Topology
            devices={devices}
            onlineDevices={onlineDevices}
            wan={routerStatus}
            tuyaDevices={tuyaDevices}
            onSelect={(node) => node.deviceId && setOpenDeviceId(node.deviceId)}
          />

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-mist-300">
                Dispositivos registrados ({devices.length})
              </h2>
              <Button
                variant="secondary"
                onClick={() => setShowNewDeviceForm(true)}
              >
                <PlusIcon className="size-4" /> Novo dispositivo
              </Button>
            </div>

            <NewDeviceForm
              isOpen={showNewDeviceForm}
              onCreated={() => fetchAll(false)}
              onClose={() => setShowNewDeviceForm(false)}
            />

            <DeviceGrid
              devices={devices}
              isOnline={isDeviceOnline}
              onOpen={(device) => setOpenDeviceId(device.id)}
              onRemove={removeDevice}
            />
          </div>

          <UnregisteredDevices
            onlineDevices={onlineDevices}
            devices={devices}
            onChanged={() => fetchAll(false)}
          />
        </div>
      )}

      <Drawer
        isOpen={!!openDevice}
        onClose={() => setOpenDeviceId(null)}
        title={openDevice?.name}
        enableSwipeClose
      >
        {openDevice && (
          <DeviceDrawerContent
            device={openDevice}
            onChanged={() => fetchAll(false)}
            onRemove={async () => {
              if (await removeDevice(openDevice)) setOpenDeviceId(null);
            }}
            onOpenTuya={
              tuya ? () => {
                    setOpenDeviceId(null);
                    setOpenTuyaId(tuya.id);
                  } : undefined
            }
          />
        )}
      </Drawer>
      <TuyaDeviceDrawer deviceId={openTuyaId} onClose={() => setOpenTuyaId(null)} />
    </div>
  );
}

export const tplinkDashboard: DashboardData = {
  id: "tplink",
  content: TplinkDashboard,
  icon: WifiIcon,
  name: "Rede TP-Link",
};
