import safeEnvGet from "@server/safeEnvGet";

import {
  APIM_HOST,
  COMMUTE_LEGS,
  type CommuteLeg,
  type LegStatus,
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
