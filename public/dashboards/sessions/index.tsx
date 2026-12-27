import React, { useCallback, useEffect, useState } from "react";

import type { SessionView } from "@server/modules/sessions/service";
import { Button } from "@public/components/Button";
import { useConfirm } from "@public/components/ConfirmContext";
import {
  type DashboardData,
  useGlobalDrawer,
} from "@public/components/GlobalDrawerContext/context";
import { IconButton } from "@public/components/IconButton";
import { useMe } from "@public/components/MeContext";
import { Select } from "@public/components/Select";
import { useToast } from "@public/components/Toast";

import { Bars3Icon, ComputerDesktopIcon } from "@heroicons/react/24/outline";

import { getSessionsEdenClient } from "./client";

const USERS_ROUTE_KEY = "GET /api/sessions/users";
const USER_SESSIONS_ROUTE_KEY = "GET /api/sessions/users/:id";
const END_USER_SESSION_ROUTE_KEY = "DELETE /api/sessions/users/:id/:sessionId";

const STATUS_LABELS: Record<SessionView["status"], string> = {
  active: "Ativa",
  expired: "Expirada",
  logout: "Saiu",
  revoked: "Encerrada",
};

const BROWSERS: [RegExp, string][] = [
  [/Edg\//, "Edge"],
  [/OPR\//, "Opera"],
  [/Firefox\//, "Firefox"],
  [/Chrome\//, "Chrome"],
  [/Safari\//, "Safari"],
];
const SYSTEMS: [RegExp, string][] = [
  [/Android/, "Android"],
  [/iPhone|iPad/, "iOS"],
  [/Windows/, "Windows"],
  [/Mac OS X/, "macOS"],
  [/Linux/, "Linux"],
];

/** A short "Chrome no Windows" out of a user agent. */
export function deviceName(userAgent: string | null): string {
  if (!userAgent) return "Dispositivo desconhecido";
  const find = (list: [RegExp, string][]) =>
    list.find(([pattern]) => pattern.test(userAgent))?.[1];
  const browser = find(BROWSERS);
  const system = find(SYSTEMS);
  if (browser && system) return `${browser} no ${system}`;
  return browser ?? system ?? userAgent.slice(0, 40);
}

const date = (value: string) => new Date(value).toLocaleString("pt-BR");

/** `userId` empty means the caller's own sessions. */
export function SessionsDashboard() {
  const { showToast } = useToast();
  const confirm = useConfirm();
  const { me } = useMe();
  const globalDrawer = useGlobalDrawer();
  const canSeeOthers = [USERS_ROUTE_KEY, USER_SESSIONS_ROUTE_KEY].every((key) =>
    me?.routes.includes(key),
  );

  const [users, setUsers] = useState<{ id: string; username: string }[]>([]);
  const [userId, setUserId] = useState("");
  const [sessions, setSessions] = useState<SessionView[] | null>(null);
  const [failed, setFailed] = useState(false);

  // ending someone else's session is a grant of its own
  const canEnd = !userId || me?.routes.includes(END_USER_SESSION_ROUTE_KEY);

  const load = useCallback(async () => {
    setSessions(null);
    setFailed(false);
    const api = getSessionsEdenClient().api.sessions;
    try {
      const { data, error } = userId
        ? await api.users({ id: userId }).get()
        : await api.mine.get();
      if (error) setFailed(true);
      else setSessions(data as SessionView[]);
    } catch {
      setFailed(true);
    }
  }, [userId]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!canSeeOthers) return;
    void getSessionsEdenClient()
      .api.sessions.users.get()
      .then(({ data }) => setUsers(Array.isArray(data) ? data : []))
      .catch(() => showToast("Falha ao listar os usuários", "error"));
  }, [canSeeOthers, showToast]);

  const end = async (session: SessionView) => {
    const ok = await confirm({
      message: session.current
        ? "Encerrar esta sessão? Você vai sair deste navegador."
        : `Encerrar a sessão em ${deviceName(session.userAgent)}?`,
    });
    if (!ok) return;
    const api = getSessionsEdenClient().api.sessions;
    const { error } = userId
      ? await api.users({ id: userId })({ sessionId: session.id }).delete()
      : await api.mine({ id: session.id }).delete();
    if (error) showToast("Falha ao encerrar a sessão", "error");
    await load();
  };

  return (
    <div className="flex animate-fade-in flex-col gap-4 p-3">
      <div className="flex items-center gap-2">
        <IconButton
          onClick={() => globalDrawer.setIsOpen(true)}
          aria-label="Abrir menu"
        >
          <Bars3Icon className="size-5" />
        </IconButton>
        <h1 className="text-xl">Sessões</h1>
      </div>

      {canSeeOthers && (
        <Select
          id="sessions-user"
          label="Usuário"
          value={userId}
          onChange={setUserId}
          options={[
            { value: "", label: "Minhas sessões" },
            ...users.map((user) => ({ value: user.id, label: user.username })),
          ]}
        />
      )}

      {failed ? (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <p className="text-mist-200">Não foi possível carregar as sessões</p>
          <Button onClick={() => void load()}>Tentar novamente</Button>
        </div>
      ) : sessions === null ? (
        <p className="text-sm text-mist-400">Carregando sessões...</p>
      ) : sessions.length === 0 ? (
        <p className="text-sm text-mist-400">Nenhuma sessão registrada.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {sessions.map((session) => (
            <li
              key={session.id}
              className="
                flex flex-wrap items-center justify-between gap-3 rounded-lg
                bg-gray-800 p-3
              "
            >
              <div className="flex min-w-0 flex-col gap-1 text-xs text-mist-400">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-sm text-mist-100">
                    {deviceName(session.userAgent)}
                  </span>
                  <span
                    className={`
                      rounded-full px-2 py-0.5
                      ${
                        session.status === "active"
                          ? "bg-green-950 text-green-300"
                          : "bg-gray-700 text-mist-300"
                      }
                    `}
                  >
                    {STATUS_LABELS[session.status]}
                  </span>
                  {session.current && <span>Este navegador</span>}
                  {session.persistent && <span>Manter conectado</span>}
                </span>
                <span>IP: {session.ip ?? "desconhecido"}</span>
                <span>Entrou em {date(session.createdAt)}</span>
                <span>Último acesso em {date(session.lastSeenAt)}</span>
                {session.endedAt && <span>Terminou em {date(session.endedAt)}</span>}
              </div>
              {canEnd && session.status === "active" && (
                <Button variant="secondary" onClick={() => void end(session)}>
                  Encerrar
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export const sessionsDashboard: DashboardData = {
  id: "sessions",
  content: SessionsDashboard,
  icon: ComputerDesktopIcon,
  name: "Sessões",
};
