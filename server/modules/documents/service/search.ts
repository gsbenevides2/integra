import { posix } from "node:path";

import { getLogger, logWarn } from "../../../instrumentation/instrumentLogger";
import { UPLOAD_PREFIX } from "../model";
import { listEntries } from "./catalog";
import { withRemote } from "./files";
import { documentRoots, isInside, shellQuote } from "./paths";

const MAX_FILES = 100;

type EntryRow = Awaited<ReturnType<typeof listEntries>>[number];

export interface FileHit {
  entryId: string;
  entryName: string;
  name: string;
  /** Relative to the reference. */
  path: string;
}

const fold = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function matchesEntry(entry: EntryRow, filter: { q?: string; tag?: string; meta?: string }): boolean {
  if (filter.tag && !entry.tags.includes(filter.tag)) return false;
  const pairs = Object.entries(entry.metadata).map(([key, value]) => `${key}:${value}`);
  if (filter.meta && !pairs.includes(filter.meta)) return false;
  if (!filter.q) return true;
  const text = [entry.name, entry.description, entry.path, ...entry.tags, ...pairs].join("\n");
  return fold(text).includes(fold(filter.q));
}

// ponytail: `find` on every search, no index, and -iname is accent-sensitive;
// index file names from a cron if this gets slow
export function findCommand(folders: string[], q: string): string {
  const pattern = `*${q.replace(/[\\*?[\]]/g, "\\$&")}*`;
  return `find ${folders.map(shellQuote).join(" ")} -maxdepth 6 -type f -iname ${shellQuote(pattern)} ! -name ${shellQuote(`${UPLOAD_PREFIX}*`)} 2>/dev/null | head -n ${MAX_FILES}`;
}

async function findFiles(entries: EntryRow[], q: string): Promise<FileHit[]> {
  const roots = documentRoots();
  const folders = entries.filter((e) => e.kind === "folder" && roots.some((root) => isInside(e.path, root)));
  if (folders.length === 0) return [];
  const { stdout } = await withRemote("search", ({ ssh }) =>
    ssh.execCommand(findCommand(folders.map((f) => f.path), q)),
  );
  return stdout
    .split("\n")
    .filter(Boolean)
    .flatMap((found) => {
      // the deepest reference that holds the file
      const folder = folders
        .filter((f) => isInside(found, f.path))
        .sort((a, b) => b.path.length - a.path.length)[0];
      if (!folder) return [];
      return [
        {
          entryId: folder.id,
          entryName: folder.name,
          name: posix.basename(found),
          path: posix.relative(folder.path, found),
        },
      ];
    });
}

export async function search(filter: { q?: string; tag?: string; meta?: string }) {
  const q = filter.q?.trim();
  const all = await listEntries();
  const entries = all.filter((entry) => matchesEntry(entry, { ...filter, q }));
  if (!q) return { entries, files: [] as FileHit[], filesError: null };
  // tag and metadata filters narrow the folders searched; the text does not
  const scope = all.filter((entry) => matchesEntry(entry, { ...filter, q: undefined }));
  try {
    return { entries, files: await findFiles(scope, q), filesError: null };
  } catch (error) {
    logWarn(getLogger("documents"), "[documents] file search failed", {
      "error.message": (error as Error).message,
    });
    // references are still useful when the SSH machine is unreachable
    return { entries, files: [] as FileHit[], filesError: (error as Error).message };
  }
}
