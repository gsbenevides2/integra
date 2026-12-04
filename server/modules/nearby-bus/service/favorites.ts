import { db } from "@server/db";
import { nearbyBusFavoriteLines } from "@server/db/schema";

import { and, eq } from "drizzle-orm";

import { NEARBY_BUS_LINES } from "../model";

export class NearbyBusFavoritesService {
  /** Lines the user marked as favorites, sorted by code. */
  static async list(userId: string): Promise<string[]> {
    const rows = await db
      .select({ line: nearbyBusFavoriteLines.line })
      .from(nearbyBusFavoriteLines)
      .where(eq(nearbyBusFavoriteLines.userId, userId));
    return rows.map((r) => r.line).sort();
  }

  /** Marks a line as favorite. Idempotent. Returns false for an unknown line. */
  static async add(userId: string, line: string): Promise<boolean> {
    if (!isKnownLine(line)) return false;
    await db
      .insert(nearbyBusFavoriteLines)
      .values({ userId, line })
      .onConflictDoNothing();
    return true;
  }

  /** Removes a favorite. Idempotent. */
  static async remove(userId: string, line: string): Promise<void> {
    await db
      .delete(nearbyBusFavoriteLines)
      .where(
        and(
          eq(nearbyBusFavoriteLines.userId, userId),
          eq(nearbyBusFavoriteLines.line, line),
        ),
      );
  }
}

export function isKnownLine(line: string): boolean {
  return (NEARBY_BUS_LINES as readonly string[]).includes(line);
}
