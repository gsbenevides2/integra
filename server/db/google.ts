import { pgSchema, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

export const google = pgSchema("google_accounts");

export const googleAccounts = google.table(
  "accounts",
  {
    id: text()
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    email: text().notNull().unique(),
    refreshToken: text(),
    accessToken: text(),
    expiryDate: timestamp({ withTimezone: true }),
    idToken: text(),
    tokenType: text(),
    /** Space-separated OAuth scopes Google granted at link time (see GoogleScopes). */
    scopes: text(),
  },
  (table) => [uniqueIndex("google_accounts_email_idx").on(table.email)],
);
