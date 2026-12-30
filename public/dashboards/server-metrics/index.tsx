import React, { useState } from "react";

import {
  DashboardData,
  useGlobalDrawer,
} from "@public/components/GlobalDrawerContext/context";
import { IconButton } from "@public/components/IconButton";

import { Bars3Icon, ServerIcon } from "@heroicons/react/24/outline";

import { ActionProvider } from "./component/actions";
import { AccountsTab } from "./tabs/AccountsTab";
import { HardwareTab } from "./tabs/HardwareTab";
import { LogsTab } from "./tabs/LogsTab";
import { MetricsTab } from "./tabs/MetricsTab";
import { NetworkTab } from "./tabs/NetworkTab";
import { OverviewTab } from "./tabs/OverviewTab";
import { ServicesTab } from "./tabs/ServicesTab";
import { StorageTab } from "./tabs/StorageTab";
import { TerminalTab } from "./tabs/TerminalTab";
import { UpdatesTab } from "./tabs/UpdatesTab";
import type { Navigate, TabId } from "./types";

const TABS: [TabId, string][] = [
  ["overview", "Visão geral"], ["metrics", "Métricas"], ["hardware", "Hardware"], ["logs", "Logs"],
  ["services", "Serviços"], ["storage", "Armazenamento"], ["network", "Rede"], ["accounts", "Contas"],
  ["updates", "Atualizações"], ["terminal", "Terminal"],
];

export function ServerDashboard() {
  const globalDrawer = useGlobalDrawer();
  const [{ tab, unit }, setView] = useState<{ tab: TabId; unit?: string }>({ tab: "overview" });
  const navigate: Navigate = (next, nextUnit) => setView({ tab: next, unit: nextUnit });

  const content: Record<TabId, () => React.JSX.Element> = {
    overview: () => <OverviewTab navigate={navigate} />,
    metrics: () => <MetricsTab />,
    hardware: () => <HardwareTab />,
    logs: () => <LogsTab navigate={navigate} />,
    services: () => <ServicesTab initialUnit={unit} />,
    storage: () => <StorageTab />,
    network: () => <NetworkTab />,
    accounts: () => <AccountsTab />,
    updates: () => <UpdatesTab />,
    terminal: () => <TerminalTab />,
  };

  return (
    <ActionProvider>
      <div className="flex animate-fade-in flex-col gap-3 p-3">
        <div className="flex items-center gap-2">
          <IconButton onClick={() => globalDrawer.setIsOpen(true)} aria-label="Abrir menu">
            <Bars3Icon className="size-5" />
          </IconButton>
          <h1 className="text-xl">Servidor</h1>
        </div>
        <nav className="flex gap-1 overflow-x-auto">
          {TABS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-current={id === tab ? "page" : undefined}
              onClick={() => navigate(id)}
              className={`
                cursor-pointer rounded-full px-3 py-1 text-sm whitespace-nowrap
                ${id === tab ? `bg-gray-700` : `text-mist-400`}
              `}
            >
              {label}
            </button>
          ))}
        </nav>
        {content[tab]()}
      </div>
    </ActionProvider>
  );
}

export const serverMetricsDashboard: DashboardData = {
  id: "server-metrics",
  content: ServerDashboard,
  icon: ServerIcon,
  name: "Servidor",
};
