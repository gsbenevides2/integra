import { pgSchema, primaryKey, text, timestamp } from "drizzle-orm/pg-core";

export const nearbyBus = pgSchema("nearby_bus");

/** Bus lines a user marked as favorites on the nearby-bus screen. */
export const nearbyBusFavoriteLines = nearbyBus.table(
  "favorite_lines",
  {
    userId: text().notNull(),
    line: text().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [primaryKey({ columns: [table.userId, table.line] })],
);
