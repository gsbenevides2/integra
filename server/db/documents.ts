import { type AnyPgColumn, index, jsonb, pgSchema, text, timestamp } from "drizzle-orm/pg-core";

export const documents = pgSchema("documents");

/** Virtual tree, independent of where the files are on disk. */
export const documentCollections = documents.table("collections", {
  id: text()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text().notNull(),
  parentId: text().references((): AnyPgColumn => documentCollections.id, { onDelete: "cascade" }),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

/** A file or folder on the SSH machine that the user wants to find again. */
export const documentEntries = documents.table(
  "entries",
  {
    id: text()
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    collectionId: text().references(() => documentCollections.id, { onDelete: "set null" }),
    kind: text().$type<"file" | "folder">().notNull(),
    path: text().notNull().unique(),
    name: text().notNull(),
    description: text().notNull().default(""),
    tags: text().array().notNull().default([]),
    metadata: jsonb().$type<Record<string, string>>().notNull().default({}),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("documents_entries_collection_idx").on(table.collectionId)],
);
