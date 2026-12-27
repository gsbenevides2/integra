import { documentCollections, documentEntries } from "@server/db/documents";

import { expect, test } from "bun:test";
import { getTableConfig } from "drizzle-orm/pg-core";

test("documents tables reference collections and index the collection", () => {
  for (const table of [documentCollections, documentEntries]) {
    const config = getTableConfig(table);
    expect(config.schema).toBe("documents");
    expect(config.foreignKeys.map((key) => key.reference().foreignTable)).toEqual([documentCollections]);
    expect(config.columns.find((c) => c.name === "id")!.defaultFn!()).toBeString();
  }
  expect(getTableConfig(documentEntries).indexes).toHaveLength(1);
});
