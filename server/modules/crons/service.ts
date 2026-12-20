import { db } from "@server/db";
import { cronJobSettings } from "@server/db/schema";

import { eq } from "drizzle-orm";

export abstract class CronSettingsService {
  // explicit ctor: bun reports an implicit constructor as an uncovered function
  constructor() {}

  /** Names of the jobs switched off; everything else runs. */
  static async disabledNames(): Promise<Set<string>> {
    const rows = await db.select().from(cronJobSettings).where(eq(cronJobSettings.enabled, false));
    return new Set(rows.map((r) => r.name));
  }

  static async setEnabled(name: string, enabled: boolean): Promise<void> {
    await db
      .insert(cronJobSettings)
      .values({ name, enabled })
      .onConflictDoUpdate({ target: cronJobSettings.name, set: { enabled } });
  }
}
