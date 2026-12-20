import React, { type ComponentType, type SVGProps, useCallback, useEffect, useState } from "react";

import { Button } from "@public/components/Button";
import { useConfirm } from "@public/components/ConfirmContext";
import { Input } from "@public/components/Input";
import { Select } from "@public/components/Select";
import { Switch } from "@public/components/Switch";
import { useToast } from "@public/components/Toast";

import { PencilIcon, PlusIcon, SparklesIcon, TrashIcon } from "@heroicons/react/24/outline";

import { getTplinkEdenClient } from "../../client";
import { DeviceHistoryChart } from "../DeviceHistoryChart";
import { DEVICE_ICONS, iconFor } from "../Topology/icons";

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

const DAY_MS = 24 * 60 * 60 * 1000;

function NewInterfaceForm({ deviceId, onCreated }: { deviceId: string; onCreated: () => void }) {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [mac, setMac] = useState("");
  const [ip, setIp] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const submit = useCallback(async () => {
    if (!name || !mac || !ip) {
      showToast("Preencha nome, MAC e IP", "error");
      return;
    }
    setIsSaving(true);
    const client = getTplinkEdenClient();
    const { error } = await client.api.tplink
      .devices({ id: deviceId })
      .interface.post({ name, mac, ip });
    setIsSaving(false);
    if (error) {
      showToast("Falha ao criar interface", "error");
      return;
    }
    setName("");
    setMac("");
    setIp("");
    onCreated();
  }, [name, mac, ip, deviceId, onCreated, showToast]);

  return (
    <div className="flex flex-col gap-2 rounded-md bg-gray-800/60 p-3">
      <Input label="Nome" value={name} onChange={(e) => setName(e.target.value)} />
      <Input label="MAC" value={mac} onChange={(e) => setMac(e.target.value)} />
      <Input label="IP" value={ip} onChange={(e) => setIp(e.target.value)} />
      <Button onClick={submit} isLoading={isSaving}>
        <PlusIcon className="size-4" /> Adicionar interface
      </Button>
    </div>
  );
}

function InterfaceRow({
  iface,
  device,
  onChanged,
}: {
  iface: Interface;
  device: Device;
  onChanged: () => void;
}) {
  const { showToast } = useToast();
  const confirm = useConfirm();
  const isControllerRouter = device.type === "router" && device.isController;

  const toggleFlag = useCallback(
    async (field: "reservedIp" | "allowList", value: boolean) => {
      const client = getTplinkEdenClient();
      const { error } = await client.api.tplink
        .devices({ id: device.id })
        .interface({ interfaceId: iface.id })
        .put({ [field]: value });
      if (error) {
        showToast("Falha ao atualizar interface", "error");
        return;
      }
      onChanged();
    },
    [device.id, iface.id, onChanged, showToast],
  );

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState({ name: iface.name, mac: iface.mac, ip: iface.ip });
  const [isSaving, setIsSaving] = useState(false);

  const saveEdit = useCallback(async () => {
    if (!draft.name || !draft.mac || !draft.ip) {
      showToast("Preencha nome, MAC e IP", "error");
      return;
    }
    setIsSaving(true);
    const { error } = await getTplinkEdenClient()
      .api.tplink.devices({ id: device.id })
      .interface({ interfaceId: iface.id })
      .put(draft);
    setIsSaving(false);
    if (error) {
      showToast("Falha ao atualizar interface", "error");
      return;
    }
    setIsEditing(false);
    onChanged();
  }, [draft, device.id, iface.id, onChanged, showToast]);

  const removeInterface = useCallback(async () => {
    const ok = await confirm({ message: `Remover a interface "${iface.name}"?` });
    if (!ok) return;
    const client = getTplinkEdenClient();
    const { error } = await client.api.tplink
      .devices({ id: device.id })
      .interface({ interfaceId: iface.id })
      .delete();
    if (error) {
      showToast("Falha ao remover interface", "error");
      return;
    }
    onChanged();
  }, [device.id, iface.id, iface.name, confirm, onChanged, showToast]);

  return (
    <div className="flex flex-col gap-2 rounded-md bg-gray-800/60 p-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{iface.name}</span>
        {!isControllerRouter && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label={`Editar a interface ${iface.name}`}
              onClick={() => setIsEditing((v) => !v)}
              className="
                cursor-pointer rounded-full p-1 text-mist-300 transition-colors
                hover:bg-gray-700
              "
            >
              <PencilIcon className="size-4" />
            </button>
            <button
              type="button"
              aria-label={`Remover a interface ${iface.name}`}
              onClick={removeInterface}
              className="
                cursor-pointer rounded-full p-1 text-red-400 transition-colors
                hover:bg-red-900/40
              "
            >
              <TrashIcon className="size-4" />
            </button>
          </div>
        )}
      </div>
      {isEditing && (
        <div className="flex flex-col gap-2">
          <Input label="Nome" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
          <Input label="MAC" value={draft.mac} onChange={(e) => setDraft({ ...draft, mac: e.target.value })} />
          <Input label="IP" value={draft.ip} onChange={(e) => setDraft({ ...draft, ip: e.target.value })} />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setIsEditing(false)}>
              Cancelar
            </Button>
            <Button onClick={saveEdit} isLoading={isSaving}>
              Salvar interface
            </Button>
          </div>
        </div>
      )}
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-mist-400">
        <span>
          MAC <span className="font-mono text-mist-200">{iface.mac}</span>
        </span>
        <span>
          IP <span className="font-mono text-mist-200">{iface.ip}</span>
        </span>
      </div>
      {isControllerRouter ? (
        <p className="text-xs text-mist-500">Interface do controlador não pode ser editada.</p>
      ) : (
        <div className="flex flex-wrap gap-4 pt-1">
          <Switch checked={iface.reservedIp} onChange={(v) => toggleFlag("reservedIp", v)} label="IP fixo" />
          <Switch checked={iface.allowList} onChange={(v) => toggleFlag("allowList", v)} label="Permitido" />
        </div>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="
        text-xs font-semibold tracking-wide text-mist-400 uppercase
      ">{title}</h3>
      {children}
    </section>
  );
}

