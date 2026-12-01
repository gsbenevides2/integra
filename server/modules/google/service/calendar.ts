import { type calendar_v3, google } from "googleapis";

import { GoogleAccountService } from "./accounts";

/**
 * Google's public "Holidays in Brazil" calendar. Events are all-day and carry the
 * holiday kind in `description` (e.g. "Feriado público", "Feriado regional (São Paulo)").
 */
export const BRAZILIAN_HOLIDAYS_CALENDAR_ID =
  "pt-br.brazilian#holiday@group.v.calendar.google.com";

export interface Calendar {
  email: string;
  primary: boolean;
  summary: string;
  calendarId: string;
}

/** Filters an advanced search accepts; every field is optional. */
export interface EventQuery {
  /** Free-text query, same syntax as the Google Calendar search box. */
  text?: string;
  /** Inclusive lower bound (ISO or YYYY-MM-DD). */
  timeMin?: string;
  /** Exclusive upper bound (ISO or YYYY-MM-DD). */
  timeMax?: string;
  location?: string;
  attendees?: string[];
  /** Max results, clamped to Google's page size. */
  maxResults?: number;
  /** Calendar id to restrict to; omit for every calendar. */
  calendarId?: string;
  /** Include events the user declined. Defaults to true. */
  includeDeclined?: boolean;
  orderBy?: "startTime" | "updated";
}

/** Fields a create/update writes; all optional except when creating. */
export interface EventInput {
  summary?: string;
  description?: string;
  location?: string;
  /** RFC3339 timestamp, or YYYY-MM-DD for an all-day event. */
  start?: string;
  end?: string;
  attendees?: string[];
  /** IANA zone used when start/end are naive; defaults to São Paulo. */
  timeZone?: string;
}

export interface CalendarEvent {
  id: string;
  summary: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  htmlLink: string;
  eventType: string;
  attendees: { email: string; responseStatus: string }[];
  conferenceUris: string[];
}

/** Google rejects a page over 2500; keep callers within a sane range. */
const MAX_RESULTS = 2500;

function clampResults(maxResults: number | undefined): number {
  if (maxResults === undefined) return 50;
  return Math.max(1, Math.min(MAX_RESULTS, Math.floor(maxResults)));
}

function uniqueByCalendar(calendars: Calendar[]): Calendar[] {
  const seen = new Set<string>();
  return calendars.filter((calendar) => {
    if (seen.has(calendar.calendarId)) return false;
    seen.add(calendar.calendarId);
    return true;
  });
}

function uniqueById(events: CalendarEvent[]): CalendarEvent[] {
  const seen = new Set<string>();
  return events.filter((event) => {
    if (!event.id || seen.has(event.id)) return false;
    seen.add(event.id);
    return true;
  });
}

/** Post-filters Google cannot express in the list call (location, attendees). */
function matchesFilters(
  event: calendar_v3.Schema$Event,
  query: EventQuery,
): boolean {
  if (query.location) {
    const needle = query.location.toLowerCase();
    if (!(event.location ?? "").toLowerCase().includes(needle)) return false;
  }
  if (query.attendees && query.attendees.length > 0) {
    const emails = new Set(
      (event.attendees ?? []).map((a) => a.email?.toLowerCase() ?? ""),
    );
    if (!query.attendees.every((a) => emails.has(a.toLowerCase()))) return false;
  }
  if (query.includeDeclined === false) {
    const me = (event.attendees ?? []).find((a) => a.self);
    if (me?.responseStatus === "declined") return false;
  }
  return true;
}

/** Google signals a missing event/calendar with 404 or 410. */
function isNotFound(error: unknown): boolean {
  const code = (error as { code?: number; response?: { status?: number } })
    ?.code ?? (error as { response?: { status?: number } })?.response?.status;
  return code === 404 || code === 410;
}

