import React, { createContext, useContext } from "react";

// Split out from index.tsx: every dashboard imports DashboardData/useGlobalDrawer, and
// index.tsx imports every dashboard to build its menu list — keeping those two things in
// the same module makes a real import cycle (broken only by Bun's cross-file module cache,
// which test isolation, e.g. `bun test --isolate`, doesn't give).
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

export interface GlobalDrawerContextValue {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  page: string;
  setPage: React.Dispatch<React.SetStateAction<string>>;
  dashboardList: DashboardData[];
}

export const DEFAULT_STATE: GlobalDrawerContextValue = {
  isOpen: false,
  setIsOpen: () => {},
  page: "",
  setPage: () => {},
  dashboardList: [],
};

export const GlobalDrawerContext =
  createContext<GlobalDrawerContextValue>(DEFAULT_STATE);

export const useGlobalDrawer = () => {
  return useContext(GlobalDrawerContext);
};
