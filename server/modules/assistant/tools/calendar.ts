import { type Calendar, CalendarService } from "@server/modules/google/service/calendar";

import { z } from "zod";

import { guardedTool, type ToolContext } from "./guard";

/** São Paulo has had no DST since 2019, so its offset is fixed. */
const SAO_PAULO_OFFSET = "-03:00";
const DAY_MS = 24 * 60 * 60 * 1000;

/** The YYYY-MM-DD of `date` in São Paulo. */
export function saoPauloDate(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
  }).format(date);
}

export function resolveDay(day: string, now = new Date()): string {
  if (day === "hoje") return saoPauloDate(now);
  if (day === "amanha") return saoPauloDate(new Date(now.getTime() + DAY_MS));
  return day;
}

/** Keeps the first item for each key, in order. */
function uniqueBy<T>(items: T[], key: (item: T) => string): T[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const k = key(item);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/**
 * Runs a write on the given calendar, or on each account's primary one until the
 * event is found there (a falsy result means it is not).
 */
async function onEventCalendar<T>(
  calendarId: string | undefined,
  write: (calendar: Calendar) => Promise<T>,
): Promise<T> {
  if (calendarId) return write(await CalendarService.primaryCalendar(calendarId));
  const primaries = (await CalendarService.listCalendars()).filter((c) => c.primary);
  if (primaries.length === 0) return write(await CalendarService.primaryCalendar());
  let result!: T;
  for (const calendar of primaries) {
    result = await write(calendar);
    if (result) break;
  }
  return result;
}

const LIST_ACCOUNTS = "GET /api/google/accounts";
const SEARCH_EVENTS = "GET /api/google/calendar/events";
const CREATE_EVENT = "POST /api/google/calendar/events";
const UPDATE_EVENT = "PATCH /api/google/calendar/events/:id";
const DELETE_EVENT = "DELETE /api/google/calendar/events/:id";

/** How a calendar event is shown back to the model and to the user. */
function toView(event: {
  id: string;
  summary: string;
  startDate: string;
  endDate: string;
  location: string;
  attendees: { email: string }[];
}) {
  return {
    id: event.id,
    titulo: event.summary,
    inicio: event.startDate,
    fim: event.endDate,
    local: event.location || undefined,
    participantes: event.attendees.map((a) => a.email).filter(Boolean),
  };
}

/** Resolves a spoken day range to an absolute window for the search. */
function resolveRange(input: {
  de?: string;
  ate?: string;
  dia?: "hoje" | "amanha" | string;
}) {
  if (input.dia) {
    const date = resolveDay(input.dia);
    return {
      timeMin: `${date}T00:00:00${SAO_PAULO_OFFSET}`,
      timeMax: `${date}T23:59:59${SAO_PAULO_OFFSET}`,
    };
  }
  const bound = (value: string | undefined, fallbackTime: string) => {
    if (!value) return undefined;
    if (value.includes("T")) return value;
    return `${resolveDay(value)}${fallbackTime}`;
  };
  return {
    timeMin: bound(input.de, `T00:00:00${SAO_PAULO_OFFSET}`),
    timeMax: bound(input.ate, `T23:59:59${SAO_PAULO_OFFSET}`),
  };
}

export function calendarTools(ctx: ToolContext) {
  return [
    guardedTool(ctx, {
      name: "agenda",
      description:
        "Compromissos da agenda do Google (todas as contas conectadas) em um dia.",
      routeKeys: [LIST_ACCOUNTS],
      inputSchema: z.object({
        dia: z
          .union([
            z.enum(["hoje", "amanha"]),
            z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
          ])
          .describe('"hoje", "amanha" ou uma data YYYY-MM-DD'),
      }),
      execute: async ({ dia }) => {
        const date = resolveDay(dia);
        const start = `${date}T00:00:00${SAO_PAULO_OFFSET}`;
        const end = `${date}T23:59:59${SAO_PAULO_OFFSET}`;
        // The same shared calendar shows up under every account that sees it.
        const calendars = uniqueBy(
          await CalendarService.listCalendars(),
          (c) => c.calendarId,
        );
        const events = (
          await Promise.all(
            calendars.map((c) => CalendarService.listEvents(c, start, end)),
          )
        ).flat();
        return {
          data: date,
          eventos: uniqueBy(events, (e) => e.id)
            .sort((a, b) => a.startDate.localeCompare(b.startDate))
            .map((e) => ({
              titulo: e.summary,
              inicio: e.startDate,
              fim: e.endDate,
              local: e.location || undefined,
            })),
        };
      },
      summarize: (_input, output) =>
        `Consultou a agenda (${output.eventos.length} eventos)`,
    }),

    guardedTool(ctx, {
      name: "buscar_eventos",
      description:
        "Busca avançada de eventos no Google Calendar: por texto, período, local e participantes, em todas as contas.",
      routeKeys: [SEARCH_EVENTS],
      inputSchema: z.object({
        texto: z
          .string()
          .optional()
          .describe("Texto livre (mesma sintaxe da busca do Google Calendar)"),
        de: z
          .string()
          .optional()
          .describe(
            'Início do período: "hoje", "amanha", YYYY-MM-DD ou timestamp ISO',
          ),
        ate: z
          .string()
          .optional()
          .describe(
            'Fim do período: "hoje", "amanha", YYYY-MM-DD ou timestamp ISO',
          ),
        dia: z
          .string()
          .optional()
          .describe(
            'Atalho para um único dia: "hoje", "amanha" ou YYYY-MM-DD (ignora de/ate)',
          ),
        local: z
          .string()
          .optional()
          .describe("Trecho do local do evento"),
        participantes: z
          .array(z.string())
          .optional()
          .describe("Só eventos com todos esses e-mails como convidados"),
        limite: z
          .number()
          .int()
          .min(1)
          .max(2500)
          .optional()
          .describe("Máximo de eventos por calendário (padrão 50)"),
      }),
      execute: async ({ texto, local, participantes, limite, ...range }) => {
        const { timeMin, timeMax } = resolveRange(range);
        const events = await CalendarService.searchEvents({
          text: texto,
          location: local,
          attendees: participantes,
          maxResults: limite,
          timeMin,
          timeMax,
        });
        return { eventos: events.map(toView) };
      },
      summarize: (_input, output) =>
        `Buscou eventos (${output.eventos.length} encontrados)`,
    }),

    guardedTool(ctx, {
      name: "criar_evento",
      description: "Cria um evento no Google Calendar.",
      routeKeys: [CREATE_EVENT],
      write: true,
      inputSchema: z.object({
        titulo: z.string().min(1).describe("Título do evento"),
        inicio: z
          .string()
          .describe("Início: timestamp ISO ou YYYY-MM-DD (dia inteiro)"),
        fim: z
          .string()
          .optional()
          .describe(
            "Fim: timestamp ISO ou YYYY-MM-DD. Se omitido em evento de dia inteiro, usa o dia seguinte",
          ),
        descricao: z.string().optional(),
        local: z.string().optional(),
        participantes: z
          .array(z.string())
          .optional()
          .describe("E-mails dos convidados"),
        fuso: z
          .string()
          .optional()
          .describe("Fuso IANA (padrão America/Sao_Paulo)"),
        calendario: z
          .string()
          .optional()
          .describe("Id do calendário ou e-mail da conta (padrão: principal da primeira)"),
      }),
      execute: async (input) => {
        const calendar = await CalendarService.primaryCalendar(input.calendario);
        const start = input.inicio;
        // An all-day event needs an exclusive end; default it to the day after.
        const end = input.fim ?? allDayNextDay(start);
        const event = await CalendarService.createEvent(calendar, {
          summary: input.titulo,
          description: input.descricao,
          location: input.local,
          attendees: input.participantes,
          timeZone: input.fuso,
          start,
          end,
        });
        return { evento: toView(event) };
      },
      summarize: (input) => `Criou o evento "${input.titulo}"`,
    }),

    guardedTool(ctx, {
      name: "editar_evento",
      description:
        "Edita um evento existente do Google Calendar; só os campos informados mudam.",
      routeKeys: [UPDATE_EVENT],
      write: true,
      inputSchema: z.object({
        id: z.string().describe("Id do evento (use buscar_eventos)"),
        titulo: z.string().optional(),
        inicio: z.string().optional(),
        fim: z.string().optional(),
        descricao: z.string().optional(),
        local: z.string().optional(),
        participantes: z.array(z.string()).optional(),
        calendario: z.string().optional(),
      }),
      execute: async (input) => {
        const event = await onEventCalendar(input.calendario, (calendar) =>
          CalendarService.updateEvent(calendar, input.id, {
            summary: input.titulo,
            description: input.descricao,
            location: input.local,
            attendees: input.participantes,
            start: input.inicio,
            end: input.fim,
          }),
        );
        if (!event) {
          return { error: `Evento "${input.id}" não encontrado.` };
        }
        return { evento: toView(event) };
      },
      summarize: (input) => `Editou o evento ${input.id}`,
    }),

    guardedTool(ctx, {
      name: "remover_evento",
      description: "Remove um evento do Google Calendar.",
      routeKeys: [DELETE_EVENT],
      write: true,
      inputSchema: z.object({
        id: z.string().describe("Id do evento (use buscar_eventos)"),
        calendario: z.string().optional(),
      }),
      execute: async ({ id, calendario }) => {
        const deleted = await onEventCalendar(calendario, (calendar) => CalendarService.deleteEvent(calendar, id));
        if (!deleted) return { error: `Evento "${id}" não encontrado.` };
        return { removido: id };
      },
      summarize: (input) => `Removeu o evento ${input.id}`,
    }),
  ];
}

/** All-day events need an exclusive end; default to the day after `start`. */
function allDayNextDay(start: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start)) return start;
  const next = new Date(`${start}T12:00:00${SAO_PAULO_OFFSET}`);
  next.setUTCDate(next.getUTCDate() + 1);
  return saoPauloDate(next);
}
