import type { TrainLineStatus } from "../model";

const WARNING_SITUATIONS = [
  "atividade programada",
  "circulação de trens",
  "impacto pontual",
  "diferenciada",
  "especial",
  "parcial",
  "velocidade reduzida",
];

/** Not an incident: the line is simply not running right now. */
const CLOSED_SITUATIONS = ["encerrada"];

/** `normal`: situations that are the line's usual state (see `TrainLineData.normalSituations`). */
export function getTrainLineStatus(situation: string, normal: string[] = []): TrainLineStatus {
  const lowerSituation = situation.toLowerCase();
  if (normal.some((status) => lowerSituation.includes(status))) return "OK";
  if (CLOSED_SITUATIONS.some((status) => lowerSituation.includes(status))) return "OK";
  if (lowerSituation.includes("normal")) return "OK";
  if (WARNING_SITUATIONS.some((status) => lowerSituation.includes(status)))
    return "WARNING";
  if (lowerSituation.includes("paralisada")) return "CRITICAL";
  return "UNKNOWN";
}
