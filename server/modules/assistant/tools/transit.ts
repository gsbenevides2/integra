import { commuteStatus } from "@server/modules/motiva-trilhos/service/motiva";
import type { NearbyStop } from "@server/modules/nearby-bus/model";
import { nearbyStopsAt } from "@server/modules/nearby-bus/service/eta";

import { z } from "zod";

import { guardedTool, type ToolContext } from "./guard";

const COMMUTE = "GET /api/motiva-trilhos/";
const NEARBY_BUS = "GET /api/nearby-bus/";

function describeArrival(arrival: NearbyStop["arrivals"][number]) {
  return {
    previstoEmMin: arrival.etaMin,
    horario: arrival.time,
    veiculo: arrival.vehicle,
    tempoReal: arrival.source === "live",
  };
}

function toStopView(stop: NearbyStop) {
  return {
    linha: stop.line,
    direcao: stop.direction === "ida" ? "ida" : "volta",
    destino: stop.destination,
    outroExtremo: stop.otherEnd,
    endereco: stop.address,
    distanciaM: Math.round(stop.distanceM),
    terminal: stop.terminal,
    chegadas: stop.arrivals.map(describeArrival),
  };
}

export function transitTools(ctx: ToolContext) {
  return [
    guardedTool(ctx, {
      name: "status_trens_motiva",
      description:
        "Próximos trens das linhas 4-Amarela e 9-Esmeralda no trajeto fixo casa↔trabalho (Luz, Pinheiros, Morumbi), ida e volta.",
      routeKeys: [COMMUTE],
      inputSchema: z.object({}),
      execute: async () => {
        const legs = await commuteStatus();
        return {
          trajetos: legs.map((leg) => ({
            trajeto: leg.label,
            linha: leg.line,
            sentido: leg.trip === "to-work" ? "ida ao trabalho" : "volta para casa",
            previstoEmMin: leg.etaMin,
          })),
        };
      },
      summarize: (_input, output) =>
        `Consultou os próximos trens (${output.trajetos.length} trajetos)`,
    }),

    guardedTool(ctx, {
      name: "onibus_proximos",
      description:
        "Ônibus EMTU (linhas 381 e 215) com previsão de chegada perto de uma posição.",
      routeKeys: [NEARBY_BUS],
      inputSchema: z.object({
        latitude: z.number().min(-90).max(90).describe("Latitude"),
        longitude: z.number().min(-180).max(180).describe("Longitude"),
      }),
      execute: async ({ latitude, longitude }) => {
        const stops = await nearbyStopsAt([latitude, longitude]);
        return {
          posicao: { latitude, longitude },
          paradas: stops.map(toStopView),
        };
      },
      summarize: (_input, output) =>
        `Consultou ${output.paradas.length} paradas de ônibus próximas`,
    }),
  ];
}
