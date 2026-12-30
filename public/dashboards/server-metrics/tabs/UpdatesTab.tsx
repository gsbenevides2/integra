import React from "react";

import { useHost } from "../api";
import { ActionButton } from "../component/actions";
import { Card, Loading, Table } from "../component/ui";

interface Updates {
  packages: { name: string; version: string; current: string }[];
  log: string[];
}

export function UpdatesTab() {
  const { data, error, reload } = useHost<Updates>("/updates", {}, 15_000);
  if (!data) return <Loading error={error} />;
  return (
    <div className="flex flex-col gap-3">
      <Card
        title={`Atualizações disponíveis (${data.packages.length})`}
        actions={<ActionButton spec={{ action: "upgrade", title: "Aplicar atualizações", warning: "Pode reiniciar serviços, inclusive o Docker e o Integra.", onDone: reload }}>Atualizar tudo</ActionButton>}
      >
        <Table
          rows={data.packages}
          id={(p) => p.name}
          columns={[
            { title: "Pacote", render: (p) => p.name, sort: (p) => p.name },
            { title: "Instalada", render: (p) => p.current },
            { title: "Nova", render: (p) => p.version },
          ]}
        />
      </Card>
      <Card title="Última aplicação">
        <pre className="max-h-64 overflow-auto text-xs whitespace-pre-wrap">{data.log.join("\n") || "Nada ainda."}</pre>
      </Card>
    </div>
  );
}
