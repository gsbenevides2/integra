import { boolean, pgSchema, text } from "drizzle-orm/pg-core";

export const crons = pgSchema("crons");

/** One row per job the user switched off or on; a job with no row runs. */
export const cronJobSettings = crons.table("job_settings", {
  name: text().primaryKey(),
  enabled: boolean().notNull().default(true),
});
