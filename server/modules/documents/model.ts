import { z } from "zod";

export const MAX_DOCUMENT_BYTES = 50 * 1024 * 1024;
/** Upload temporaries; hidden from listings and search. */
export const UPLOAD_PREFIX = ".integra-upload-";

export type PreviewKind = "pdf" | "image" | "video" | "audio" | "text";

/**
 * The only types served inline. HTML and SVG are deliberately absent: rendered
 * from our own origin they would run scripts as the logged-in user.
 */
const PREVIEW_TYPES: Record<string, [PreviewKind, string]> = {
  pdf: ["pdf", "application/pdf"],
  png: ["image", "image/png"],
  jpg: ["image", "image/jpeg"],
  jpeg: ["image", "image/jpeg"],
  gif: ["image", "image/gif"],
  webp: ["image", "image/webp"],
  mp4: ["video", "video/mp4"],
  webm: ["video", "video/webm"],
  mov: ["video", "video/quicktime"],
  mp3: ["audio", "audio/mpeg"],
  m4a: ["audio", "audio/mp4"],
  wav: ["audio", "audio/wav"],
  ogg: ["audio", "audio/ogg"],
  ...Object.fromEntries(
    ["txt", "md", "csv", "json", "log", "yml", "yaml", "xml", "ini", "conf"].map((extension) => [
      extension,
      ["text", "text/plain; charset=utf-8"] as [PreviewKind, string],
    ]),
  ),
};

export function previewType(name: string): { kind: PreviewKind; contentType: string } | null {
  const extension = name.slice(name.lastIndexOf(".") + 1).toLowerCase();
  if (!name.includes(".") || !Object.hasOwn(PREVIEW_TYPES, extension)) return null;
  const [kind, contentType] = PREVIEW_TYPES[extension]!;
  return { kind, contentType };
}

export const collectionBody = z.object({
  name: z.string().trim().min(1).meta({ title: "Name", description: "Collection name", example: "Impostos" }),
  parentId: z.string().nullable().meta({ title: "Parent", description: "Parent collection, null at the top" }),
});
export type CollectionBody = z.infer<typeof collectionBody>;

export const entryBody = z.object({
  path: z.string().startsWith("/").meta({ title: "Path", description: "Absolute path on the SSH machine", example: "/srv/docs/impostos" }),
  name: z.string().trim().min(1).meta({ title: "Name", description: "Friendly name", example: "Impostos 2026" }),
  description: z.string().trim().meta({ title: "Description", description: "Free text" }),
  collectionId: z.string().nullable().meta({ title: "Collection", description: "Collection, null for none" }),
  tags: z.array(z.string().trim().min(1)).meta({ title: "Tags", description: "Search tags", example: ["imposto"] }),
  metadata: z.record(z.string().trim().min(1), z.string()).meta({
    title: "Metadata",
    description: "Free key/value pairs",
    example: { titular: "Ana" },
  }),
});
export type EntryBody = z.infer<typeof entryBody>;

export const browseQuery = z.object({ path: z.string().optional() });
export const contentQuery = z.object({ path: z.string().optional(), download: z.string().optional() });
export const uploadQuery = z.object({ name: z.string().optional(), overwrite: z.string().optional() });
export const searchQuery = z.object({
  q: z.string().optional(),
  tag: z.string().optional(),
  meta: z.string().optional().meta({ description: "key:value" }),
});
