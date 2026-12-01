import { authz } from "@server/shared/authz";

import Elysia, { status } from "elysia";

import {
  eventBody,
  eventQuery,
  gmailAccountQuery,
  gmailModifyBody,
  gmailQuery,
  gmailSendBody,
  oauthCallbackQuery,
  scopeConsentQuery,
} from "./model";
import { GoogleAccountService } from "./service/accounts";
import { CalendarService } from "./service/calendar";
import { GmailService } from "./service/gmail";
import type { ScopeGroup } from "./service/scopes";

export const googleRoutes = new Elysia({
  prefix: "/api/google",
  detail: {
    tags: ["Google"],
  },
})
  .use(authz)
  .get(
    "/oauth/start",
    ({ request }) =>
      new Response(null, {
        status: 307,
        headers: { Location: GoogleAccountService.getAuthUrl(request.url) },
      }),
    {
      detail: {
        summary: "Start Google OAuth",
        description: "Redirects to Google's consent screen to link an account.",
      },
    },
  )
  .get(
    "/oauth/callback",
    async ({ request, query }) => {
      const redirectTo = new URL("/", request.url);
      if (!query.code) {
        redirectTo.searchParams.set("googleAccountError", "missing_code");
        return new Response(null, {
          status: 307,
          headers: { Location: redirectTo.toString() },
        });
      }
      try {
        await GoogleAccountService.processCode(query.code, request.url);
        redirectTo.searchParams.set("googleAccountAdded", "1");
      } catch (error) {
        redirectTo.searchParams.set(
          "googleAccountError",
          error instanceof Error ? error.message : String(error),
        );
      }
      return new Response(null, {
        status: 307,
        headers: { Location: redirectTo.toString() },
      });
    },
    {
      detail: {
        summary: "Google OAuth Callback",
        description: "Exchanges the OAuth code and links the Google account.",
      },
      query: oauthCallbackQuery,
    },
  )
  .get(
    "/oauth/scope",
    ({ request, query }) => {
      const group = query.group as ScopeGroup;
      return new Response(null, {
        status: 307,
        headers: {
          Location: GoogleAccountService.getScopeAuthUrl(request.url, group),
        },
      });
    },
    {
      detail: {
        summary: "Re-consent Google Scope",
        description:
          "Redirects to Google to grant one missing capability (incremental consent) without re-linking the account.",
      },
      query: scopeConsentQuery,
    },
  )
  .get(
    "/accounts",
    async () => ({
      accounts: await GoogleAccountService.listAccountsWithScopes(),
    }),
    {
      detail: {
        summary: "List Google Accounts",
        description:
          "Lists linked Google accounts with their granted scopes and the capabilities still missing consent.",
      },
    },
  )
  .delete(
    "/accounts/:email",
    async ({ params }) => {
      const deleted = await GoogleAccountService.deleteAccount(params.email);
      if (!deleted) return status(404, { error: "Account not found" });
      return { ok: true };
    },
    {
      detail: {
        summary: "Delete Google Account",
        description: "Unlinks a Google account.",
      },
    },
  )
  .get(
    "/calendar/events",
    async ({ query }) => ({
      events: await CalendarService.searchEvents({
        text: query.text,
        timeMin: query.timeMin,
        timeMax: query.timeMax,
        location: query.location,
        attendees: query.attendees,
        maxResults: query.maxResults,
        calendarId: query.calendarId,
        includeDeclined: query.includeDeclined,
        orderBy: query.orderBy,
      }),
    }),
    {
      detail: {
        summary: "Search Calendar Events",
        description:
          "Advanced search across the linked Google calendars (text, date range, location, attendees).",
      },
      query: eventQuery,
    },
  )
  .post(
    "/calendar/events",
    async ({ body }) => {
      const calendar = await CalendarService.primaryCalendar(body.calendarId);
      return CalendarService.createEvent(calendar, body);
    },
    {
      detail: {
        summary: "Create Calendar Event",
        description: "Creates an event on the primary (or a given) calendar.",
      },
      body: eventBody,
    },
  )
  .patch(
    "/calendar/events/:id",
    async ({ params, body }) => {
      const calendar = await CalendarService.primaryCalendar(body.calendarId);
      const updated = await CalendarService.updateEvent(
        calendar,
        params.id,
        body,
      );
      if (!updated) return status(404, { error: "Event not found" });
      return updated;
    },
    {
      detail: {
        summary: "Update Calendar Event",
        description: "Patches an event; only the sent fields change.",
      },
      body: eventBody,
    },
  )
  .delete(
    "/calendar/events/:id",
    async ({ params, query }) => {
      const calendar = await CalendarService.primaryCalendar(query.calendarId);
      const deleted = await CalendarService.deleteEvent(calendar, params.id);
      if (!deleted) return status(404, { error: "Event not found" });
      return { ok: true };
    },
    {
      detail: {
        summary: "Delete Calendar Event",
        description: "Deletes an event from a calendar.",
      },
    },
  )
  .get(
    "/gmail/messages",
    async ({ query }) => ({
      messages: await GmailService.search(
        query.email,
        query.q,
        query.maxResults,
      ),
    }),
    {
      detail: {
        summary: "Search Gmail Messages",
        description: "Searches a mailbox with Gmail query syntax.",
      },
      query: gmailQuery,
    },
  )
  .get(
    "/gmail/messages/:id",
    async ({ params, query }) =>
      GmailService.getFull(query.email, params.id),
    {
      detail: {
        summary: "Read Gmail Message",
        description: "Returns one message with its plain-text body.",
      },
      query: gmailAccountQuery,
    },
  )
  .patch(
    "/gmail/messages/:id",
    async ({ params, body }) => {
      await GmailService.modifyLabels(
        body.email,
        params.id,
        body.add ?? [],
        body.remove ?? [],
      );
      return { ok: true };
    },
    {
      detail: {
        summary: "Modify Gmail Message",
        description: "Adds and/or removes labels on a message.",
      },
      body: gmailModifyBody,
    },
  )
  .delete(
    "/gmail/messages/:id",
    async ({ params, query }) => {
      await GmailService.trash(query.email, params.id);
      return { ok: true };
    },
    {
      detail: {
        summary: "Trash Gmail Message",
        description: "Moves a message to the trash.",
      },
      query: gmailAccountQuery,
    },
  )
  .post(
    "/gmail/send",
    async ({ body }) => ({
      id: await GmailService.send(body.email, {
        to: body.to,
        subject: body.subject,
        body: body.body,
        cc: body.cc,
        bcc: body.bcc,
        replyToMessageId: body.replyToMessageId,
      }),
    }),
    {
      detail: {
        summary: "Send Gmail Message",
        description: "Sends a message, optionally as a threaded reply.",
      },
      body: gmailSendBody,
    },
  )
  .get(
    "/gmail/labels",
    async ({ query }) => ({ labels: await GmailService.listLabels(query.email) }),
    {
      detail: {
        summary: "List Gmail Labels",
        description: "Lists the labels of a mailbox.",
      },
      query: gmailAccountQuery,
    },
  );
