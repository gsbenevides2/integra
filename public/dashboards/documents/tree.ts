import type { Collection } from "./client";

export interface TreeNode {
  collection: Collection;
  depth: number;
}

/** The flat list in tree order (names already sorted by the server). */
export function flattenTree(collections: Collection[], parentId: string | null = null, depth = 0): TreeNode[] {
  return collections
    .filter((c) => c.parentId === parentId)
    .flatMap((collection) => [{ collection, depth }, ...flattenTree(collections, collection.id, depth + 1)]);
}

/** A collection and everything under it. */
export function subtreeIds(collections: Collection[], id: string): Set<string> {
  return new Set([id, ...flattenTree(collections, id).map((node) => node.collection.id)]);
}

/** Select options; `exclude` hides a collection and its descendants. */
export function collectionOptions(collections: Collection[], emptyLabel: string, exclude?: string) {
  const hidden = exclude ? subtreeIds(collections, exclude) : new Set<string>();
  return [
    { value: "", label: emptyLabel },
    ...flattenTree(collections)
      .filter(({ collection }) => !hidden.has(collection.id))
      .map(({ collection, depth }) => ({ value: collection.id, label: `${"— ".repeat(depth)}${collection.name}` })),
  ];
}
