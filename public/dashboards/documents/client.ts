import type { documentsRoutes } from "@server/modules/documents";

import { treaty } from "@elysia/eden";

export function getDocumentsEdenClient() {
  return treaty<typeof documentsRoutes>("", {
    keepDomain: true,
  });
}

export interface Collection {
  id: string;
  name: string;
  parentId: string | null;
}

export interface Entry {
  id: string;
  collectionId: string | null;
  kind: "file" | "folder";
  path: string;
  name: string;
  description: string;
  tags: string[];
  metadata: Record<string, string>;
}

export interface Listing {
  name: string;
  path: string;
  kind: "file" | "folder";
  size?: number;
}

export interface FileHit {
  entryId: string;
  entryName: string;
  name: string;
  path: string;
}

/** The URL of a file of a reference; `relative` is inside a referenced folder. */
export function contentUrl(entryId: string, relative = "", extra: Record<string, string> = {}) {
  const query = new URLSearchParams(relative ? { path: relative, ...extra } : extra).toString();
  return `/api/documents/entries/${entryId}/content${query ? `?${query}` : ""}`;
}

/** Raw-body upload; resolves with the HTTP status and the server's message. */
export async function uploadDocument(entryId: string, file: Blob, options: { name?: string; overwrite?: boolean }) {
  const query = new URLSearchParams({
    ...(options.name ? { name: options.name } : {}),
    ...(options.overwrite ? { overwrite: "true" } : {}),
  }).toString();
  const response = await fetch(`/api/documents/entries/${entryId}/content?${query}`, {
    method: "PUT",
    headers: { "content-type": "application/octet-stream" },
    body: file,
  });
  if (response.ok) return { ok: true as const, status: response.status, error: "" };
  const body = (await response.json().catch(() => null)) as { error?: string } | null;
  return { ok: false as const, status: response.status, error: body?.error ?? "Falha ao enviar arquivo" };
}

/** Eden's `error.value` carries the server's `{ error }` message. */
export function errorMessage(error: { value: unknown }, fallback: string): string {
  const message = (error.value as { error?: unknown } | null)?.error;
  return typeof message === "string" ? message : fallback;
}
