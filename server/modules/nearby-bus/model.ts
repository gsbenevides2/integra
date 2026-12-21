export const NEARBY_BUS_LINES = ["381", "215"] as const;
export const RADIUS_M = 600;
/** "Ponto 12" (km 59,5 oeste, in front of Pena): wins whenever it is among the nearby stops. */
export const PREFERRED_STOP = { lat: -23.639141, lng: -46.322004, radiusM: 30 };
export const STALE_MS = 5 * 60_000;
export const DEFAULT_SPEED_KMH = 20;
export const MAX_ARRIVALS = 3;

export interface PortalStop {
  latitude: number;
  longitude: number;
  endereco: string;
}

export interface PortalRoute {
  sentido: "ida" | "volta";
  destino: string;
  encode: string;
  pontos: PortalStop[];
  horariosdiasuteis: string;
  horariossabados: string;
  horariosdomingosferiados: string;
  /** Today's timetable. Some lines (e.g. 381) send only this and leave the three day tables blank. */
  horarios?: string;
}

export interface PortalVehicle {
  prefixo: string;
  sentidoLinha: "ida" | "volta";
  latitude: number;
  longitude: number;
  dataUltimaTransmissao: number;
  dentroRota: boolean;
}

export interface PortalLine {
  codigo: string;
  /** Fare in reais, e.g. 6.35. */
  tarifa?: number;
  /** Operating company, e.g. "NEXTMOBILIDADE". */
  consorcio?: string;
  velocidadeMedia: number;
  veiculos: PortalVehicle[];
  rotas: PortalRoute[];
}

export interface Arrival {
  source: "live" | "schedule";
  /** Minutes until the bus reaches the stop (live) or until the departure (schedule). */
  etaMin: number;
  vehicle?: string;
  /** Vehicle position, live only. */
  lat?: number;
  lng?: number;
  /** Departure time (HH:MM) from the route origin, schedule only. */
  time?: string;
}

export interface NearbyStop {
  line: string;
  direction: "ida" | "volta";
  destination: string;
  /** Where the line ends on the other side, e.g. "SUZANO (BARUEL)" (the "ida" destination). */
  otherEnd: string;
  address: string;
  lat: number;
  lng: number;
  /** Google encoded polyline of the whole route, for the map. */
  path: string;
  distanceM: number;
  /** True at the route origin: the schedule is the departure from this very stop. */
  terminal: boolean;
  arrivals: Arrival[];
}

export type DayType = "weekday" | "saturday" | "sunday";

/** An EMTU line code as the portal takes it ("381", "030", "287"). */
export const LINE_CODE = /^[A-Za-z0-9]{1,8}$/;

export interface LineOverview {
  line: string;
  /** Fare in reais, null when unknown. */
  fare: number | null;
  operator: string | null;
  /** Average speed the portal reports for the line, km/h (0 when unknown). */
  avgSpeedKmh: number;
  fleet: {
    /** Buses in service: on route and transmitted within `STALE_MS`. */
    active: number;
    offRoute: number;
    /** On route but silent for more than `STALE_MS`. */
    stale: number;
  };
  /** Which of the schedule tables applies today (holidays use the weekday one). */
  today: DayType;
  /** Buses in service (the `active` ones), for the map. */
  vehicles: { id: string; direction: "ida" | "volta"; lat: number; lng: number }[];
  routes: {
    direction: "ida" | "volta";
    destination: string;
    /** Google encoded polyline of the route, for the map. */
    path: string;
    schedule: Record<DayType, string[]>;
    /** Next departure today (HH:MM), null after the last one. */
    next: string | null;
  }[];
}

/** Every EMTU line, from the official EMTU app's line list (public, no credential). */
export const CATALOG_URL = "https://www.emtu.sp.gov.br/servicos/webser2.asp?serv=linhas";

export interface CatalogLine {
  code: string;
  origin: string;
  destination: string;
}
