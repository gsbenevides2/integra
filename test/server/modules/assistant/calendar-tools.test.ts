import * as authz from "@server/shared/authz";

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  spyOn,
  test,
} from "bun:test";

import { makeContext, runTool } from "./helpers";

const { calendarTools, resolveDay, saoPauloDate } = await import(
  "@server/modules/assistant/tools/calendar"
);
const { CalendarService } = await import(
  "@server/modules/google/service/calendar"
);

const spies: { mockRestore: () => void }[] = [];
const spy = (obj: object, key: string): any => {
  const s = spyOn(obj as never, key as never);
  spies.push(s);
  return s;
};

const cal = { email: "a", primary: true, summary: "A", calendarId: "a" };
const event = (id: string, startDate: string, over: Record<string, unknown> = {}) => ({
  id,
  summary: id,
  description: "",
  startDate,
  endDate: startDate,
  location: "",
  htmlLink: "",
  eventType: "default",
  attendees: [],
  conferenceUris: [],
  ...over,
});

beforeEach(() => spy(authz, "hasRouteGrant").mockResolvedValue(true));
afterEach(() => spies.splice(0).forEach((s) => s.mockRestore()));

describe("calendar tools", () => {
  test("resolveDay / saoPauloDate", () => {
    const now = new Date("2026-10-11T12:00:00Z");
    expect(saoPauloDate(now)).toBe("2026-10-11");
    expect(resolveDay("hoje", now)).toBe("2026-10-11");
    expect(resolveDay("amanha", now)).toBe("2026-10-12");
    expect(resolveDay("2026-12-25", now)).toBe("2026-12-25");
  });

  test("agenda merges calendars and sorts by start", async () => {
    spy(CalendarService, "listCalendars").mockResolvedValue([
      cal,
      { ...cal, email: "b" },
    ]);
    const listEvents = spy(CalendarService, "listEvents").mockResolvedValue([
      event("b", "2026-12-25T15:00:00-03:00", { location: "Casa" }),
      event("a", "2026-12-25T09:00:00-03:00"),
    ]);
    const ctx = makeContext();
    const result = await runTool(calendarTools(ctx), "agenda", { dia: "2026-12-25" });
    expect(listEvents).toHaveBeenCalledTimes(1);
    expect(result).toEqual({
      data: "2026-12-25",
      eventos: [
        { titulo: "a", inicio: "2026-12-25T09:00:00-03:00", fim: "2026-12-25T09:00:00-03:00", local: undefined },
        { titulo: "b", inicio: "2026-12-25T15:00:00-03:00", fim: "2026-12-25T15:00:00-03:00", local: "Casa" },
      ],
    });
    expect(ctx.actions[0]?.summary).toBe("Consultou a agenda (2 eventos)");
  });

  test("buscar_eventos resolves ranges and passes filters", async () => {
    const search = spy(CalendarService, "searchEvents").mockResolvedValue([
      event("e1", "2026-12-25T10:00:00-03:00", { attendees: [{ email: "x@y", responseStatus: "accepted" }] }),
    ]);
    const ctx = makeContext();
    const tools = calendarTools(ctx);
    const result = await runTool(tools, "buscar_eventos", {
      texto: "almoço",
      dia: "2026-12-25",
      local: "Sala",
      participantes: ["x@y"],
      limite: 5,
    });
    expect(search).toHaveBeenCalledWith({
      text: "almoço",
      location: "Sala",
      attendees: ["x@y"],
      maxResults: 5,
      timeMin: "2026-12-25T00:00:00-03:00",
      timeMax: "2026-12-25T23:59:59-03:00",
    });
    expect(result).toEqual({
      eventos: [
        { id: "e1", titulo: "e1", inicio: "2026-12-25T10:00:00-03:00", fim: "2026-12-25T10:00:00-03:00", local: undefined, participantes: ["x@y"] },
      ],
    });
    expect(ctx.actions[0]?.summary).toBe("Buscou eventos (1 encontrados)");

    await runTool(tools, "buscar_eventos", { de: "2026-12-01", ate: "2026-12-31T23:00:00-03:00" });
    expect(search).toHaveBeenLastCalledWith(
      expect.objectContaining({
        timeMin: "2026-12-01T00:00:00-03:00",
        timeMax: "2026-12-31T23:00:00-03:00",
      }),
    );
  });

  test("criar_evento writes, defaulting the all-day end to the next day", async () => {
    spy(CalendarService, "primaryCalendar").mockResolvedValue(cal);
    const create = spy(CalendarService, "createEvent").mockResolvedValue(
      event("new", "2026-12-25"),
    );
    const ctx = makeContext();
    const result = await runTool(calendarTools(ctx), "criar_evento", {
      titulo: "Natal",
      inicio: "2026-12-25",
      participantes: ["x@y"],
      local: "Casa",
      descricao: "jantar",
      fuso: "America/Sao_Paulo",
    });
    expect(create).toHaveBeenCalledWith(cal, {
      summary: "Natal",
      description: "jantar",
      location: "Casa",
      attendees: ["x@y"],
      timeZone: "America/Sao_Paulo",
      start: "2026-12-25",
      end: "2026-12-26",
    });
    expect(result).toMatchObject({ evento: { id: "new" } });
    expect(ctx.actions[0]?.summary).toBe('Criou o evento "Natal"');

    // An explicit end is passed through untouched.
    await runTool(calendarTools(ctx), "criar_evento", {
      titulo: "Reunião",
      inicio: "2026-12-25T10:00:00-03:00",
      fim: "2026-12-25T11:00:00-03:00",
    });
    expect(create).toHaveBeenLastCalledWith(cal, {
      summary: "Reunião",
      description: undefined,
      location: undefined,
      attendees: undefined,
      timeZone: undefined,
      start: "2026-12-25T10:00:00-03:00",
      end: "2026-12-25T11:00:00-03:00",
    });
  });

  test("editar_evento patches and reports a missing id", async () => {
    spy(CalendarService, "listCalendars").mockResolvedValue([cal]);
    spy(CalendarService, "primaryCalendar").mockResolvedValue(cal);
    const update = spy(CalendarService, "updateEvent").mockResolvedValue(
      event("e1", "2026-12-25T10:00:00-03:00"),
    );
    const ctx = makeContext();
    const tools = calendarTools(ctx);
    expect(await runTool(tools, "editar_evento", { id: "e1", titulo: "Novo" })).toMatchObject({
      evento: { id: "e1" },
    });
    expect(update).toHaveBeenCalledWith(cal, "e1", {
      summary: "Novo",
      description: undefined,
      location: undefined,
      attendees: undefined,
      start: undefined,
      end: undefined,
    });
    update.mockResolvedValue(null);
    expect(await runTool(tools, "editar_evento", { id: "e1" })).toHaveProperty("error");
  });

  test("remover_evento deletes and reports a missing id", async () => {
    spy(CalendarService, "listCalendars").mockResolvedValue([cal]);
    spy(CalendarService, "primaryCalendar").mockResolvedValue(cal);
    const remove = spy(CalendarService, "deleteEvent").mockResolvedValue(true);
    const ctx = makeContext();
    const tools = calendarTools(ctx);
    expect(await runTool(tools, "remover_evento", { id: "e1" })).toEqual({ removido: "e1" });
    expect(ctx.actions[0]?.summary).toBe("Removeu o evento e1");
    remove.mockResolvedValue(false);
    expect(await runTool(tools, "remover_evento", { id: "e1" })).toHaveProperty("error");
  });

  test("editing without a calendar looks in every account's primary one", async () => {
    const other = { email: "b", primary: true, summary: "B", calendarId: "b" };
    spy(CalendarService, "listCalendars").mockResolvedValue([cal, other]);
    const remove = spy(CalendarService, "deleteEvent").mockImplementation(
      async (calendar: { email: string }) => calendar.email === "b",
    );
    const tools = calendarTools(makeContext());
    expect(await runTool(tools, "remover_evento", { id: "e1" })).toEqual({ removido: "e1" });
    expect(remove).toHaveBeenCalledTimes(2);
  });
});
