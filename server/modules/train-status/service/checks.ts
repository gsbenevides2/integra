import { db } from "@server/db";
import { trainStatusChecks } from "@server/db/schema";
import { trainLineStatus } from "@server/instrumentation/metrics";

import { and, type AnyColumn, eq, gte, lt, sql } from "drizzle-orm";

import { type FailureSummary, TRAIN_LINES } from "../model";
import { getTrainLinesStatus } from "./fetchers";
import { buildSegments } from "./history";

// Must match the indexes' "DESC NULLS LAST"; plain desc() is NULLS FIRST and
// stops Postgres from using the index for ORDER BY ... LIMIT.
const newestFirst = (col: AnyColumn) => sql`${col} desc nulls last`;

const HISTORY_PAGE_SIZE = 100;

const SEVERITY = { OK: 0, WARNING: 1, CRITICAL: 2, UNKNOWN: -1 } as const;

export abstract class TrainStatusService {
  // explicit ctor: bun cannot count an implicit one as covered
  protected constructor() {}

  static async checkAll(): Promise<void> {
    const lines = await getTrainLinesStatus();
    if (lines.length === 0) return;

    for (const line of lines)
      trainLineStatus.record(SEVERITY[line.status], {
        "line.code": line.codigo,
        "line.color": line.cor,
      });

    const checkedAt = new Date();
    await db.insert(trainStatusChecks).values(
      lines.map((line) => ({
        lineCode: line.codigo,
        lineColor: line.cor,
        situation: line.situacao,
        status: line.status,
        description: line.descricao ?? null,
        checkedAt,
      })),
    );
  }

  // One LIMIT 1 index probe per line instead of DISTINCT ON scanning and
  // sorting the whole (ever-growing) checks table.
  static async listLatest() {
    const perLine = await Promise.all(
      TRAIN_LINES.map((line) =>
        db
          .select({
            lineCode: trainStatusChecks.lineCode,
            lineColor: trainStatusChecks.lineColor,
            situation: trainStatusChecks.situation,
            status: trainStatusChecks.status,
            description: trainStatusChecks.description,
            checkedAt: trainStatusChecks.checkedAt,
          })
          .from(trainStatusChecks)
          .where(eq(trainStatusChecks.lineCode, line.code))
          .orderBy(newestFirst(trainStatusChecks.checkedAt))
          .limit(1),
      ),
    );
    return perLine.flat().sort((a, b) => a.lineCode - b.lineCode);
  }

  static async getHistory(lineCode: number, before: Date) {
    const checks = await db
      .select({
        status: trainStatusChecks.status,
        situation: trainStatusChecks.situation,
        description: trainStatusChecks.description,
        checkedAt: trainStatusChecks.checkedAt,
      })
      .from(trainStatusChecks)
      .where(
        and(
          eq(trainStatusChecks.lineCode, lineCode),
          lt(trainStatusChecks.checkedAt, before),
        ),
      )
      .orderBy(newestFirst(trainStatusChecks.checkedAt))
      .limit(HISTORY_PAGE_SIZE);

    const ordered = checks.slice().reverse();
    const segments = buildSegments(ordered);
    const oldestCheck = checks.at(-1);

    return {
      checks: ordered,
      segments,
      hasMore: checks.length === HISTORY_PAGE_SIZE,
      nextCursor: oldestCheck ? oldestCheck.checkedAt.toISOString() : null,
    };
  }

  /**
   * Share of checks with an incident (WARNING/CRITICAL) per line, per São Paulo
   * day and per hour of day, over the last `days` days. Checks are the cron's
   * periodic samples, so the shares approximate time spent in trouble.
   */
  static async failureSummary(days: number, now = new Date()): Promise<FailureSummary> {
    const local = sql`(${trainStatusChecks.checkedAt} at time zone 'America/Sao_Paulo')`;
    const day = sql<string>`to_char(${local}, 'YYYY-MM-DD')`;
    const hour = sql<number>`extract(hour from ${local})::int`;
    const rows = await db
      .select({
        lineCode: trainStatusChecks.lineCode,
        day,
        hour,
        total: sql<number>`count(*)::int`,
        incidents: sql<number>`(count(*) filter (where ${trainStatusChecks.status} in ('WARNING', 'CRITICAL')))::int`,
      })
      .from(trainStatusChecks)
      .where(gte(trainStatusChecks.checkedAt, new Date(now.getTime() - days * 86_400_000)))
      .groupBy(trainStatusChecks.lineCode, day, hour);

    const toDate = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
    const dayList = Array.from({ length: days }, (_, i) =>
      toDate(new Date(now.getTime() - (days - 1 - i) * 86_400_000)),
    );
    const share = (cells: { total: number; incidents: number }[]) => {
      const total = cells.reduce((a, c) => a + c.total, 0);
      return total === 0 ? null : cells.reduce((a, c) => a + c.incidents, 0) / total;
    };
    return {
      days: dayList,
      lines: TRAIN_LINES.map((line) => {
        const mine = rows.filter((r) => r.lineCode === line.code);
        return {
          lineCode: line.code,
          byDay: dayList.map((d) => share(mine.filter((r) => r.day === d))),
          byHour: Array.from({ length: 24 }, (_, h) => share(mine.filter((r) => r.hour === h))),
        };
      }),
    };
  }
}
