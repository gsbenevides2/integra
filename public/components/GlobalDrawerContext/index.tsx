import React, {
  createContext,
  type ReactNode,
  useContext,
  useState,
} from "react";

import { birthdayDashboard } from "@public/dashboards/birthday";
import { camerasDashboard } from "@public/dashboards/cameras";
import { cronsDashboard } from "@public/dashboards/crons";
import { frigateDashboard } from "@public/dashboards/frigate";
import { googleAccountsDashboard } from "@public/dashboards/google-accounts";
import { motivaTrilhosDashboard } from "@public/dashboards/motiva-trilhos";
import { nearbyBusDashboard } from "@public/dashboards/nearby-bus";
import { permissionsDashboard } from "@public/dashboards/permissions";
import { serverMetricsDashboard } from "@public/dashboards/server-metrics";
import { statusPlatformDashboard } from "@public/dashboards/status-platform";
import { tplinkDashboard } from "@public/dashboards/tplink";
import { trainStatusDashboard } from "@public/dashboards/train-status";
import { tuyaDashboard } from "@public/dashboards/tuya";
import { voiceAssistantDashboard } from "@public/dashboards/voice-assistant";

import { Drawer } from "../Drawer";
import { ErrorBoundary } from "../ErrorBoundary";
import { Content } from "./Content";

export interface DashboardData {
  id: string;
  name: string;
  icon: React.ForwardRefExoticComponent<
    Omit<React.SVGProps<SVGSVGElement>, "ref"> & {
      title?: string;
      titleId?: string;
    } & React.RefAttributes<SVGSVGElement>
  >;
  content: () => React.JSX.Element;
}

interface GlobalDrawerContextValue {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  page: string;
  setPage: React.Dispatch<React.SetStateAction<string>>;
  dashboardList: DashboardData[];
}

const DASHBOARD_LIST: DashboardData[] = [
  tuyaDashboard,
  frigateDashboard,
  voiceAssistantDashboard,
  serverMetricsDashboard,
  tplinkDashboard,
  camerasDashboard,
  statusPlatformDashboard,
  birthdayDashboard,
  trainStatusDashboard,
  nearbyBusDashboard,
  motivaTrilhosDashboard,
  cronsDashboard,
  googleAccountsDashboard,
  permissionsDashboard,
];

const DEFAULT_STATE: GlobalDrawerContextValue = {
  isOpen: false,
  setIsOpen: () => {},
  page: "",
  setPage: () => {},
  dashboardList: DASHBOARD_LIST,
};

const GlobalDrawerContext =
  createContext<GlobalDrawerContextValue>(DEFAULT_STATE);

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

export const useGlobalDrawer = () => {
  return useContext(GlobalDrawerContext);
};