/** Maps the tool-facing input to the Google event body. */
function toEventBody(
  input: EventInput,
): calendar_v3.Schema$Event {
  const timeZone = input.timeZone ?? "America/Sao_Paulo";
  const toDate = (value: string) =>
    /^\d{4}-\d{2}-\d{2}$/.test(value) ? { date: value } : { dateTime: value, timeZone };
  const body: calendar_v3.Schema$Event = {};
  if (input.summary !== undefined) body.summary = input.summary;
  if (input.description !== undefined) body.description = input.description;
  if (input.location !== undefined) body.location = input.location;
  if (input.start !== undefined) body.start = toDate(input.start);
  if (input.end !== undefined) body.end = toDate(input.end);
  if (input.attendees !== undefined) {
    body.attendees = input.attendees.map((email) => ({ email }));
  }
  return body;
}

function formatEvent(e: calendar_v3.Schema$Event): CalendarEvent {
  return {
    id: e.id ?? "",
    summary: e.summary ?? "",
    description: e.description ?? "",
    // All-day events (e.g. holidays) expose `date` instead of `dateTime`.
    startDate: e.start?.dateTime ?? e.start?.date ?? "",
    endDate: e.end?.dateTime ?? e.end?.date ?? "",
    location: e.location ?? "",
    htmlLink: e.htmlLink ?? "",
    eventType: e.eventType ?? "default",
    attendees: (e.attendees ?? []).map((a) => ({
      email: a.email ?? "",
      responseStatus: a.responseStatus ?? "needsAction",
    })),
    conferenceUris: (e.conferenceData?.entryPoints ?? [])
      .map((entryPoint) => entryPoint.uri)
      .filter((uri): uri is string => Boolean(uri)),
  };
}

export abstract class CalendarService {
  protected constructor() {}

  static async listCalendars(): Promise<Calendar[]> {
    const clients = await GoogleAccountService.getAllClients();
    const calendars = await Promise.all(
      clients.map(async ({ email, authClient }) => {
        const calendar = google.calendar({ version: "v3", auth: authClient });
        const { data } = await calendar.calendarList.list();
        return (data.items ?? []).map((item) => ({
          email,
          primary: item.primary ?? false,
          summary: item.summary ?? "",
          calendarId: item.id ?? "",
        }));
      }),
    );
    return calendars.flat();
  }

  static async listEvents(
    calendarInfo: Calendar,
    startDate: string,
    endDate: string,
  ): Promise<CalendarEvent[]> {
    return CalendarService.searchEvents({
      calendarId: calendarInfo.calendarId,
      timeMin: startDate,
      timeMax: endDate,
      maxResults: 10,
      orderBy: "startTime",
      email: calendarInfo.email,
    });
  }

  /**
   * Resolves the calendar a write targets: the given id, or the primary calendar
   * of the first connected account.
   */
  static async primaryCalendar(calendarId?: string): Promise<Calendar> {
    if (calendarId) {
      const [match] = await CalendarService.calendarsById(calendarId);
      if (!match) throw new Error("No connected Google account");
      return match;
    }
    const calendars = await CalendarService.listCalendars();
    const primary = calendars.find((calendar) => calendar.primary);
    if (primary) return primary;
    const [first] = calendars;
    if (!first) throw new Error("No connected Google account");
    return first;
  }

  /**
   * Advanced search across one or every calendar. The single entry point for
   * `listEvents` too, so the query mapping lives in one place.
   */
  static async searchEvents(
    query: EventQuery & { email?: string },
  ): Promise<CalendarEvent[]> {
    const calendars = query.calendarId
      ? await CalendarService.calendarsById(query.calendarId, query.email)
      : uniqueByCalendar(await CalendarService.listCalendars());
    const events = (
      await Promise.all(
        calendars.map(async (calendarInfo) => {
          const { authClient } = await GoogleAccountService.getClient(
            calendarInfo.email,
          );
          const calendar = google.calendar({ version: "v3", auth: authClient });
          const { data } = await calendar.events.list({
            calendarId: calendarInfo.calendarId,
            q: query.text,
            timeMin: query.timeMin,
            timeMax: query.timeMax,
            maxResults: clampResults(query.maxResults),
            orderBy: query.orderBy ?? "startTime",
            singleEvents: true,
            showDeleted: false,
          });
          return (data.items ?? [])
            .filter((event) => matchesFilters(event, query))
            .map(formatEvent);
        }),
      )
    ).flat();
    return uniqueById(events).sort((a, b) =>
      a.startDate.localeCompare(b.startDate),
    );
  }

