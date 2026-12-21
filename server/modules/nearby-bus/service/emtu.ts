import safeEnvGet from "@server/safeEnvGet";

import { CATALOG_URL, type CatalogLine, type DayType, NEARBY_BUS_LINES, type PortalLine } from "../model";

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
  if (line) await fillBlankTables(line);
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
  timetables.clear();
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

// The portal leaves some lines' day tables blank (the 381 sends only today's). EMTU's own site has all three,
// for both directions, behind an internal line id found by searching the line's origin and destination cities.
const SITE = "https://www.emtu.sp.gov.br/sistemas/linha";
type Timetable = Record<"ida" | "volta", Record<DayType, string>>;
const timetables = new Map<string, { at: number; table: Timetable | null }>();

/** The site's pages are ISO-8859-1. */
async function sitePage(path: string): Promise<string> {
  const res = await fetch(`${SITE}/${path}`, { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`EMTU site ${path} responded ${res.status}`);
  return new TextDecoder("latin1").decode(await res.arrayBuffer());
}

/** A line page's two timetables (`horarioIda`/`horarioVolta`) as the portal's "HH:MM,HH:MM" strings. */
export function parseTimetable(html: string): Timetable {
  const direction = (id: string): Record<DayType, string> => {
    const block = new RegExp(`id="${id}"([\\s\\S]*?)</td>`).exec(html)?.[1] ?? "";
    const day = (heading: string) =>
      (new RegExp(`<b>${heading}[^<]*</b>([\\s\\S]*?)(?=<b>|$)`).exec(block)?.[1]?.match(/\d{2}:\d{2}/g) ?? []).join(",");
    return { weekday: day("Dias"), saturday: day("S[^<]*bados"), sunday: day("Domingos") };
  };
  return { ida: direction("horarioIda"), volta: direction("horarioVolta") };
}

/** A line's timetable from EMTU's site, cached for a day; null when the site does not list the line. */
async function siteTimetable(code: string): Promise<Timetable | null> {
  const hit = timetables.get(code);
  if (hit && Date.now() - hit.at < CATALOG_TTL_MS) return hit.table;
  const line = (await fetchLineCatalog()).find((l) => l.code === code);
  const city = (place: string) => encodeURIComponent(place.split(" (")[0]!.trim());
  let table: Timetable | null = null;
  if (line) {
    const list = await sitePage(
      `resultado.htm?cidadede=${city(line.origin)}&cidadeate=${city(line.destination)}&pag=origemdestino.htm`,
    );
    const id = new RegExp(`AbreJanelaAvaliacaoLinhas\\('${code}','[^']*numlinha=(\\d+)`).exec(list)?.[1];
    if (id) table = parseTimetable(await sitePage(`resultado1.htm?pag=origemdestino.htm&numlinha=${id}&tipo=&rua=`));
  }
  timetables.set(code, { at: Date.now(), table });
  return table;
}

/** Fills the day tables the portal left blank from EMTU's site; on any failure the line is kept as sent. */
async function fillBlankTables(line: PortalLine): Promise<void> {
  const blank = (line.rotas ?? []).some((r) => !r.horariosdiasuteis || !r.horariossabados || !r.horariosdomingosferiados);
  if (!blank) return;
  const table = await siteTimetable(line.codigo).catch(() => null);
  if (!table) return;
  for (const r of line.rotas) {
    const site = table[r.sentido];
    r.horariosdiasuteis ||= site.weekday;
    r.horariossabados ||= site.saturday;
    r.horariosdomingosferiados ||= site.sunday;
  }
}
