import React from "react";

import { useHost } from "../api";
import { Card, Facts, Loading, Table } from "../component/ui";

interface Device {
  class: string;
  model: string;
  vendor: string;
  slot: string;
}

interface Hardware {
  name: string;
  version: string;
  vendor: string;
  chassis: string;
  biosVendor: string;
  biosVersion: string;
  biosDate: string;
  cpu: string;
  cores: number;
  pci: Device[];
}

/** SMBIOS chassis codes worth naming; the rest show the number. */
const CHASSIS: Record<string, string> = { "3": "Desktop", "9": "Laptop", "10": "Notebook", "17": "Servidor", "23": "Servidor de rack", "35": "Mini PC" };

export function HardwareTab() {
  const { data, error } = useHost<Hardware>("/hardware");
  if (!data) return <Loading error={error} />;
  return (
    <div className="flex flex-col gap-3">
      <Card title="Informação de hardware">
        <Facts rows={[
          ["Tipo", CHASSIS[data.chassis] ?? data.chassis],
          ["Fabricante", data.vendor],
          ["Nome", data.name],
          ["Versão", data.version],
          ["BIOS", `${data.biosVendor} ${data.biosVersion} (${data.biosDate})`],
          ["CPU", `${data.cores}x ${data.cpu}`],
        ]} />
      </Card>
      <Card title="Dispositivos PCI">
        <Table
          rows={data.pci}
          id={(d) => d.slot}
          columns={[
            { title: "Classe", render: (d) => d.class, sort: (d) => d.class },
            { title: "Modelo", render: (d) => d.model, sort: (d) => d.model },
            { title: "Fabricante", render: (d) => d.vendor, sort: (d) => d.vendor },
            { title: "Slot", render: (d) => d.slot, sort: (d) => d.slot },
          ]}
        />
      </Card>
    </div>
  );
}
