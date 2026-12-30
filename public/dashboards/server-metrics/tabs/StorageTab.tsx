import React, { useState } from "react";

import { Button } from "@public/components/Button";
import { Modal } from "@public/components/Modal";

import { useHost } from "../api";
import { ActionButton } from "../component/actions";
import { LogList } from "../component/LogList";
import { Card, Chart, Facts, Loading, Table, useRates } from "../component/ui";
import { bytes } from "../format";

export interface Device {
  name: string;
  path: string;
  type: string;
  size: number;
  fstype: string | null;
  mountpoint: string | null;
  fsused: number | null;
  model: string | null;
  serial: string | null;
  vendor: string | null;
  rev: string | null;
  wwn: string | null;
  pttype: string | null;
  children?: Device[];
}

type Row = Device & { depth: number };

export function flatten(devices: Device[], depth = 0): Row[] {
  return devices.flatMap((d) => [{ ...d, depth }, ...flatten(d.children ?? [], depth + 1)]);
}

function DeviceActions({ device, onDone }: { device: Device; onDone: () => void }) {
  const args = { device: device.path };
  return (
    <div className="flex flex-wrap gap-1">
      {device.mountpoint?.startsWith("/") ? (
        <ActionButton spec={{ action: "unmount", title: `Desmontar ${device.mountpoint}`, args: { mountpoint: device.mountpoint }, onDone }}>Desmontar</ActionButton>
      ) : (
        <ActionButton spec={{ action: "mount", title: "Montar (precisa estar no fstab)", fields: [{ name: "mountpoint", label: "Ponto de montagem (/mnt/...)" }], onDone }}>Montar</ActionButton>
      )}
      <ActionButton spec={{
        action: "format", title: `Formatar ${device.path}`, warning: "Apaga todos os dados do dispositivo.", args, confirm: "device",
        fields: [{ name: "fstype", label: "Sistema de arquivos", type: "select", value: "ext4", options: [["ext4", "ext4"], ["xfs", "xfs"], ["btrfs", "btrfs"]] }], onDone,
      }}>Formatar</ActionButton>
      {device.type === "part" && <>
        <ActionButton spec={{
          action: "resize-partition", title: `Redimensionar ${device.path}`, warning: "Faça backup antes.", confirm: "device",
          args: { ...args, fstype: device.fstype ?? "" },
          fields: [{ name: "sizeGb", label: "Novo tamanho em GiB (vazio aumenta até o fim; reduzir só ext4)" }], onDone,
        }}>Redimensionar</ActionButton>
        <ActionButton spec={{ action: "delete-partition", title: `Excluir ${device.path}`, warning: "Apaga a partição e os dados.", args, confirm: "device", onDone }}>Excluir partição</ActionButton>
      </>}
    </div>
  );
}

export function StorageTab() {
  const { data, error, at, reload } = useHost<{ devices: Device[]; disks: { name: string; read: number; written: number }[] }>("/storage", {}, 5000);
  const { points } = useRates(data?.disks, at, ["read", "written"]);
  const [open, setOpen] = useState<Row | null>(null);
  const [logs, setLogs] = useState(false);
  if (!data) return <Loading error={error} />;

  return (
    <div className="flex flex-col gap-3">
      <Card title="Leitura e escrita (kB/s)"><Chart data={points} lines={[["read", "Lendo"], ["written", "Escrevendo"]]} /></Card>
      <Card
        title="Armazenamento"
        actions={<>
          <ActionButton spec={{
            action: "mount-nfs", title: "Nova montagem NFS", onDone: reload,
            fields: [{ name: "server", label: "Servidor" }, { name: "export", label: "Caminho exportado" }, { name: "mountpoint", label: "Montar em (/mnt/...)" }],
          }}>Montar NFS</ActionButton>
          <ActionButton spec={{
            action: "create-raid", title: "Criar dispositivo MDRAID", warning: "Apaga os dispositivos escolhidos.", confirm: "name", onDone: reload,
            fields: [
              { name: "name", label: "Nome (md0)" },
              { name: "level", label: "Nível", type: "select", value: "1", options: [["0", "RAID 0"], ["1", "RAID 1"], ["5", "RAID 5"], ["10", "RAID 10"]] },
              { name: "devices", label: "Dispositivos separados por vírgula" },
            ],
          }}>Criar RAID</ActionButton>
        </>}
      >
        <Table
          rows={flatten(data.devices)}
          id={(d) => `${d.depth}:${d.path}`}
          onOpen={setOpen}
          columns={[
            { title: "ID", render: (d) => <span style={{ paddingLeft: d.depth * 16 }}>{d.name}</span> },
            { title: "Tipo", render: (d) => d.fstype ?? d.pttype ?? d.type },
            { title: "Local", render: (d) => d.mountpoint },
            { title: "Uso", render: (d) => (d.fsused ? `${bytes(d.fsused)} / ${bytes(d.size)}` : bytes(d.size)) },
          ]}
        />
      </Card>
      <Card title="Logs de armazenamento" actions={<Button type="button" variant="secondary" onClick={() => setLogs(!logs)}>{logs ? "Ocultar" : "Mostrar"}</Button>}>
        {logs && <LogList filters={{ unit: "udisks2.service" }} follow={false} />}
      </Card>
      <Modal isOpen={Boolean(open)} onClose={() => setOpen(null)} title={open?.path ?? ""}>
        {open && <>
          <Facts rows={[
            ["Fabricante", open.vendor ?? "—"], ["Modelo", open.model ?? "—"], ["Firmware", open.rev ?? "—"],
            ["Série", open.serial ?? "—"], ["Nome mundial", open.wwn ?? "—"], ["Capacidade", bytes(open.size)], ["Dispositivo", open.path],
          ]} />
          <DeviceActions device={open} onDone={reload} />
        </>}
      </Modal>
    </div>
  );
}
