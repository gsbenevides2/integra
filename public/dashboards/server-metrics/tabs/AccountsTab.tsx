import React, { useState } from "react";

import { Input } from "@public/components/Input";
import { Modal } from "@public/components/Modal";

import { useHost } from "../api";
import { ActionButton } from "../component/actions";
import { Card, Facts, Loading, Table } from "../component/ui";

interface User {
  name: string;
  uid: number;
  fullName: string;
  home: string;
  shell: string;
  lastActivity: string;
  groups: string[];
}

interface Accounts {
  users: User[];
  groups: { name: string; gid: number; members: string[] }[];
  shells: string[];
}

interface Key {
  type: string;
  blob: string;
  comment: string;
}

const shellOptions = (shells: string[]) => shells.map((s): [string, string] => [s, s]);

function AccountDetail({ user, shells, onDone }: { user: User; shells: string[]; onDone: () => void }) {
  const history = useHost<{ logins: string[] }>("/account", { name: user.name });
  const keys = useHost<Key[]>("/keys", { name: user.name });
  const args = { username: user.name };
  return (
    <div className="flex max-h-[70dvh] flex-col gap-3 overflow-y-auto" data-o2-privacy="mask">
      <Facts rows={[["Nome", user.fullName], ["UID", user.uid], ["Grupos", user.groups.join(", ")], ["Diretório", user.home], ["Shell", user.shell]]} />
      <div className="flex flex-wrap gap-1">
        <ActionButton spec={{
          action: "edit-user", title: `Editar ${user.name}`, args, onDone,
          fields: [
            { name: "fullName", label: "Nome completo", value: user.fullName },
            { name: "groups", label: "Grupos separados por vírgula", value: user.groups.filter((g) => g !== user.name).join(",") },
            { name: "shell", label: "Shell", type: "select", value: user.shell, options: shellOptions(shells) },
          ],
        }}>Editar</ActionButton>
        <ActionButton spec={{ action: "set-password", title: `Senha de ${user.name}`, args, onDone, fields: [{ name: "password", label: "Nova senha", type: "password" }] }}>
          Definir senha
        </ActionButton>
        <ActionButton spec={{
          action: "expiry", title: "Validade da conta e da senha", args, onDone,
          fields: [
            { name: "accountExpires", label: "Conta expira em (AAAA-MM-DD ou never)" },
            { name: "passwordMaxDays", label: "Senha vale por quantos dias" },
            { name: "forceChange", label: "Forçar troca no próximo login", type: "boolean" },
          ],
        }}>Validade</ActionButton>
        <ActionButton spec={{ action: "terminate-user", title: `Encerrar sessões de ${user.name}`, args, confirm: "username", onDone }}>Encerrar sessão</ActionButton>
        <ActionButton spec={{
          action: "delete-user", title: `Excluir ${user.name}`, warning: "A conta deixa de existir.", args, confirm: "username", onDone,
          fields: [{ name: "removeHome", label: "Apagar também o diretório pessoal", type: "boolean" }],
        }}>Excluir</ActionButton>
      </div>
      <h3 className="text-sm font-semibold">Chaves SSH autorizadas</h3>
      <ActionButton spec={{ action: "add-key", title: "Adicionar chave", args, fields: [{ name: "key", label: "Chave pública" }], onDone: keys.reload }}>
        Adicionar chave
      </ActionButton>
      {!keys.data ? <Loading error={keys.error} /> : (
        <Table
          rows={keys.data}
          id={(k) => k.blob}
          columns={[
            { title: "Comentário", render: (k) => k.comment },
            { title: "Chave", render: (k) => `${k.type} …${k.blob.slice(-20)}` },
            {
              title: "",
              render: (k) => (
                <ActionButton spec={{ action: "remove-key", title: `Remover ${k.comment || "chave"}`, args: { ...args, blob: k.blob }, onDone: keys.reload }}>Remover</ActionButton>
              ),
            },
          ]}
        />
      )}
      <h3 className="text-sm font-semibold">Histórico de logins</h3>
      {!history.data ? <Loading error={history.error} /> : <pre className="
        overflow-x-auto text-xs
      ">{history.data.logins.join("\n") || "Nenhum"}</pre>}
    </div>
  );
}

export function AccountsTab() {
  const { data, error, reload } = useHost<Accounts>("/accounts");
  const [filter, setFilter] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  if (!data) return <Loading error={error} />;
  const needle = filter.toLowerCase();
  const user = data.users.find((u) => u.name === open);

  return (
    <div className="flex flex-col gap-3">
      <Card
        title="Grupos"
        actions={<ActionButton spec={{ action: "create-group", title: "Criar grupo", fields: [{ name: "group", label: "Nome" }], onDone: reload }}>Criar grupo</ActionButton>}
      >
        <p className="text-sm">
          {data.groups.filter((g) => g.members.length).map((g) => `${g.name}: ${g.members.length}`).join(" · ")}
        </p>
      </Card>
      <Card
        title="Contas"
        actions={<ActionButton spec={{
          action: "create-user", title: "Criar nova conta", onDone: reload,
          fields: [
            { name: "fullName", label: "Nome completo" },
            { name: "username", label: "Nome de usuário" },
            { name: "home", label: "Diretório pessoal (/home/...)" },
            { name: "shell", label: "Shell", type: "select", value: "/bin/bash", options: shellOptions(data.shells) },
            { name: "uid", label: "UID (vazio escolhe sozinho)" },
            { name: "groups", label: "Grupos separados por vírgula" },
            { name: "password", label: "Senha", type: "password" },
          ],
        }}>Criar conta</ActionButton>}
      >
        <Input id="account-filter" aria-label="Pesquisar" placeholder="Pesquisar por nome ou grupo" value={filter} onChange={(e) => setFilter(e.target.value)} />
        <Table
          rows={data.users.filter((u) => `${u.name} ${u.fullName} ${u.groups.join(" ")}`.toLowerCase().includes(needle))}
          id={(u) => u.name}
          onOpen={(u) => setOpen(u.name)}
          columns={[
            { title: "Usuário", render: (u) => u.name, sort: (u) => u.name },
            { title: "Nome completo", render: (u) => u.fullName, sort: (u) => u.fullName },
            { title: "UID", render: (u) => u.uid, sort: (u) => u.uid },
            { title: "Última atividade", render: (u) => u.lastActivity || "—", sort: (u) => u.lastActivity },
            { title: "Grupos", render: (u) => u.groups.join(", ") },
          ]}
        />
      </Card>
      <Modal isOpen={Boolean(user)} onClose={() => setOpen(null)} title={user?.name ?? ""}>
        {user && <AccountDetail key={user.name} user={user} shells={data.shells} onDone={reload} />}
      </Modal>
    </div>
  );
}
