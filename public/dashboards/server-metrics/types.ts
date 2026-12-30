export type TabId =
  | "overview" | "metrics" | "hardware" | "logs" | "services"
  | "storage" | "network" | "accounts" | "updates" | "terminal";

export type Navigate = (tab: TabId, unit?: string) => void;

export interface Overview {
  hostname: string;
  os: string;
  failedUnits: string[];
  updates: number;
  lastLogins: string[];
  cpu: { percent: number; cores: number; load: number[]; temperature: number | null };
  memory: { total: number; available: number; swapTotal: number; swapFree: number };
  uptimeSeconds: number;
  model: string;
  assetTag: string;
  machineId: string;
  time: { iso: string; timezone: string; ntp: boolean };
  fingerprints: string[];
  filesystems: { target: string; source: string; fstype: string; size: number; used: number; avail: number }[];
  network: { name: string; rx: number; tx: number }[];
  disks: { name: string; read: number; written: number }[];
  services: {
    memory: { unit: string; memory: number }[];
    io: { unit: string; read: number; written: number }[];
  };
}
