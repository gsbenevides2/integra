import React from "react";

import { useHost } from "../api";
import { ActionButton } from "../component/actions";
import { Card, Facts, Loading } from "../component/ui";
import { bytes, uptime } from "../format";
import type { Navigate, Overview } from "../types";

export function OverviewTab({ navigate }: { navigate: Navigate }) {
  const { data, error, reload } = useHost<Overview>("/overview", {}, 10_000);
  // needs root on the server, so it fails on its own without hiding the rest
  const failed = useHost<string[]>("/failed-logins");
  if (!data) return <Loading error={error} />;
  const used = data.memory.total - data.memory.available;

  return (
    <div className="
      grid grid-cols-1 gap-3
      lg:grid-cols-2
    ">
      <p className="
        text-lg
        lg:col-span-2
      ">{data.hostname} <span className="text-sm text-mist-400">executando {data.os}</span></p>
      <Card title="Saúde">
        <button type="button" className="
          cursor-pointer text-left text-sm underline
        " onClick={() => navigate("services")}>
          {data.failedUnits.length ? `${data.failedUnits.length} serviço(s) falharam: ${data.failedUnits.join(", ")}` : "Nenhum serviço falhou"}
        </button>
        <button type="button" className="
          cursor-pointer text-left text-sm underline
        " onClick={() => navigate("updates")}>
          {data.updates ? `${data.updates} atualização(ões) disponíveis` : "Sistema atualizado"}
        </button>
        <h3 className="text-sm text-mist-400">Tentativas de login que falharam</h3>
        {failed.data ? (
          <pre className="max-h-32 overflow-auto text-xs" data-o2-privacy="mask">{failed.data.join("\n") || "Nenhuma"}</pre>
        ) : <Loading error={failed.error} />}
        <h3 className="text-sm text-mist-400">Últimos logins</h3>
        <pre className="max-h-32 overflow-auto text-xs" data-o2-privacy="mask">{data.lastLogins.join("\n")}</pre>
      </Card>
      <Card title="Uso">
        <Facts rows={[
          ["CPU", `${data.cpu.percent}% de ${data.cpu.cores} núcleos`],
          ["Memória", `${bytes(used)} / ${bytes(data.memory.total)}`],
          ["Ligado há", uptime(data.uptimeSeconds)],
        ]} />
      </Card>
      <Card title="Informação do sistema">
        <Facts rows={[["Modelo", data.model], ["Etiqueta de ativo", data.assetTag || "—"], ["ID da máquina", data.machineId]]} />
      </Card>
      <Card
        title="Configuração"
        actions={<>
          <ActionButton spec={{ action: "set-hostname", title: "Nome do host", fields: [{ name: "hostname", label: "Nome", value: data.hostname }], onDone: reload }}>
            Editar nome
          </ActionButton>
          <ActionButton spec={{
            action: "set-time",
            title: "Hora do sistema",
            fields: [
              { name: "timezone", label: "Fuso horário", value: data.time.timezone },
              { name: "ntp", label: "Sincronizar pela rede (NTP)", type: "boolean", value: data.time.ntp },
              { name: "time", label: "Ajuste manual (AAAA-MM-DD HH:MM, sem NTP)" },
            ],
            onDone: reload,
          }}>
            Ajustar hora
          </ActionButton>
        </>}
      >
        <Facts rows={[
          ["Nome do host", data.hostname],
          ["Hora", `${data.time.iso} (${data.time.timezone}${data.time.ntp ? ", NTP" : ""})`],
          ["Chaves do host SSH", <pre key="keys" className="
            text-xs whitespace-pre-wrap
          ">{data.fingerprints.join("\n")}</pre>],
        ]} />
      </Card>
      <Card
        title="Energia"
        actions={<>
          <ActionButton spec={{ action: "power", title: "Reiniciar o servidor", warning: "O Integra roda nele e fica fora até voltar.", args: { mode: "reboot" }, confirm: "mode" }}>
            Reiniciar
          </ActionButton>
          <ActionButton spec={{ action: "power", title: "Desligar o servidor", warning: "Não há como ligar de novo por esta tela.", args: { mode: "poweroff" }, confirm: "mode" }}>
            Desligar
          </ActionButton>
        </>}
      >
        <p className="text-sm text-mist-400">Pede a confirmação digitada.</p>
      </Card>
    </div>
  );
}
