import React, { type FormEvent, useCallback, useEffect, useState } from "react";

import type { SsoUser } from "@server/modules/sso-users/service";
import { Button } from "@public/components/Button";
import { useConfirm } from "@public/components/ConfirmContext";
import {
  type DashboardData,
  useGlobalDrawer,
} from "@public/components/GlobalDrawerContext/context";
import { IconButton } from "@public/components/IconButton";
import { Input } from "@public/components/Input";
import { isAccessDenied, PermissionDenied } from "@public/components/PermissionDenied";
import { Switch } from "@public/components/Switch";
import { useToast } from "@public/components/Toast";

import { Bars3Icon, UsersIcon } from "@heroicons/react/24/outline";

import { getSsoUsersEdenClient } from "./client";

function message(error: unknown, fallback: string): string {
  const value = (error as { value?: { error?: unknown } } | null)?.value;
  return typeof value?.error === "string" ? value.error : fallback;
}

interface Created {
  username: string;
  password: string;
}

function CreateForm({ onCreated }: { onCreated: (created: Created) => void }) {
  const { showToast } = useToast();
  const [allowed, setAllowed] = useState(true);
  const [saving, setSaving] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const username = field("sso-username");
    const failure = "Falha ao cadastrar o usuário";
    setSaving(true);
    try {
      const result = await getSsoUsersEdenClient().api["sso-users"].create.post({
        username,
        name: field("sso-name"),
        email: field("sso-email"),
        allowed,
      });
      if (result.error) return showToast(message(result.error, failure), "error");
      form.reset();
      const { password } = result.data as unknown as { password: string };
      onCreated({ username, password });
    } catch {
      showToast(failure, "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="
      flex flex-col gap-3 rounded-lg bg-gray-800 p-3
    ">
      <h2 className="text-sm text-mist-200">Cadastrar usuário</h2>
      <Input id="sso-username" label="Usuário" required />
      <Input id="sso-name" label="Nome" required />
      <Input id="sso-email" label="E-mail (opcional)" type="email" />
      <Switch checked={allowed} onChange={setAllowed} label="Liberar acesso ao Integra" />
      <Button type="submit" isLoading={saving}>
        Cadastrar
      </Button>
    </form>
  );
}

export function SsoUsersDashboard() {
  const { showToast } = useToast();
  const confirm = useConfirm();
  const globalDrawer = useGlobalDrawer();
  const [users, setUsers] = useState<SsoUser[] | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [created, setCreated] = useState<Created>();

  const load = useCallback(async () => {
    setError(null);
    try {
      const result = await getSsoUsersEdenClient().api["sso-users"].list.get();
      if (result.error) setError(result.error);
      else setUsers(result.data as SsoUser[]);
    } catch (thrown) {
      setError(thrown);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const setAccess = async (user: SsoUser, allowed: boolean) => {
    if (!allowed) {
      const ok = await confirm({
        message: `Remover o acesso de ${user.username}? As sessões abertas serão encerradas.`,
      });
      if (!ok) return;
    }
    const failure = "Falha ao alterar o acesso";
    try {
      const result = await getSsoUsersEdenClient()
        .api["sso-users"]({ id: user.id })
        .access.put({ allowed });
      if (result.error) showToast(message(result.error, failure), "error");
    } catch {
      showToast(failure, "error");
    }
    await load();
  };

  return (
    <div className="flex animate-fade-in flex-col gap-4 p-3">
      <div className="flex items-center gap-2">
        <IconButton onClick={() => globalDrawer.setIsOpen(true)} aria-label="Abrir menu">
          <Bars3Icon className="size-5" />
        </IconButton>
        <h1 className="text-xl">Usuários</h1>
      </div>

      {isAccessDenied(error) ? (
        <PermissionDenied />
      ) : error ? (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <p className="text-mist-200">{message(error, "Não foi possível carregar os usuários")}</p>
          <Button onClick={() => void load()}>Tentar novamente</Button>
        </div>
      ) : users === null ? (
        <p className="text-sm text-mist-400">Carregando usuários...</p>
      ) : (
        <>
          {created && (
            <div role="status" className="
              flex flex-col gap-2 rounded-lg bg-blue-950 p-3 text-sm
            ">
              <span>
                Usuário {created.username} criado. Copie a senha temporária agora: ela não será
                mostrada de novo.
              </span>
              {/* kept out of the RUM session replay */}
              <code data-o2-privacy="hidden" className="text-base break-all">
                {created.password}
              </code>
              <Button variant="secondary" onClick={() => setCreated(undefined)}>
                Já copiei
              </Button>
            </div>
          )}
          <CreateForm
            onCreated={(result) => {
              setCreated(result);
              void load();
            }}
          />
          <ul className="flex flex-col gap-2">
            {users.map((user) => (
              <li
                key={user.id}
                aria-label={user.username}
                className="
                  flex flex-wrap items-center justify-between gap-3 rounded-lg
                  bg-gray-800 p-3
                "
              >
                <div className="
                  flex min-w-0 flex-col gap-1 text-xs text-mist-400
                ">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-mist-100">{user.name || user.username}</span>
                    <span
                      className={`
                        rounded-full px-2 py-0.5
                        ${
                        user.allowed ? "bg-green-950 text-green-300" : `
                          bg-gray-700 text-mist-300
                        `
                      }
                      `}
                    >
                      {user.allowed ? "Liberado" : "Sem acesso"}
                    </span>
                    {user.admin && <span>Administrador</span>}
                    {!user.active && <span>Desativado</span>}
                  </span>
                  <span className="truncate">
                    {user.username}
                    {user.email && ` · ${user.email}`}
                  </span>
                </div>
                {/* a disabled account still in the group can be taken out of it */}
                {!user.admin && (user.active || user.member) && (
                  <Button variant="secondary" onClick={() => void setAccess(user, !user.member)}>
                    {user.member ? "Remover acesso" : "Liberar"}
                  </Button>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export const ssoUsersDashboard: DashboardData = {
  id: "sso-users",
  content: SsoUsersDashboard,
  icon: UsersIcon,
  name: "Usuários",
};