function EditDeviceForm({ device, onChanged }: { device: Device; onChanged: () => void }) {
  const { showToast } = useToast();
  const [name, setName] = useState(device.name);
  const [brand, setBrand] = useState(device.brand);
  const [type, setType] = useState(device.type);
  const [isController, setIsController] = useState(device.isController);
  const [icon, setIcon] = useState(device.icon ?? "");
  const [isSaving, setIsSaving] = useState(false);

  const submit = useCallback(async () => {
    if (!name || !brand) {
      showToast("Preencha nome e marca", "error");
      return;
    }
    setIsSaving(true);
    const { error } = await getTplinkEdenClient()
      .api.tplink.devices({ id: device.id })
      .put({ name, brand, type, icon: icon || null, isController: type === "router" ? isController : false });
    setIsSaving(false);
    if (error) {
      showToast("Falha ao salvar dispositivo", "error");
      return;
    }
    showToast("Dispositivo salvo", "success");
    onChanged();
  }, [name, brand, type, isController, icon, device.id, onChanged, showToast]);

  const pick = (key: string, label: string, Icon: ComponentType<SVGProps<SVGSVGElement>>) => (
    <button
      key={key}
      type="button"
      aria-label={label}
      aria-pressed={icon === key}
      title={label}
      onClick={() => setIcon(key)}
      className={`
        flex size-10 cursor-pointer items-center justify-center rounded-md
        border transition-colors
        ${icon === key ? "border-green-600 bg-green-950 text-green-400" : `
          border-gray-700 text-mist-300
          hover:bg-gray-700
        `}
      `}
    >
      <Icon className="size-5" />
    </button>
  );

  return (
    <div className="flex flex-col gap-3 rounded-md bg-gray-800/60 p-3">
      <div className="flex flex-col gap-1">
        <span className="text-xs text-mist-300">Ícone</span>
        <div className="flex flex-wrap gap-1.5">
          {pick("", "Automático", SparklesIcon)}
          {DEVICE_ICONS.map(({ key, label, Icon }) => pick(key, label, Icon))}
        </div>
      </div>
      <div className="
        grid grid-cols-1 gap-2
        sm:grid-cols-2
      ">
        <Input label="Nome" value={name} onChange={(e) => setName(e.target.value)} />
        <Input label="Marca" value={brand} onChange={(e) => setBrand(e.target.value)} />
        <Select
          id={`device-type-${device.id}`}
          label="Tipo"
          value={type}
          onChange={(value) => setType(value as "router" | "client")}
          options={[
            { label: "Cliente", value: "client" },
            { label: "Roteador", value: "router" },
          ]}
        />
        {type === "router" && (
          <div className="self-end pb-2">
            <Switch label="Este roteador é o controlador" checked={isController} onChange={setIsController} />
          </div>
        )}
      </div>
      <div className="flex justify-end">
        <Button onClick={submit} isLoading={isSaving}>
          Salvar dispositivo
        </Button>
      </div>
    </div>
  );
}

