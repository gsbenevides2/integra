import { afterEach, describe, expect, spyOn, test } from "bun:test";
import { afterAll } from "bun:test";
import { google } from "googleapis";

import { createGoogleDb } from "../../../../helpers/google-db";
const { installDb, restoreDb } = createGoogleDb();
installDb();
import { chatJson } from "@server/modules/google/service/openrouter";

const { GoogleAccountService } = await import("@server/modules/google/service/accounts");
const { CalendarService, BRAZILIAN_HOLIDAYS_CALENDAR_ID } = await import("@server/modules/google/service/calendar");
const { GmailService } = await import("@server/modules/google/service/gmail");
afterAll(restoreDb);

import { z } from "zod";

const auth = { fake: true } as any;
const spies: { mockRestore(): void }[] = [];
const track = <T extends { mockRestore(): void }>(s: T) => (spies.push(s), s);
afterEach(() => spies.splice(0).forEach((s) => s.mockRestore()));
const b64 = (s: string) => Buffer.from(s).toString("base64");

describe("CalendarService", () => {
  test("listCalendars", async () => {
    track(spyOn(GoogleAccountService, "getAllClients").mockResolvedValue([{ email: "a", authClient: auth }] as any));
    track(spyOn(google, "calendar").mockReturnValue({
      calendarList: { list: async () => ({ data: { items: [{ primary: true, summary: "S", id: "i" }, {}] } }) },
    } as any));
    expect(await CalendarService.listCalendars()).toEqual([
      { email: "a", primary: true, summary: "S", calendarId: "i" },
      { email: "a", primary: false, summary: "", calendarId: "" },
    ]);
    track(spyOn(google, "calendar").mockReturnValue({ calendarList: { list: async () => ({ data: {} }) } } as any));
    expect(await CalendarService.listCalendars()).toEqual([]);
  });
  test("listEvents formats full and empty events", async () => {
    track(spyOn(GoogleAccountService, "getClient").mockResolvedValue({ email: "a", authClient: auth, scopes: [] }));
    track(
      spyOn(CalendarService, "listCalendars").mockResolvedValue([
        { email: "a", primary: true, summary: "", calendarId: "c" },
      ]),
    );
    const list = async () => ({
      data: {
        items: [
          {
            id: "1", summary: "s", description: "d", start: { dateTime: "S" }, end: { dateTime: "E" },
            location: "l", htmlLink: "h", eventType: "t",
            attendees: [{ email: "x", responseStatus: "accepted" }, {}],
            conferenceData: { entryPoints: [{ uri: "u" }, {}] },
          },
          {},
        ],
      },
    });
    track(spyOn(google, "calendar").mockReturnValue({ events: { list } } as any));
    const ev = await CalendarService.listEvents({ email: "a", primary: true, summary: "", calendarId: "c" }, "s", "e");
    expect(ev).toHaveLength(1);
    expect(ev[0]).toMatchObject({ id: "1", startDate: "S", attendees: [{ email: "x", responseStatus: "accepted" }, { email: "", responseStatus: "needsAction" }], conferenceUris: ["u"] });
    track(spyOn(google, "calendar").mockReturnValue({ events: { list: async () => ({ data: {} }) } } as any));
    expect(await CalendarService.listEvents({ email: "a", primary: true, summary: "", calendarId: "c" }, "s", "e")).toEqual([]);
  });
  test("listHolidayEvents reads the Brazilian calendar with all-day dates", async () => {
    track(spyOn(GoogleAccountService, "getAllClients").mockResolvedValue([{ email: "a", authClient: auth }] as any));
    let seen: any;
    track(spyOn(google, "calendar").mockReturnValue({
      events: {
        list: async (params: any) => {
          seen = params;
          return { data: { items: [{ id: "h", summary: "Natal", description: "Feriado público", start: { date: "2026-12-25" }, end: { date: "2026-12-26" } }] } };
        },
      },
    } as any));
    const events = await CalendarService.listHolidayEvents("s", "e");
    expect(seen.calendarId).toBe(BRAZILIAN_HOLIDAYS_CALENDAR_ID);
    expect(events[0]).toMatchObject({ id: "h", startDate: "2026-12-25", endDate: "2026-12-26" });

    track(spyOn(GoogleAccountService, "getAllClients").mockResolvedValue([]));
    await expect(CalendarService.listHolidayEvents("s", "e")).rejects.toThrow("No connected Google account");
  });
});

