import type { ProcessedTrainLine } from "../../model";
import { processCCRLines } from "./ccr";
import { processCPTMLines } from "./cptm";
import { processLiaUniLines } from "./liauni";
import { processMetroLines } from "./metro";
import { processTICLines } from "./tic";
import { processTriviaLines } from "./trivia";

export async function getTrainLinesStatus(): Promise<ProcessedTrainLine[]> {
  const results = await Promise.all([
    processMetroLines(),
    processCPTMLines(),
    processCCRLines(),
    processTICLines(),
    processLiaUniLines(),
    processTriviaLines(),
  ]);

  return results.flat().sort((a, b) => a.codigo - b.codigo);
}
