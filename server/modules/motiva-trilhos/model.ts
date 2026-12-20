export const APIM_HOST = "https://apim-appsitemobilidade-prd-brazilsouth-001.azure-api.net";

export interface CommuteLeg {
  id: string;
  label: string;
  line: "4" | "9";
  trip: "to-work" | "to-home";
  concessionaire: "VQ" | "VM";
  track: "4" | "9";
  station: string;
  /** Matches the `direction` field of the next-train response for this leg. */
  direction: string;
}

/** Home → work: Luz (Amarela) to Pinheiros, then Pinheiros (Esmeralda) to Morumbi. Reverse coming home. */
export const COMMUTE_LEGS: CommuteLeg[] = [
  {
    id: "luz-pinheiros", label: "Luz → Pinheiros", line: "4", trip: "to-work",
    concessionaire: "VQ", track: "4", station: "LUZ", direction: "Vila Sônia Profa. Elisabeth Tenreiro",
  },
  {
    id: "pinheiros-morumbi", label: "Pinheiros → Morumbi", line: "9", trip: "to-work",
    concessionaire: "VM", track: "9", station: "PIN", direction: "Varginha",
  },
  {
    id: "morumbi-pinheiros", label: "Morumbi → Pinheiros", line: "9", trip: "to-home",
    concessionaire: "VM", track: "9", station: "MRB", direction: "Osasco",
  },
  {
    id: "pinheiros-luz", label: "Pinheiros → Luz", line: "4", trip: "to-home",
    concessionaire: "VQ", track: "4", station: "PIH", direction: "Luz",
  },
];

export interface NextTrainEntry {
  direction: string;
  /** ISO timestamp, or "" when the line isn't operating right now. */
  expectedArrivalTime: string;
}

export interface LegStatus {
  id: string;
  label: string;
  line: "4" | "9";
  trip: "to-work" | "to-home";
  /** Minutes until arrival, undefined when the line has no data (e.g. outside operating hours). */
  etaMin?: number;
}

/** Lines the Motiva app has station detail for (`lines/ccr-line/{lineId}`). */
export const CCR_LINE_IDS = ["CCRVQ-L4", "CCRVM5e17-L5", "CCRVM8e9-L8", "CCRVM8e9-L9"] as const;

export interface CcrLineResponse {
  id: string;
  name: string;
  number: number;
  /** e.g. "16 Paradas - 34min". */
  subtitle?: string;
  rgbColor?: string;
  tariff?: { value?: string };
  stations: {
    id: string;
    name: string;
    nextTrainCode?: string;
    connections?: { lineName: string; lineNumber?: number }[];
  }[];
}

export interface MotivaLine {
  id: string;
  number: number;
  name: string;
  color: string | null;
  /** e.g. "16 paradas · 34 min". */
  summary: string | null;
  /** e.g. "R$ 5,40 - valor unitário*". */
  tariff: string | null;
  /** In line order. `code` is the first platform's next-train code ("VQ-4-LUZ-1"), null when the
   * app has no forecast for the station (all of line 5). */
  stations: {
    id: string;
    name: string;
    code: string | null;
    /** Other rail lines (`line` set), bus terminals, bike lanes... */
    connections: { line: number | null; name: string }[];
  }[];
}

/** Next train at each station of a line, towards either end. Undefined = no forecast. */
export interface LineDepartures {
  stations: { id: string; toFirst?: number; toLast?: number }[];
}

export interface MotivaAlert {
  title: string | null;
  message: string | null;
}
