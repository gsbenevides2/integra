import {
  doublePrecision,
  index,
  integer,
  jsonb,
  pgSchema,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const serverMetrics = pgSchema("server_metrics");

export interface DiskSnapshot {
  filesystem: string;
  totalMb: number;
  usedMb: number;
  freeMb: number;
  usagePercent: number;
  mountedAt: string;
}

export const serverMetricsSnapshots = serverMetrics.table(
  "snapshots",
  {
    id: text()
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    memoryTotalMb: integer().notNull(),
    memoryUsedMb: integer().notNull(),
    memoryFreeMb: integer().notNull(),
    networkRxKbs: integer().notNull(),
    networkTxKbs: integer().notNull(),
    disks: jsonb().$type<DiskSnapshot[]>().notNull(),
    // null on snapshots older than the server dashboard
    cpuPercent: integer(),
    cpuTemperature: integer(),
    load1: doublePrecision(),
    swapUsedMb: integer(),
    diskReadKbs: integer(),
    diskWriteKbs: integer(),
    collectedAt: timestamp({ withTimezone: true }).notNull(),
  },
  (table) => [index("server_metrics_snapshots_collected_idx").on(table.collectedAt.desc())],
);

export const serverMetricsSpeedtestSnapshots = serverMetrics.table(
  "speedtest_snapshots",
  {
    id: text()
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    downloadMbps: doublePrecision().notNull(),
    uploadMbps: doublePrecision().notNull(),
    latencyMs: doublePrecision().notNull(),
    collectedAt: timestamp({ withTimezone: true }).notNull(),
  },
  (table) => [index("server_metrics_speedtest_collected_idx").on(table.collectedAt.desc())],
);
