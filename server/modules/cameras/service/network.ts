import { db } from "@server/db";
import { tplinkDevices, tplinkInterfaces } from "@server/db/schema";
import { normalizeMac } from "@server/modules/tplink/service/normalizeMac";
import { redisGet, redisSet } from "@server/shared/cache";
import { notifyGotify } from "@server/shared/gotify";

import { eq } from "drizzle-orm";

import { discoverCameras,type DiscoveredCamera, type DiscoveredInterface } from "./discovery";

const STATE_KEY = "cameras:silent-interfaces";

export interface CameraStatus extends Omit<DiscoveredCamera, "interfaces"> {
  /** Name of the TP-Link device the answering MACs are registered under. */
  deviceName: string | null;
  interfaces: (DiscoveredInterface & { registeredName: string | null })[];
  /** Interfaces registered for this device in TP-Link that did not answer. */
  silent: { name: string; mac: string; ip: string }[];
}

/** Discovers the cameras and matches each answering MAC against the TP-Link registry. */
export async function scanCameras(): Promise<CameraStatus[]> {
  const [found, registered] = await Promise.all([
    discoverCameras(),
    db
      .select({
        mac: tplinkInterfaces.mac,
        ip: tplinkInterfaces.ip,
        name: tplinkInterfaces.name,
        deviceId: tplinkInterfaces.deviceId,
        deviceName: tplinkDevices.name,
      })
      .from(tplinkInterfaces)
      .innerJoin(tplinkDevices, eq(tplinkDevices.id, tplinkInterfaces.deviceId)),
  ]);
  const byMac = new Map(registered.map((r) => [normalizeMac(r.mac), r]));

  return found.map((camera) => {
    const answered = new Set(camera.interfaces.map((i) => normalizeMac(i.mac)));
    const devices = camera.interfaces.flatMap((i) => byMac.get(normalizeMac(i.mac)) ?? []);
    const deviceIds = new Set(devices.map((d) => d.deviceId));
    return {
      ...camera,
      deviceName: devices[0]?.deviceName ?? null,
      interfaces: camera.interfaces.map((i) => ({
        ...i,
        registeredName: byMac.get(normalizeMac(i.mac))?.name ?? null,
      })),
      silent: registered
        .filter((r) => deviceIds.has(r.deviceId) && !answered.has(normalizeMac(r.mac)))
        .map(({ name, mac, ip }) => ({ name, mac, ip })),
    };
  });
}

/**
 * Warns on Gotify when a camera answers the search but one of its registered
 * interfaces does not (e.g. the cable died and it fell back to Wi-Fi), and once
 * more when that interface answers again. A camera that does not answer at all
 * is left to the reserved-IP alert; its pending interfaces stay pending.
 */
export async function checkCameraInterfaces(): Promise<void> {
  const cameras = await scanCameras();
  const previous = new Set<string>(JSON.parse((await redisGet(STATE_KEY)) ?? "[]"));
  const answered = new Set(cameras.flatMap((c) => c.interfaces.map((i) => normalizeMac(i.mac))));
  const silent = new Set([...previous].filter((mac) => !answered.has(mac)));

  for (const camera of cameras) {
    const label = camera.deviceName ? `${camera.deviceName} (${camera.hostName})` : camera.hostName;
    const describe = (i: CameraStatus["interfaces"][number]) => `${i.registeredName ?? i.mac} (${i.ip})`;
    // recorded only once delivered: a Gotify outage is retried on the next run
    for (const iface of camera.silent) {
      const mac = normalizeMac(iface.mac);
      const message = `📷 ${label}: a interface ${iface.name} (${iface.ip}) não respondeu; a câmera só respondeu por ${camera.interfaces.map(describe).join(", ")}.`;
      if (previous.has(mac) || (await notifyGotify(message))) silent.add(mac);
    }
    for (const iface of camera.interfaces) {
      const mac = normalizeMac(iface.mac);
      if (previous.has(mac) && !(await notifyGotify(`📷 ${label} voltou a responder pela interface ${describe(iface)}.`))) {
        silent.add(mac);
      }
    }
  }

  await redisSet(STATE_KEY, JSON.stringify([...silent]));
}
