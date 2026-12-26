import { afterEach, describe, expect, spyOn, test } from "bun:test";
import { afterAll } from "bun:test";

import { installTestAuthz } from "../../../helpers/auth";
import { createGoogleDb } from "../../../helpers/google-db";
const { installDb, restoreDb } = createGoogleDb();
installDb();
const restoreAuthz = await installTestAuthz();
import { oauthCallbackQuery } from "@server/modules/google/model";

const { googleRoutes } = await import("@server/modules/google/index");
const { GoogleAccountService } = await import("@server/modules/google/service/accounts");
const { CalendarService } = await import("@server/modules/google/service/calendar");
const { GmailService } = await import("@server/modules/google/service/gmail");
afterAll(() => {
  restoreAuthz();
  restoreDb();
});

const req = (path: string, method = "GET") => googleRoutes.handle(new Request(`http://localhost${path}`, { method }));
const spies: { mockRestore(): void }[] = [];
afterEach(() => spies.splice(0).forEach((s) => s.mockRestore()));

describe("googleRoutes", () => {
  test("model", () => {
    expect(oauthCallbackQuery.parse({}).code).toBeUndefined();
  });
  test("oauth start redirects", async () => {
    spies.push(spyOn(GoogleAccountService, "getAuthUrl").mockReturnValue("http://g/auth"));
    const res = await req("/api/google/oauth/start");
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe("http://g/auth");
  });
  test("callback: missing code, success, error (Error and non-Error)", async () => {
    let res = await req("/api/google/oauth/callback");
    expect(res.headers.get("location")).toContain("googleAccountError=missing_code");
    const s = spyOn(GoogleAccountService, "processCode");
    spies.push(s);
    s.mockResolvedValue("a@b");
    res = await req("/api/google/oauth/callback?code=c");
    expect(res.headers.get("location")).toContain("googleAccountAdded=1");
    s.mockRejectedValue(new Error("boom"));
    res = await req("/api/google/oauth/callback?code=c");
    expect(res.headers.get("location")).toContain("googleAccountError=boom");
    s.mockRejectedValue("str");
    res = await req("/api/google/oauth/callback?code=c");
    expect(res.headers.get("location")).toContain("googleAccountError=str");
  });
  test("accounts list and delete", async () => {
    spies.push(
      spyOn(GoogleAccountService, "listAccountsWithScopes").mockResolvedValue([
        { email: "a", scopes: [], missingGroups: [] },
      ]),
    );
    expect(await (await req("/api/google/accounts")).json()).toEqual({
      accounts: [{ email: "a", scopes: [], missingGroups: [] }],
    });
    const d = spyOn(GoogleAccountService, "deleteAccount");
    spies.push(d);
    d.mockResolvedValue(true);
    expect(await (await req("/api/google/accounts/a", "DELETE")).json()).toEqual({ ok: true });
    d.mockResolvedValue(false);
    expect((await req("/api/google/accounts/a", "DELETE")).status).toBe(404);
  });

  test("scope consent redirects with the group's scopes", async () => {
    spies.push(
      spyOn(GoogleAccountService, "getScopeAuthUrl").mockReturnValue(
        "http://g/scope",
      ),
    );
    const res = await req("/api/google/oauth/scope?group=gmailSend");
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe("http://g/scope");
  });

  test("calendar events search, create, patch and delete", async () => {
    const calendar = { email: "a", primary: true, summary: "", calendarId: "c" };
    spies.push(
      spyOn(CalendarService, "searchEvents").mockResolvedValue([]),
      spyOn(CalendarService, "primaryCalendar").mockResolvedValue(calendar),
      spyOn(CalendarService, "createEvent").mockResolvedValue({
        id: "1", summary: "s", description: "", startDate: "S", endDate: "E",
        location: "", htmlLink: "", eventType: "default", attendees: [], conferenceUris: [],
      }),
    );
    expect(await (await req("/api/google/calendar/events?text=x&maxResults=5")).json()).toEqual({ events: [] });

    const post = new Request("http://localhost/api/google/calendar/events", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ summary: "s", start: "2026-01-01", end: "2026-01-02" }),
    });
    expect((await (await googleRoutes.handle(post)).json()).id).toBe("1");

    const patch = spyOn(CalendarService, "updateEvent");
    spies.push(patch);
    patch.mockResolvedValue({
      id: "1", summary: "s", description: "", startDate: "S", endDate: "E",
      location: "", htmlLink: "", eventType: "default", attendees: [], conferenceUris: [],
    });
    const patched = await googleRoutes.handle(
      new Request("http://localhost/api/google/calendar/events/1", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ summary: "novo" }),
      }),
    );
    expect((await patched.json()).id).toBe("1");
    patch.mockResolvedValue(null);
    const missing = await googleRoutes.handle(
      new Request("http://localhost/api/google/calendar/events/1", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ summary: "x" }),
      }),
    );
    expect(missing.status).toBe(404);

    const del = spyOn(CalendarService, "deleteEvent");
    spies.push(del);
    del.mockResolvedValue(true);
    expect(await (await req("/api/google/calendar/events/1", "DELETE")).json()).toEqual({ ok: true });
    del.mockResolvedValue(false);
    expect((await req("/api/google/calendar/events/1", "DELETE")).status).toBe(404);
  });

  test("gmail search, read, modify, trash, send and labels", async () => {
    spies.push(
      spyOn(GmailService, "search").mockResolvedValue([]),
      spyOn(GmailService, "getFull").mockResolvedValue({ id: "1", from: "f", subject: "s", isUnread: false, body: "b" }),
      spyOn(GmailService, "modifyLabels").mockResolvedValue(undefined),
      spyOn(GmailService, "trash").mockResolvedValue(undefined),
      spyOn(GmailService, "send").mockResolvedValue("new"),
      spyOn(GmailService, "listLabels").mockResolvedValue([{ id: "INBOX", name: "Inbox" }]),
    );
    expect(await (await req("/api/google/gmail/messages?email=a@x.com&q=q")).json()).toEqual({ messages: [] });
    expect((await (await req("/api/google/gmail/messages/1?email=a@x.com")).json()).body).toBe("b");

    const modify = await googleRoutes.handle(
      new Request("http://localhost/api/google/gmail/messages/1", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: "a@x.com", add: ["X"], remove: ["Y"] }),
      }),
    );
    expect(await modify.json()).toEqual({ ok: true });
    expect(await (await req("/api/google/gmail/messages/1?email=a@x.com", "DELETE")).json()).toEqual({ ok: true });

    const send = await googleRoutes.handle(
      new Request("http://localhost/api/google/gmail/send", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: "a@x.com", to: ["x@y.com"], subject: "s", body: "b" }),
      }),
    );
    expect(await send.json()).toEqual({ id: "new" });
    expect(await (await req("/api/google/gmail/labels?email=a@x.com")).json()).toEqual({
      labels: [{ id: "INBOX", name: "Inbox" }],
    });
  });
});
