import React, { useState } from "react";

import {
  DashboardData,
  useGlobalDrawer,
} from "@public/components/GlobalDrawerContext/context";
import { IconButton } from "@public/components/IconButton";
import { SegmentedControl } from "@public/components/SegmentedControl";
import { LineDiagram } from "@public/dashboards/motiva-trilhos/LineDiagram";
import { EmtuTab } from "@public/dashboards/nearby-bus/EmtuTab";
import { FailureHistory } from "@public/dashboards/train-status/FailureHistory";
import { TrainStatusDashboard } from "@public/dashboards/train-status/index";

import { Bars3Icon, MapIcon } from "@heroicons/react/24/outline";

import { NetworkMap } from "./NetworkMap";
import { NowTab } from "./NowTab";

const TABS = [
  ["now", "Agora"],
  ["lines", "Linhas"],
  ["bus", "EMTU"],
  ["motiva", "Motiva"],
  ["map", "Mapa"],
  ["history", "Histórico"],
] as const;
type Tab = (typeof TABS)[number][0];

export const TAB_STORAGE_KEY = "transport:tab";

const savedTab = (): Tab => {
  const saved = localStorage.getItem(TAB_STORAGE_KEY);
  return TABS.some(([id]) => id === saved) ? (saved as Tab) : "now";
};

// Only the open tab is mounted, so only it polls.
const CONTENT: Record<Tab, () => React.JSX.Element> = {
  now: () => <NowTab />,
  lines: () => <TrainStatusDashboard />,
  bus: () => <EmtuTab />,
  motiva: () => <LineDiagram />,
  map: () => <NetworkMap />,
  history: () => <FailureHistory />,
};

export function TransportDashboard() {
  const [tab, setTab] = useState<Tab>(savedTab);
  const globalDrawer = useGlobalDrawer();
  const Content = CONTENT[tab];

  return (
    <div className="flex flex-col gap-3 p-3">
      <div className="flex items-center gap-2">
        <IconButton onClick={() => globalDrawer.setIsOpen(true)} aria-label="Abrir menu">
          <Bars3Icon className="size-5" />
        </IconButton>
        <h1 className="text-xl">Transporte</h1>
      </div>
      <SegmentedControl
        options={TABS}
        value={tab}
        onChange={(id) => {
          setTab(id);
          localStorage.setItem(TAB_STORAGE_KEY, id);
        }}
        buttonClassName="px-1 py-1.5"
      />
      <Content />
    </div>
  );
}

export const transportDashboard: DashboardData = {
  id: "transport",
  content: TransportDashboard,
  icon: MapIcon,
  name: "Transporte",
};
