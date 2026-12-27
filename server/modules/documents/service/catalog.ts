import { db } from "@server/db";
import { documentCollections, documentEntries } from "@server/db/schema";

import { asc, eq } from "drizzle-orm";

import type { CollectionBody, EntryBody } from "../model";
import { describePath } from "./files";
import { DocumentsError } from "./paths";

export function listCollections() {
  return db.select().from(documentCollections).orderBy(asc(documentCollections.name));
}

/** Answers 404 here instead of letting the foreign key fail with the database's message. */
async function assertCollection(id: string | null | undefined) {
  if (!id) return;
  const [row] = await db
    .select({ id: documentCollections.id })
    .from(documentCollections)
    .where(eq(documentCollections.id, id))
    .limit(1);
  if (!row) throw new DocumentsError(404, "Coleção não encontrada");
}

export async function createCollection(body: CollectionBody) {
  await assertCollection(body.parentId);
  const [row] = await db.insert(documentCollections).values(body).returning();
  return row;
}

export async function updateCollection(id: string, body: CollectionBody) {
  const parents = new Map((await listCollections()).map((c) => [c.id, c.parentId]));
  if (body.parentId && !parents.has(body.parentId)) throw new DocumentsError(404, "Coleção não encontrada");
  for (let parent = body.parentId; parent; parent = parents.get(parent) ?? null) {
    if (parent === id) throw new DocumentsError(400, "Uma coleção não pode ficar dentro dela mesma");
  }
  const [row] = await db
    .update(documentCollections)
    .set({ ...body, updatedAt: new Date() })
    .where(eq(documentCollections.id, id))
    .returning();
  if (!row) throw new DocumentsError(404, "Coleção não encontrada");
  return row;
}

/** Sub-collections go with it; references stay, without a collection. */
export async function removeCollection(id: string) {
  const [row] = await db.delete(documentCollections).where(eq(documentCollections.id, id)).returning();
  if (!row) throw new DocumentsError(404, "Coleção não encontrada");
  return row;
}

export function listEntries() {
  return db.select().from(documentEntries).orderBy(asc(documentEntries.name));
}

export async function getEntry(id: string) {
  const [row] = await db.select().from(documentEntries).where(eq(documentEntries.id, id)).limit(1);
  if (!row) throw new DocumentsError(404, "Referência não encontrada");
  return row;
}

async function assertPathFree(path: string, ownId?: string) {
  const [row] = await db
    .select({ id: documentEntries.id })
    .from(documentEntries)
    .where(eq(documentEntries.path, path))
    .limit(1);
  if (row && row.id !== ownId) throw new DocumentsError(409, "Esse caminho já está referenciado");
}

export async function createEntry(body: EntryBody) {
  const target = await describePath(body.path);
  await assertPathFree(target.path);
  await assertCollection(body.collectionId);
  const [row] = await db
    .insert(documentEntries)
    .values({ ...body, ...target })
    .returning();
  return row;
}

export async function updateEntry(id: string, body: EntryBody) {
  const current = await getEntry(id);
  // an unchanged path is not checked again: metadata stays editable if the file is gone
  const target = body.path === current.path ? null : await describePath(body.path);
  if (target) await assertPathFree(target.path, id);
  await assertCollection(body.collectionId);
  const [row] = await db
    .update(documentEntries)
    .set({ ...body, ...target, updatedAt: new Date() })
    .where(eq(documentEntries.id, id))
    .returning();
  return row;
}

/** Removes the reference only; nothing on disk is touched. */
export async function removeEntry(id: string) {
  const [row] = await db.delete(documentEntries).where(eq(documentEntries.id, id)).returning();
  if (!row) throw new DocumentsError(404, "Referência não encontrada");
  return row;
}
