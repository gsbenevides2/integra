export type TrainLineStatus = "OK" | "WARNING" | "CRITICAL" | "UNKNOWN";

/** Lines of the daily commute, by numeric code: 2 (Verde), 4 (Amarela), 9 (Esmeralda), 10 (Turquesa).
 * The alarm watches them and the transport dashboard flags them. */
export const MONITORED_LINE_CODES = [2, 4, 9, 10];

export type TrainCompany = "metro" | "cptm" | "ccr" | "tic" | "liauni" | "trivia";

export const COMPANY_NAMES: Record<TrainCompany, string> = {
  metro: "Metrô",
  cptm: "CPTM",
  ccr: "Motiva",
  tic: "TIC Trens",
  liauni: "Linha Uni",
  trivia: "Trivia Trens",
};

export interface TrainLineData {
  code: number;
  color: string;
  company: TrainCompany;
  cssColor: string;
  /** Situations that are this line's usual state, not an incident (they count as OK). */
  normalSituations?: string[];
}

export interface ProcessedTrainLine {
  codigo: number;
  cor: string;
  situacao: string;
  status: TrainLineStatus;
  descricao?: string;
}

export const TRAIN_LINES: TrainLineData[] = [
  { code: 1, color: "Azul", cssColor: "#0066CC", company: "metro" },
  { code: 2, color: "Verde", cssColor: "#00AA33", company: "metro" },
  { code: 3, color: "Vermelha", cssColor: "#CC0000", company: "metro" },
  { code: 4, color: "Amarela", cssColor: "#FFDD00", company: "ccr" },
  { code: 5, color: "Lilás", cssColor: "#9933CC", company: "ccr" },
  { code: 6, color: "Laranja", cssColor: "#FF9900", company: "liauni" },
  { code: 7, color: "Rubi", cssColor: "#C41E3A", company: "tic" },
  { code: 8, color: "Diamante", cssColor: "#E8E8E8", company: "ccr" },
  { code: 9, color: "Esmeralda", cssColor: "#00A86B", company: "ccr" },
  { code: 10, color: "Turquesa", cssColor: "#40E0D0", company: "cptm" },
  { code: 11, color: "Coral", cssColor: "#FF7F50", company: "trivia" },
  { code: 12, color: "Safira", cssColor: "#0F52BA", company: "trivia" },
  { code: 13, color: "Jade", cssColor: "#00A36C", company: "trivia" },
  { code: 15, color: "Prata", cssColor: "#C0C0C0", company: "metro" },
  { code: 17, color: "Ouro", cssColor: "#917F57", company: "metro", normalSituations: ["diferenciada", "transitória"] },
];

export interface FailureSummary {
  /** São Paulo dates (YYYY-MM-DD), oldest first. */
  days: string[];
  lines: {
    lineCode: number;
    /** Share (0–1) of checks with an incident per day, aligned with `days`; null when unchecked. */
    byDay: (number | null)[];
    /** Same share per hour of the day (0–23), over the whole period. */
    byHour: (number | null)[];
  }[];
}
