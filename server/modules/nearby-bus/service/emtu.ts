import safeEnvGet from "@server/safeEnvGet";

import { CATALOG_URL, type CatalogLine, NEARBY_BUS_LINES, type PortalLine } from "../model";

const CACHE_TTL_MS = 15_000;
const cache = new Map<string, { at: number; line: PortalLine | null }>();

export async function fetchPortalLine(code: string): Promise<PortalLine | null> {
  const hit = cache.get(code);
  if (hit && Date.now() - hit.at < CACHE_TTL_MS) return hit.line;

  const res = await fetch(`https://bustime.noxxonsat.com.br/portal?linha=${code}`, {
    headers: { Authorization: safeEnvGet("EMTU_BUSTIME_AUTH") },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`EMTU portal ${code} responded ${res.status}`);
  // Without valid credentials the portal answers 200 with an empty body.
  const text = await res.text();
  if (!text) throw new Error(`EMTU portal ${code} returned an empty body`);
  const line = ((JSON.parse(text) as { linhas?: PortalLine[] }).linhas?.[0]) ?? null;
  cache.set(code, { at: Date.now(), line });
  return line;
}

export async function fetchAllLines(codes: readonly string[] = NEARBY_BUS_LINES) {
  const lines = await Promise.all(codes.map(fetchPortalLine));
  return lines.filter((l): l is PortalLine => l !== null);
}

/** Drops the TTL cache. Tests call this so one file's fixtures cannot leak into
 * another that fetches the same line. */
export function clearPortalCache(): void {
  cache.clear();
  catalog = undefined;
}

const CATALOG_TTL_MS = 24 * 3_600_000;
let catalog: { at: number; lines: CatalogLine[] } | undefined;

/** All ~800 EMTU lines (code, origin, destination). The list barely changes: cached for a day. */
export async function fetchLineCatalog(): Promise<CatalogLine[]> {
  if (catalog && Date.now() - catalog.at < CATALOG_TTL_MS) return catalog.lines;
  const res = await fetch(CATALOG_URL, { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`EMTU line list responded ${res.status}`);
  const body = (await res.json()) as { linhas?: { codigo: string; origem: string; destino: string }[] };
  const lines = (body.linhas ?? []).map((l) => ({ code: l.codigo, origin: l.origem, destination: l.destino }));
  catalog = { at: Date.now(), lines };
  return lines;
}
