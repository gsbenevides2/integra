import { type LineOverview, type PortalLine, STALE_MS } from "../model";
import { fetchAllLines } from "./emtu";
import { dayType, nextDepartures, scheduleOf } from "./eta";

/** Full timetable and fleet health of each line, independent of where you are. */
export function lineOverview(line: PortalLine, now = new Date()): LineOverview {
  const fresh = (t: number) => now.getTime() - t <= STALE_MS;
  const active = line.veiculos.filter((v) => v.dentroRota && fresh(v.dataUltimaTransmissao));
  return {
    line: line.codigo,
    fare: line.tarifa ?? null,
    operator: line.consorcio ?? null,
    avgSpeedKmh: line.velocidadeMedia,
    fleet: {
      active: active.length,
      offRoute: line.veiculos.filter((v) => !v.dentroRota).length,
      stale: line.veiculos.filter((v) => v.dentroRota && !fresh(v.dataUltimaTransmissao)).length,
    },
    today: dayType(now),
    vehicles: active.map((v) => ({ id: v.prefixo, direction: v.sentidoLinha, lat: v.latitude, lng: v.longitude })),
    routes: line.rotas.map((r) => ({
      direction: r.sentido,
      destination: r.destino,
      path: r.encode,
      schedule: scheduleOf(r, now),
      next: nextDepartures(r, now)[0]?.time ?? null,
    })),
  };
}

/** Lines the portal does not know are left out. */
export async function linesOverview(codes?: readonly string[], now = new Date()): Promise<LineOverview[]> {
  return (await fetchAllLines(codes)).map((l) => lineOverview(l, now));
}