  /** Resolves the calendars a search should read: one id, or all visible. */
  private static async calendarsById(
    calendarId: string,
    email?: string,
  ): Promise<Calendar[]> {
    const all = await CalendarService.listCalendars();
    const matches = all.filter(
      (calendar) =>
        calendar.calendarId === calendarId &&
        (!email || calendar.email === email),
    );
    if (matches.length > 0) return uniqueByCalendar(matches);
    // A calendar id may be addressable even when it is not in calendarList
    // (e.g. a public calendar by id). Fall back to the first account that can
    // read it so a search by explicit id still works.
    const [first] = await GoogleAccountService.getAllClients();
    if (!first) throw new Error("No connected Google account");
    return [
      { email: first.email, primary: false, summary: calendarId, calendarId },
    ];
  }

  /** Creates an event and returns the stored version (with its id and link). */
  static async createEvent(
    calendarInfo: Calendar,
    input: EventInput,
  ): Promise<CalendarEvent> {
    if (!input.summary || !input.start || !input.end) {
      throw new Error("summary, start and end are required");
    }
    const { authClient } = await GoogleAccountService.getClient(
      calendarInfo.email,
    );
    const calendar = google.calendar({ version: "v3", auth: authClient });
    const { data } = await calendar.events.insert({
      calendarId: calendarInfo.calendarId,
      requestBody: toEventBody(input),
    });
    return formatEvent(data);
  }

  /**
   * Patches an event in place. Only the provided fields change; Google keeps the
   * rest. Returns the updated event, or null when the id does not exist.
   */
  static async updateEvent(
    calendarInfo: Calendar,
    eventId: string,
    input: EventInput,
  ): Promise<CalendarEvent | null> {
    const { authClient } = await GoogleAccountService.getClient(
      calendarInfo.email,
    );
    const calendar = google.calendar({ version: "v3", auth: authClient });
    try {
      const { data } = await calendar.events.patch({
        calendarId: calendarInfo.calendarId,
        eventId,
        requestBody: toEventBody(input),
      });
      return formatEvent(data);
    } catch (error) {
      if (isNotFound(error)) return null;
      throw error;
    }
  }

  /** Deletes an event. False when the id does not exist. */
  static async deleteEvent(
    calendarInfo: Calendar,
    eventId: string,
  ): Promise<boolean> {
    const { authClient } = await GoogleAccountService.getClient(
      calendarInfo.email,
    );
    const calendar = google.calendar({ version: "v3", auth: authClient });
    try {
      await calendar.events.delete({
        calendarId: calendarInfo.calendarId,
        eventId,
      });
      return true;
    } catch (error) {
      if (isNotFound(error)) return false;
      throw error;
    }
  }

  /**
   * Reads events from Google's public Brazilian holiday calendar using the first
   * connected account. Callers get raw events so they can decide which holiday
   * kinds matter to them (national vs. regional vs. observance).
   */
  static async listHolidayEvents(
    startDate: string,
    endDate: string,
  ): Promise<CalendarEvent[]> {
    const [client] = await GoogleAccountService.getAllClients();
    if (!client) throw new Error("No connected Google account");
    const calendar = google.calendar({ version: "v3", auth: client.authClient });
    const { data } = await calendar.events.list({
      calendarId: BRAZILIAN_HOLIDAYS_CALENDAR_ID,
      timeMin: startDate,
      timeMax: endDate,
      maxResults: 50,
      orderBy: "startTime",
      singleEvents: true,
    });
    return (data.items ?? []).map(formatEvent);
  }
}
