import type { ProcessedTrainLine } from "../../model";
import { TRAIN_LINES } from "../../model";
import { getTrainLineStatus } from "../statusClassifier";

// Lines 11, 12 and 13 were handed over from CPTM; Trivia Trens publishes them in the same shape as the other concessionaires.
const TRIVIA_URL = "https://www.triviatrens.com.br/helper/owner-line-statuses";

interface TriviaResponse {
  status: boolean;
  data: {
    listItem: { code: string; line: string; status: string; description: string }[];
  };
}

async function fetchTriviaLines(): Promise<TriviaResponse> {
  const response = await fetch(TRIVIA_URL, { cache: "no-store" });
  return (await response.json()) as TriviaResponse;
}

export async function processTriviaLines(): Promise<ProcessedTrainLine[]> {
  const triviaLines = TRAIN_LINES.filter((line) => line.company === "trivia");
  const data = await fetchTriviaLines();

  return triviaLines.map((line) => {
    const match = data.data.listItem.find((item) => item.code === line.code.toString());
    return {
      codigo: line.code,
      cor: line.color,
      situacao: match?.status ?? "",
      status: getTrainLineStatus(match?.status ?? ""),
      descricao: match?.description ?? "",
    };
  });
}