describe("GmailService", () => {
  const setup = (users: any) => {
    track(spyOn(GoogleAccountService, "getClient").mockResolvedValue({ email: "a", authClient: auth, scopes: [] }));
    track(spyOn(google, "gmail").mockReturnValue({ users } as any));
  };
  test("search", async () => {
    setup({
      messages: {
        list: async () => ({ data: { messages: [{ id: "1" }, {}] } }),
        get: async () => ({ data: { id: "1", labelIds: ["UNREAD"], payload: { headers: [{ name: "From", value: "f" }, { name: "Subject", value: "s" }] } } }),
      },
    });
    expect(await GmailService.search("a", "q")).toEqual([{ id: "1", from: "f", subject: "s", isUnread: true }]);
    setup({ messages: { list: async () => ({ data: {} }), get: async () => ({}) } });
    expect(await GmailService.search("a", "q", 1)).toEqual([]);
  });
  test("getFull body variants", async () => {
    const get = (data: any) => setup({ messages: { get: async () => ({ data }) } });
    get({ payload: { body: { data: b64("hi") } } });
    expect(await GmailService.getFull("a", "1")).toEqual({ id: "", from: "", subject: "", isUnread: false, body: "hi" });
    get({ payload: { parts: [{ mimeType: "image/png" }, { mimeType: "text/plain", body: { data: b64("part") } }] } });
    expect((await GmailService.getFull("a", "1")).body).toBe("part");
    get({ payload: { parts: [{ mimeType: "text/html", body: {} }] } });
    expect((await GmailService.getFull("a", "1")).body).toBe("");
    get({});
    expect((await GmailService.getFull("a", "1")).body).toBe("");
  });
  test("labels", async () => {
    const modify = async () => ({});
    setup({ labels: { list: async () => ({ data: { labels: [{ name: "x", id: "9" }] } }) }, messages: { modify } });
    expect(await GmailService.findLabelId("a", "x")).toBe("9");
    expect(await GmailService.findLabelId("a", "y")).toBeNull();
    setup({ labels: { list: async () => ({ data: {} }) }, messages: { modify } });
    expect(await GmailService.findLabelId("a", "y")).toBeNull();
    await GmailService.addLabel("a", "1", "L");
  });
  test("listPdfAttachments", async () => {
    setup({
      messages: {
        get: async () => ({
          data: {
            payload: {
              headers: [{ name: "Subject", value: "Sub" }],
              parts: [{ mimeType: "application/pdf", body: { attachmentId: "A" } }, { mimeType: "application/pdf", body: {} }, { mimeType: "text/plain" }],
            },
          },
        }),
      },
    });
    expect(await GmailService.listPdfAttachments("a", "1")).toEqual({ subject: "Sub", attachmentIds: ["A"] });
    setup({ messages: { get: async () => ({ data: {} }) } });
    expect(await GmailService.listPdfAttachments("a", "1")).toEqual({ subject: "Sem Assunto", attachmentIds: [] });
  });
  test("listAttachments walks nested parts", async () => {
    setup({
      messages: {
        get: async () => ({
          data: {
            internalDate: String(Date.UTC(2026, 11, 21)),
            payload: {
              headers: [{ name: "Subject", value: "Sub" }],
              parts: [{ parts: [{ filename: "a.pdf", body: { attachmentId: "A", size: 3 } }] }, { filename: "b", body: { attachmentId: "B" } }, { filename: "inline", body: {} }],
            },
          },
        }),
      },
    });
    expect(await GmailService.listAttachments("a", "1")).toEqual({
      subject: "Sub",
      date: "2026-12-21",
      attachments: [{ attachmentId: "A", filename: "a.pdf", size: 3 }, { attachmentId: "B", filename: "b", size: 0 }],
    });
    setup({ messages: { get: async () => ({ data: {} }) } });
    expect(await GmailService.listAttachments("a", "1")).toEqual({ subject: "Sem Assunto", date: "", attachments: [] });
  });

  test("trash, batchDelete, getAttachment", async () => {
    const calls: string[] = [];
    let data: any = { data: Buffer.from("pdf").toString("base64url") };
    setup({
      messages: {
        trash: async () => void calls.push("trash"),
        batchDelete: async () => void calls.push("del"),
        attachments: { get: async () => ({ data }) },
      },
    });
    await GmailService.trash("a", "1");
    await GmailService.batchDelete("a", ["1"]);
    expect(calls).toEqual(["trash", "del"]);
    expect((await GmailService.getAttachment("a", "1", "A")).toString()).toBe("pdf");
    data = {};
    await expect(GmailService.getAttachment("a", "1", "A")).rejects.toThrow("no data");
  });

  test("listLabels, modifyLabels, setRead, moveToInbox", async () => {
    const calls: any[] = [];
    setup({
      labels: { list: async () => ({ data: { labels: [{ id: "INBOX", name: "Inbox" }, { name: "no-id" }] } }) },
      messages: {
        modify: async (args: any) => void calls.push(args),
      },
    });
    expect(await GmailService.listLabels("a")).toEqual([{ id: "INBOX", name: "Inbox" }]);
    await GmailService.modifyLabels("a", "1", ["X"], ["Y"]);
    await GmailService.setRead("a", "1", true);
    await GmailService.setRead("a", "1", false);
    await GmailService.moveToInbox("a", "1");
    expect(calls.map((c) => c.requestBody)).toEqual([
      { addLabelIds: ["X"], removeLabelIds: ["Y"] },
      { addLabelIds: [], removeLabelIds: ["UNREAD"] },
      { addLabelIds: ["UNREAD"], removeLabelIds: [] },
      { addLabelIds: ["INBOX"], removeLabelIds: [] },
    ]);
  });

  test("send builds a raw message and threads a reply", async () => {
    const sent: any[] = [];
    setup({
      messages: {
        get: async () => ({ data: { threadId: "t1", payload: { headers: [{ name: "Message-ID", value: "<m1>" }] } } }),
        send: async (args: any) => {
          sent.push(args.requestBody);
          return { data: { id: "new" } };
        },
      },
    });
    expect(await GmailService.send("a", { to: ["x@y"], subject: "Olá", body: "oi" })).toBe("new");
    const raw = Buffer.from(sent[0].raw, "base64url").toString("utf-8");
    expect(raw).toContain("To: x@y");
    expect(raw).toContain("Subject: =?UTF-8?B?");
    expect(sent[0].threadId).toBeUndefined();

    await GmailService.send("a", {
      to: ["x@y"], cc: ["c@y"], bcc: ["b@y"], subject: "Re", body: "ok", replyToMessageId: "1",
    });
    const replyRaw = Buffer.from(sent[1].raw, "base64url").toString("utf-8");
    expect(replyRaw).toContain("Cc: c@y");
    expect(replyRaw).toContain("Bcc: b@y");
    expect(replyRaw).toContain("In-Reply-To: <m1>");
    expect(sent[1].threadId).toBe("t1");
  });
});