export function DeviceDrawerContent({
  device,
  onChanged,
  onOpenTuya,
  onRemove,
}: {
  device: Device;
  onChanged: () => void;
  /** Set when a Tuya device has one of this device's MACs. */
  onOpenTuya?: () => void;
  /** Removes the whole device (the caller confirms and closes the drawer). */
  onRemove?: () => void;
}) {
  const [history, setHistory] = useState<
    { checkId: string; createdAt: number; online: boolean }[] | null
  >(null);

  useEffect(() => {
    setHistory(null);
    const client = getTplinkEdenClient();
    client.api.tplink
      .devices({ id: device.id })
      .history.get({ query: { from: String(Date.now() - DAY_MS), to: String(Date.now()) } })
      .then(({ data }) =>
        setHistory((data as { checkId: string; createdAt: number; online: boolean }[]) ?? []),
      );
  }, [device.id]);

  const Icon = iconFor({ kind: device.type === "router" ? "router" : "client", label: device.name, icon: device.icon ?? undefined });

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <span className="
          flex size-12 shrink-0 items-center justify-center rounded-full
          border-2 border-gray-600 text-mist-200
        ">
          <Icon className="size-6" />
        </span>
        <div className="
          flex min-w-0 flex-1 flex-wrap items-center gap-1.5 text-xs
        ">
          <span className="rounded-full bg-gray-800 px-2 py-0.5">{device.type === "router" ? "Roteador" : "Cliente"}</span>
          {device.isController && <span className="
            rounded-full bg-mist-900 px-2 py-0.5
          ">Controlador</span>}
          <span className="truncate text-mist-400">{device.brand}</span>
        </div>
        {onOpenTuya && (
          <Button variant="secondary" onClick={onOpenTuya}>
            Abrir na Tuya
          </Button>
        )}
      </div>

      <Section title="Dispositivo">
        <EditDeviceForm key={device.id} device={device} onChanged={onChanged} />
      </Section>

      <Section title="Interfaces">
        <div className="flex flex-col gap-2">
          {device.interfaces.map((iface) => (
            <InterfaceRow key={iface.id} iface={iface} device={device} onChanged={onChanged} />
          ))}
          {device.interfaces.length === 0 && (
            <p className="text-sm text-mist-400">Nenhuma interface cadastrada.</p>
          )}
        </div>
        {(device.type !== "router" || device.interfaces.length === 0) && (
          <NewInterfaceForm deviceId={device.id} onCreated={onChanged} />
        )}
      </Section>

      <Section title="Histórico de conexão (24h)">
        {history === null ? (
          <p className="text-sm text-mist-400">Carregando histórico...</p>
        ) : (
          <DeviceHistoryChart history={history} />
        )}
      </Section>

      {onRemove && (
        <Section title="Zona de perigo">
          <div className="
            flex items-center justify-between gap-3 rounded-md border
            border-red-900/60 p-3
          ">
            <p className="min-w-0 text-xs text-mist-400">Remove o dispositivo e todas as interfaces dele.</p>
            <Button
              variant="secondary"
              className="
                shrink-0 border border-red-900/60 whitespace-nowrap text-red-300
                hover:bg-red-950/60
              "
              onClick={onRemove}
            >
              <TrashIcon className="size-4" /> Remover dispositivo
            </Button>
          </div>
        </Section>
      )}
    </div>
  );
}
