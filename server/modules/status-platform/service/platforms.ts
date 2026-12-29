import { db } from "@server/db";
import { platforms, platformStatusChecks } from "@server/db/schema";
import {
  platformCheckDuration,
  platformUp,
} from "@server/instrumentation/metrics";

import { trace } from "@opentelemetry/api";
import { and, type AnyColumn, eq, lt, sql } from "drizzle-orm";

import { withSpan } from "../../../instrumentation/withSpan";
import type { PlatformBody } from "../model";
import { Fetchers } from "./fetchers";
import { buildSegments } from "./history";

// Must match the indexes' "DESC NULLS LAST"; plain desc() is NULLS FIRST and
// stops Postgres from using the index for ORDER BY ... LIMIT.
const newestFirst = (col: AnyColumn) => sql`${col} desc nulls last`;

const tracer = trace.getTracer("status-platform");

const HISTORY_PAGE_SIZE = 100;

type PlatformRow = typeof platforms.$inferSelect;
type NewCheck = typeof platformStatusChecks.$inferInsert;

// LATERAL + LIMIT 1 = one index probe per platform, instead of DISTINCT ON
// scanning/sorting the whole (ever-growing) checks table.
function latestChecksSubquery() {
  return db
    .select({
      status: platformStatusChecks.status,
      problemDescription: platformStatusChecks.problemDescription,
      checkedAt: platformStatusChecks.checkedAt,
    })
    .from(platformStatusChecks)
    .where(eq(platformStatusChecks.platformId, platforms.id))
    .orderBy(newestFirst(platformStatusChecks.checkedAt))
    .limit(1)
    .as("latest_checks");
}

export abstract class StatusPlatformService {
  // explicit ctor: bun cannot count an implicit one as covered
  protected constructor() {}

  /** Runs the fetcher and returns the row to store, without writing it. */
  private static buildCheck(platform: PlatformRow): Promise<NewCheck> {
    return withSpan(
      tracer,
      "statusPlatform.check",
      {
        attributes: {
          "platform.id": platform.id,
          "platform.name": platform.name,
          "platform.type": platform.type,
          "url.full": platform.url,
          "platform.ignore_ssl": platform.ignoreSsl,
        },
      },
      async (span) => {
        const fetcher = Fetchers[platform.type];
        const checkedAt = new Date();
        const startedAt = performance.now();
        const measure = (status: string) => {
          const attributes = { "platform.name": platform.name };
          platformUp.record(status === "DOWN" ? 0 : 1, attributes);
          platformCheckDuration.record(performance.now() - startedAt, {
            ...attributes,
            "platform.status": status,
          });
        };
        try {
          const result = await fetcher(platform.url, {
            ignoreSsl: platform.ignoreSsl,
          });
          span.setAttribute("platform.status", result.status);
          measure(result.status);
          return {
            platformId: platform.id,
            status: result.status,
            problemDescription:
              result.status === "DOWN" ? result.problemDescription : null,
            checkedAt,
          };
        } catch (error) {
          // A failing fetcher is stored as DOWN, but keep the real cause visible
          // (parser bug vs. real outage) without failing the whole cron run.
          span.setAttribute("platform.status", "DOWN");
          measure("DOWN");
          span.recordException(error as Error);
          return {
            platformId: platform.id,
            status: "DOWN",
            problemDescription:
              error instanceof Error
                ? error.message
                : "Erro desconhecido",
            checkedAt,
          };
        }
      },
    );
  }

  static async checkOne(platform: PlatformRow): Promise<void> {
    await db
      .insert(platformStatusChecks)
      .values(await StatusPlatformService.buildCheck(platform));
  }

  static async checkAll(): Promise<void> {
    const all = await db.select().from(platforms);
    if (all.length === 0) return;
    // One insert for the whole cycle instead of one per platform.
    const rows = await Promise.all(
      all.map((platform) => StatusPlatformService.buildCheck(platform)),
    );
    await db.insert(platformStatusChecks).values(rows);
  }

  static list(platformId?: string) {
    const latestChecks = latestChecksSubquery();
    const query = db
      .select({
        id: platforms.id,
        name: platforms.name,
        url: platforms.url,
        type: platforms.type,
        ignoreSsl: platforms.ignoreSsl,
        status: latestChecks.status,
        problemDescription: latestChecks.problemDescription,
        lastCheckedAt: latestChecks.checkedAt,
      })
      .from(platforms)
      .leftJoinLateral(latestChecks, sql`true`);

    if (platformId) {
      return query.where(eq(platforms.id, platformId));
    }
    return query;
  }

  static async getHistory(platformId: string, before?: string) {
    const beforeDate = before ? new Date(before) : new Date();
    const checks = await db
      .select({
        status: platformStatusChecks.status,
        problemDescription: platformStatusChecks.problemDescription,
        checkedAt: platformStatusChecks.checkedAt,
      })
      .from(platformStatusChecks)
      .where(
        and(
          eq(platformStatusChecks.platformId, platformId),
          lt(platformStatusChecks.checkedAt, beforeDate),
        ),
      )
      .orderBy(newestFirst(platformStatusChecks.checkedAt))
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

  static async create(body: PlatformBody) {
    const [created] = await db.insert(platforms).values(body).returning();
    if (!created) return [];
    await StatusPlatformService.checkOne(created);
    return StatusPlatformService.list(created.id);
  }

  static async update(id: string, body: PlatformBody) {
    const [updated] = await db
      .update(platforms)
      .set(body)
      .where(eq(platforms.id, id))
      .returning();
    if (!updated) return [];
    await StatusPlatformService.checkOne(updated);
    return StatusPlatformService.list(updated.id);
  }

  static remove(id: string) {
    return db.delete(platforms).where(eq(platforms.id, id)).returning();
  }
}