describe("CalendarService search and writes", () => {
  const cal = { email: "a", primary: true, summary: "", calendarId: "c" };
  const ev = (id: string, over: any = {}) => ({
    id, summary: id, start: { dateTime: `2026-01-0${id}T10:00:00Z` }, end: { dateTime: `2026-01-0${id}T11:00:00Z` },
    ...over,
  });

  test("primaryCalendar picks the given id, else primary, else first", async () => {
    track(spyOn(CalendarService, "listCalendars").mockResolvedValue([cal, { ...cal, primary: false, calendarId: "d" }]));
    expect((await CalendarService.primaryCalendar()).calendarId).toBe("c");
    expect((await CalendarService.primaryCalendar("d")).calendarId).toBe("d");

    track(spyOn(CalendarService, "listCalendars").mockResolvedValue([{ ...cal, primary: false }]));
    expect((await CalendarService.primaryCalendar()).calendarId).toBe("c");

    track(spyOn(CalendarService, "listCalendars").mockResolvedValue([]));
    await expect(CalendarService.primaryCalendar()).rejects.toThrow("No connected Google account");
  });

  test("calendarsById falls back to the first account for an unknown id", async () => {
    track(spyOn(CalendarService, "listCalendars").mockResolvedValue([]));
    track(spyOn(GoogleAccountService, "getAllClients").mockResolvedValue([{ email: "a", authClient: auth }] as any));
    track(spyOn(GoogleAccountService, "getClient").mockResolvedValue({ email: "a", authClient: auth } as any));
    let seen: any;
    track(spyOn(google, "calendar").mockReturnValue({ events: { list: async (p: any) => (seen = p, { data: { items: [] } }) } } as any));
    expect(await CalendarService.searchEvents({ calendarId: "pub" })).toEqual([]);
    expect(seen.calendarId).toBe("pub");

    track(spyOn(GoogleAccountService, "getAllClients").mockResolvedValue([]));
    await expect(CalendarService.searchEvents({ calendarId: "pub" })).rejects.toThrow("No connected Google account");
  });

  test("searchEvents applies location, attendee and declined filters and sorts", async () => {
    track(spyOn(CalendarService, "listCalendars").mockResolvedValue([cal, { ...cal, calendarId: "c" }]));
    track(spyOn(GoogleAccountService, "getClient").mockResolvedValue({ email: "a", authClient: auth } as any));
    track(spyOn(google, "calendar").mockReturnValue({
      events: {
        list: async () => ({
          data: {
            items: [
              ev("2", { location: "Sala 1", attendees: [{ email: "x@y", responseStatus: "accepted" }] }),
              ev("1", { location: "Outro", attendees: [{ email: "x@y", responseStatus: "declined", self: true }] }),
            ],
          },
        }),
      },
    } as any));
    const all = await CalendarService.searchEvents({});
    expect(all.map((e) => e.id)).toEqual(["1", "2"]);
    expect(await CalendarService.searchEvents({ location: "sala" })).toHaveLength(1);
    expect(await CalendarService.searchEvents({ attendees: ["x@y"] })).toHaveLength(2);
    expect(await CalendarService.searchEvents({ includeDeclined: false })).toHaveLength(1);
    expect(await CalendarService.searchEvents({ attendees: ["nope@y"] })).toHaveLength(0);
  });

  test("createEvent requires summary/start/end and maps all-day and attendees", async () => {
    track(spyOn(GoogleAccountService, "getClient").mockResolvedValue({ email: "a", authClient: auth } as any));
    let body: any;
    track(spyOn(google, "calendar").mockReturnValue({ events: { insert: async (p: any) => (body = p.requestBody, { data: ev("9") }) } } as any));
    await expect(CalendarService.createEvent(cal, {})).rejects.toThrow("required");
    const created = await CalendarService.createEvent(cal, {
      summary: "Feriado", start: "2026-12-25", end: "2026-12-26", attendees: ["x@y"], description: "d", location: "l",
    });
    expect(created.id).toBe("9");
    expect(body.start).toEqual({ date: "2026-12-25" });
    expect(body.attendees).toEqual([{ email: "x@y" }]);
    expect(body.timeZone).toBeUndefined();
  });

  test("updateEvent patches and maps 404 to null; deleteEvent maps 404 to false", async () => {
    track(spyOn(GoogleAccountService, "getClient").mockResolvedValue({ email: "a", authClient: auth } as any));
    track(spyOn(google, "calendar").mockReturnValue({
      events: {
        patch: async () => ({ data: ev("1", { summary: "novo" }) }),
        delete: async () => ({}),
      },
    } as any));
    expect((await CalendarService.updateEvent(cal, "1", { summary: "novo" }))?.summary).toBe("novo");
    expect(await CalendarService.deleteEvent(cal, "1")).toBe(true);

    const notFound = Object.assign(new Error("nf"), { code: 404 });
    track(spyOn(google, "calendar").mockReturnValue({
      events: { patch: async () => { throw notFound; }, delete: async () => { throw Object.assign(new Error("gone"), { response: { status: 410 } }); } },
    } as any));
    expect(await CalendarService.updateEvent(cal, "1", {})).toBeNull();
    expect(await CalendarService.deleteEvent(cal, "1")).toBe(false);

    track(spyOn(google, "calendar").mockReturnValue({ events: { patch: async () => { throw new Error("boom"); }, delete: async () => { throw new Error("boom"); } } } as any));
    await expect(CalendarService.updateEvent(cal, "1", {})).rejects.toThrow("boom");
    await expect(CalendarService.deleteEvent(cal, "1")).rejects.toThrow("boom");
  });
});

describe("chatJson", () => {
  const schema = z.object({ a: z.number() });
  const saved = process.env.OPEN_ROUTER_API_KEY;
  afterEach(() => {
    process.env.OPEN_ROUTER_API_KEY = saved;
  });
  test("success, http error, empty content", async () => {
    process.env.OPEN_ROUTER_API_KEY = "k";
    const f = track(spyOn(globalThis, "fetch") as any);
    f.mockResolvedValue(new Response(JSON.stringify({ choices: [{ message: { content: '{"a":1}' } }] })));
    expect(await chatJson("sys", "user", schema, "n")).toEqual({ a: 1 });
    expect(f.mock.calls[0][1].headers.Authorization).toBe("Bearer k");
    f.mockResolvedValue(new Response("bad", { status: 500 }));
    await expect(chatJson("s", "u", schema, "n")).rejects.toThrow("500 bad");
    f.mockResolvedValue(new Response(JSON.stringify({})));
    await expect(chatJson("s", "u", schema, "n")).rejects.toThrow("no content");
  });
});

test("abstract service classes are constructible at runtime (covers implicit ctors)", () => {
  for (const C of [CalendarService, GmailService, GoogleAccountService]) expect(new (C as any)()).toBeInstanceOf(C);
});
