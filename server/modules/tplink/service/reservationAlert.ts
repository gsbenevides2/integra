import { db } from "@server/db";
import {
  tplinkDevices,
  tplinkInterfaces,
  tplinkOnlineChecks,
  tplinkOnlineDeviceChecks,
} from "@server/db/schema";
import { redisGet, redisSet } from "@server/shared/cache";
import { sendGotifyMessage } from "@server/shared/gotify";

import { eq, gte } from "drizzle-orm";

import { normalizeMac } from "./normalizeMac";

export const MISSING_AFTER_MS = 15 * 60 * 1000;
const STATE_KEY = "tplink:reservation-alert:missing";

/**
 * Warns on Gotify when an interface with a DHCP reservation has not shown up in
 * any router check for MISSING_AFTER_MS, and once more when it comes back. The
 * set of interfaces already reported missing lives in Redis, so each transition
 * is announced exactly once.
 */
export async function checkMissingReservations(now = Date.now()): Promise<void> {
  const since = new Date(now - MISSING_AFTER_MS);

  const reserved = await db
    .select({
      mac: tplinkInterfaces.mac,
      ip: tplinkInterfaces.ip,
      interfaceName: tplinkInterfaces.name,
      deviceName: tplinkDevices.name,
    })
    .from(tplinkInterfaces)
    .innerJoin(tplinkDevices, eq(tplinkDevices.id, tplinkInterfaces.deviceId))
    .where(eq(tplinkInterfaces.reservedIp, true));
  if (reserved.length === 0) return;

  const seenRows = await db
    .select({ mac: tplinkOnlineDeviceChecks.mac, createdAt: tplinkOnlineChecks.createdAt })
    .from(tplinkOnlineChecks)
    .leftJoin(tplinkOnlineDeviceChecks, eq(tplinkOnlineDeviceChecks.checkId, tplinkOnlineChecks.id))
    .where(gte(tplinkOnlineChecks.createdAt, since));

  // Not enough history (sync failing, or just booted): we can't tell who is
  // missing, so keep the previous state untouched.
  const oldestCheck = Math.min(...seenRows.map((r) => r.createdAt.getTime()));
  if (seenRows.length === 0 || oldestCheck - since.getTime() > MISSING_AFTER_MS / 3) return;

  const seen = new Set(seenRows.flatMap((r) => (r.mac ? [normalizeMac(r.mac)] : [])));
  const previous = new Set<string>(JSON.parse((await redisGet(STATE_KEY)) ?? "[]"));
  const missing = new Set<string>();

  for (const iface of reserved) {
    const mac = normalizeMac(iface.mac);
    const label = `${iface.deviceName} / ${iface.interfaceName} (${iface.ip}, ${iface.mac})`;
    if (!seen.has(mac)) {
      missing.add(mac);
      if (!previous.has(mac)) {
        await sendGotifyMessage(`⚠️ ${label} sumiu da rede: não aparece no roteador há mais de 15 min.`);
      }
    } else if (previous.has(mac)) {
      await sendGotifyMessage(`✅ ${label} voltou para a rede.`);
    }
  }

  await redisSet(STATE_KEY, JSON.stringify([...missing]));
}
