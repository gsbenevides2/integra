import safeEnvGet from "@server/safeEnvGet";

import {
  APIM_HOST,
  CCR_LINE_IDS,
  type CcrLineResponse,
  COMMUTE_LEGS,
  type CommuteLeg,
  type LegStatus,
  type LineDepartures,
  type MotivaAlert,
  type MotivaLine,
  type NextTrainEntry,
} from "../model";

const CACHE_TTL_MS = 15_000;
const cache = new Map<string, { at: number; entries: NextTrainEntry[] }>();

export async function fetchNextTrain(leg: Pick<CommuteLeg, "concessionaire" | "track" | "station">) {
  const key = `${leg.concessionaire}/${leg.track}/${leg.station}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_TTL_MS) return hit.entries;

  const res = await fetch(
    `${APIM_HOST}/int/ccr/next-train/concessionaire/${leg.concessionaire}/track/${leg.track}/departure/${leg.station}`,
    { headers: { "apim-api-key": safeEnvGet("MOTIVA_API_KEY") }, signal: AbortSignal.timeout(8000) },
  );
  if (!res.ok) throw new Error(`Motiva next-train ${key} responded ${res.status}`);
  const entries = ((await res.json()) as { Data: NextTrainEntry[] }).Data;
  cache.set(key, { at: Date.now(), entries });
  return entries;
}

/** Drops the TTL cache. Tests call this so one file's fixtures cannot leak into
 * another that fetches the same leg. */
export function clearTrainCache(): void {
  cache.clear();
  jsonCache.clear();
}

const jsonCache = new Map<string, { at: number; body: unknown }>();

/** GET an app route of the Motiva API, cached for `ttlMs`. */
async function getApp<T>(path: string, ttlMs: number): Promise<T> {
  const hit = jsonCache.get(path);
  if (hit && Date.now() - hit.at < ttlMs) return hit.body as T;
  const res = await fetch(`${APIM_HOST}${path}`, {
    headers: { "apim-api-key": safeEnvGet("MOTIVA_API_KEY") },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Motiva ${path} responded ${res.status}`);
  const body = (await res.json()) as T;
  jsonCache.set(path, { at: Date.now(), body });
  return body;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : null);

/**
 * General notice (strike, outage) from the app's home screen; null when there is none.
 * ponytail: the populated shape was never captured (it answers `{}`), so title/message are
 * read from the likely keys; map the real ones once an alert shows up.
 */
export async function generalAlert(): Promise<MotivaAlert | null> {
  const body = await getApp<Record<string, unknown>>("/app/ccr/v1/home/alert?state=SP", 60_000);
  const title = str(body.title) ?? str(body.name);
  const message = str(body.message) ?? str(body.description) ?? str(body.text);
  return title || message ? { title, message } : null;
}

const ccrLine = (id: string) => getApp<CcrLineResponse>(`/app/ccr/v1/lines/ccr-line/${id}`, 3_600_000);

/** Lines 4, 5, 8 and 9 with their stations, connections and fare. Rarely changes: cached for an hour. */
export async function motivaLines(): Promise<MotivaLine[]> {
  return Promise.all(
    CCR_LINE_IDS.map(async (id) => {
      const line = await ccrLine(id);
      return {
        id: line.id,
        number: line.number,
        name: line.name,
        color: line.rgbColor ?? null,
        // "16 Paradas - 34min" -> "16 paradas · 34 min"
        summary: line.subtitle?.toLowerCase().replace(" - ", " · ").replace(/(\d)min/, "$1 min") ?? null,
        tariff: line.tariff?.value ?? null,
        stations: line.stations.map((s) => ({
          id: s.id,
          name: s.name,
          code: s.nextTrainCode?.split("|")[0] || null,
          connections: (s.connections ?? []).map((c) => ({ line: c.lineNumber ?? null, name: c.lineName })),
        })),
      };
    }),
  );
}

/** "Júlio Prestes" and "Julio Prestes" are the same terminal. */
const sameName = (a: string, b: string) => {
  const norm = (x: string) => x.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
  return norm(a) === norm(b);
};

/**
 * Next train at every station of a line, both ways. A train's direction is named after
 * the terminal it heads to: the line's first station, or else its last. A station whose
 * lookup fails just has no forecast.
 */
export async function lineDepartures(lineId: (typeof CCR_LINE_IDS)[number]): Promise<LineDepartures> {
  const line = await ccrLine(lineId);
  const first = line.stations[0]?.name ?? "";
  const withCode = line.stations.filter((s) => s.nextTrainCode);
  const stations = await Promise.all(
    withCode.map(async (s) => {
      const [concessionaire, track, station] = s.nextTrainCode!.split("|")[0]!.split("-") as [string, string, string];
      const entries = await fetchNextTrain({
        concessionaire: concessionaire as CommuteLeg["concessionaire"],
        track: track as CommuteLeg["track"],
        station,
      }).catch(() => []);
      const toFirst = entries.find((e) => sameName(e.direction, first));
      const toLast = entries.find((e) => !sameName(e.direction, first));
      return {
        id: s.id,
        toFirst: toFirst && etaMin(toFirst.expectedArrivalTime),
        toLast: toLast && etaMin(toLast.expectedArrivalTime),
      };
    }),
  );
  return { stations };
}

function etaMin(expectedArrivalTime: string): number | undefined {
  if (!expectedArrivalTime) return undefined;
  return Math.max(
    0,
    Math.round(
      (new Date(expectedArrivalTime).getTime() - Date.now()) / 60_000,
    ),
  );
}

/**
 * Next-train ETA for every fixed commute leg, both directions. Shared by the
 * route and the assistant tool so the shape stays identical.
 */
export async function commuteStatus(): Promise<LegStatus[]> {
  return Promise.all(
    COMMUTE_LEGS.map(async (leg): Promise<LegStatus> => {
      const entries = await fetchNextTrain(leg);
      const entry = entries.find((e) => e.direction === leg.direction);
      return {
        id: leg.id,
        label: leg.label,
        line: leg.line,
        trip: leg.trip,
        etaMin: entry ? etaMin(entry.expectedArrivalTime) : undefined,
      };
    }),
  );
}
