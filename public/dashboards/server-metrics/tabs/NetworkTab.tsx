import React, { useEffect, useState } from "react";

import { Button } from "@public/components/Button";
import { Modal } from "@public/components/Modal";

import { useHost } from "../api";
import { ActionButton, type ActionSpec } from "../component/actions";
import { LogList } from "../component/LogList";
import { Card, Chart, Facts, Loading, Table, useRates } from "../component/ui";

interface Interface {
  name: string;
  mac: string;
  mtu: number;
  up: boolean;
  carrier: boolean;
  ipv4: string[];
  ipv6: string[];
  master: string;
  kind: string;
  managed: boolean;
  connection: string;
}

const IPV4: [string, string][] = [["", "Manter"], ["auto", "Automático (DHCP)"], ["manual", "Manual"], ["disabled", "Desativado"]];
const IPV6: [string, string][] = [...IPV4, ["ignore", "Ignorar"]];

function InterfaceActions({ link, onDone, onDeleted }: { link: Interface; onDone: () => void; onDeleted: () => void }) {
  const args = { interface: link.name };
  return (
    <div className="flex flex-wrap gap-1">
      <ActionButton spec={{ action: "net-toggle", title: `${link.up ? "Desativar" : "Ativar"} ${link.name}`, args: { ...args, state: link.up ? "down" : "up" }, onDone }}>
        {link.up ? "Desativar" : "Ativar"}
      </ActionButton>
      <ActionButton spec={{
        action: "net-configure", title: `Configurar ${link.name}`, warning: "Volta sozinho em 60 s se não for confirmado.",
        args: { ...args, connection: link.connection }, onDone,
        fields: [
          { name: "autoconnect", label: "Conectar automaticamente", type: "boolean", value: true },
          { name: "ipv4Method", label: "IPv4", type: "select", options: IPV4 },
          { name: "ipv4Address", label: "Endereço IPv4 (192.168.0.10/24)" },
          { name: "ipv4Gateway", label: "Gateway IPv4" },
          { name: "ipv6Method", label: "IPv6", type: "select", options: IPV6 },
          { name: "ipv6Address", label: "Endereço IPv6" },
          { name: "ipv6Gateway", label: "Gateway IPv6" },
          { name: "mtu", label: "MTU" },
          ...(link.kind === "bridge" ? [{ name: "stp", label: "Spanning tree (STP)", type: "boolean" as const, value: true }] : []),
        ],
      }}>Editar</ActionButton>
      <ActionButton spec={{
        action: "net-member", title: `Adicionar membro a ${link.name}`, args: { master: link.name }, onDone,
        fields: [{ name: "interface", label: "Interface" }],
      }}>Adicionar membro</ActionButton>
      <ActionButton spec={{ action: "net-delete", title: `Excluir ${link.connection}`, warning: "Não é desfeito sozinho.", args: { ...args, connection: link.connection }, confirm: "connection", onDone: onDeleted }}>
        Excluir
      </ActionButton>
    </div>
  );
}

const REVERT_MS = 60_000;
const ADD: [string, string][] = [["wireguard", "Adicionar VPN"], ["bond", "Adicionar vínculo"], ["team", "Adicionar equipe"], ["bridge", "Adicionar ponte"], ["vlan", "Adicionar VLAN"]];

export function NetworkTab() {
  const { data, error, at, reload } = useHost<{ interfaces: Interface[]; counters: { name: string; rx: number; tx: number }[] }>("/network", {}, 5000);
  const { points, rates } = useRates(data?.counters.filter((c) => c.name !== "lo"), at, ["tx", "rx"]);
  const [open, setOpen] = useState<string | null>(null);
  const [logs, setLogs] = useState(false);
  // when the unconfirmed change was made; 0 when there is none
  const [pending, setPending] = useState(0);
  // the host reverts on its own after this long, so there is nothing left to keep
  useEffect(() => {
    if (!pending) return;
    const expiry = setTimeout(() => setPending(0), REVERT_MS);
    return () => clearTimeout(expiry);
  }, [pending]);
  if (!data) return <Loading error={error} />;

  const changed = () => {
    setPending(Date.now());
    reload();
  };
  const link = data.interfaces.find((i) => i.name === open);
  const confirm: ActionSpec = { action: "net-confirm", title: "Manter a mudança de rede", onDone: () => setPending(0) };

  const table = (managed: boolean) => (
    <Table
      rows={data.interfaces.filter((i) => i.managed === managed)}
      id={(i) => i.name}
      onOpen={(i) => setOpen(i.name)}
      columns={[
        { title: "Nome", render: (i) => i.name, sort: (i) => i.name },
        { title: "Endereço IP", render: (i) => i.ipv4.join(", ") },
        { title: "Enviando (kB/s)", render: (i) => rates[i.name]?.[0] ?? "—" },
        { title: "Recebendo (kB/s)", render: (i) => (i.carrier ? rates[i.name]?.[1] ?? "—" : "Sem sinal") },
      ]}
    />
  );

  return (
    <div className="flex flex-col gap-3">
      {pending > 0 && (
        <div className="
          flex flex-wrap items-center justify-between gap-2 rounded-lg
          bg-orange-950 p-3 text-sm
        ">
          <span>A mudança volta sozinha em 60 s se não for confirmada.</span>
          <ActionButton spec={confirm}>Manter mudança</ActionButton>
        </div>
      )}
      <Card title="Transmissão e recepção (kB/s)"><Chart data={points} lines={[["tx", "Transmitindo"], ["rx", "Recebendo"]]} /></Card>
      <Card
        title="Interfaces"
        actions={ADD.map(([type, label]) => (
          <ActionButton key={type} spec={{
            action: "net-add", title: label, args: { type }, onDone: changed,
            fields: [{ name: "name", label: "Nome da interface" }, ...(type === "vlan" ? [{ name: "parent", label: "Interface pai" }, { name: "vlanId", label: "ID da VLAN" }] : [])],
          }}>{label}</ActionButton>
        ))}
      >
        {table(true)}
      </Card>
      <Card title="Interfaces não gerenciadas">{table(false)}</Card>
      <Card title="Logs de rede" actions={<Button type="button" variant="secondary" onClick={() => setLogs(!logs)}>{logs ? "Ocultar" : "Mostrar"}</Button>}>
        {logs && <LogList filters={{ unit: "NetworkManager.service" }} follow={false} />}
      </Card>
      <Modal isOpen={Boolean(link)} onClose={() => setOpen(null)} title={link?.name ?? ""}>
        {link && <>
          <Facts rows={[
            ["Tipo", link.kind || "física"], ["MAC", link.mac], ["Estado", link.up ? "Ativa" : "Inativa"], ["Sinal", link.carrier ? "Sim" : "Não"],
            ["IPv4", link.ipv4.join(", ") || "—"], ["IPv6", link.ipv6.join(", ") || "—"], ["MTU", link.mtu],
            ["Membros", data.interfaces.filter((i) => i.master === link.name).map((i) => i.name).join(", ") || "—"],
          ]} />
          {link.managed && <InterfaceActions link={link} onDone={changed} onDeleted={reload} />}
        </>}
      </Modal>
    </div>
  );
}
