import React, { type ReactNode, useState } from "react";

import { birthdayDashboard } from "@public/dashboards/birthday";
import { cronsDashboard } from "@public/dashboards/crons";
import { documentsDashboard } from "@public/dashboards/documents";
import { googleAccountsDashboard } from "@public/dashboards/google-accounts";
import { permissionsDashboard } from "@public/dashboards/permissions";
import { serverMetricsDashboard } from "@public/dashboards/server-metrics";
import { sessionsDashboard } from "@public/dashboards/sessions";
import { ssoUsersDashboard } from "@public/dashboards/sso-users";
import { statusPlatformDashboard } from "@public/dashboards/status-platform";
import { tplinkDashboard } from "@public/dashboards/tplink";
import { transportDashboard } from "@public/dashboards/transport";
import { tuyaDashboard } from "@public/dashboards/tuya";
import { voiceAssistantDashboard } from "@public/dashboards/voice-assistant";

import { Drawer } from "../Drawer";
import { ErrorBoundary } from "../ErrorBoundary";
import { Content } from "./Content";
import { type DashboardData, GlobalDrawerContext } from "./context";

export type { DashboardData } from "./context";
export { useGlobalDrawer } from "./context";

const DASHBOARD_LIST: DashboardData[] = [
  tuyaDashboard,
  voiceAssistantDashboard,
  serverMetricsDashboard,
  tplinkDashboard,
  statusPlatformDashboard,
  birthdayDashboard,
  documentsDashboard,
  transportDashboard,
  cronsDashboard,
  googleAccountsDashboard,
  sessionsDashboard,
  ssoUsersDashboard,
  permissionsDashboard,
];

export function GlobalDrawerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [page, setPage] = useState<string>(DASHBOARD_LIST[0]?.id);
  const CurrentPageContent = DASHBOARD_LIST.find((d) => d.id === page)?.content;
  return (
    <GlobalDrawerContext.Provider
      value={{
        isOpen,
        setIsOpen,
        page,
        setPage,
        dashboardList: DASHBOARD_LIST,
      }}
    >
      <Drawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onOpen={() => setIsOpen(true)}
        title="Menu"
        direction="left"
        size="small"
        removePadding
        enableSwipeClose
        enableSwipeOpen
        customContainerClassNames="h-full flex-1 max-h-[calc(100dvh-61px)]"
      >
        <Content />
      </Drawer>
      {
        // A dashboard that throws takes down the page it is rendered in, not
        // the menu: resetKey drops the failure as soon as another one is picked.
        CurrentPageContent && (
          <ErrorBoundary resetKey={page}>
            <CurrentPageContent />
          </ErrorBoundary>
        )
      }
      {children}
    </GlobalDrawerContext.Provider>
  );
}
