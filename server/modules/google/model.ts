import { z } from "zod";

import { SCOPE_GROUPS } from "./service/scopes";

export const oauthCallbackQuery = z.object({
  code: z.string().optional().meta({
    title: "Code",
    description: "OAuth authorization code returned by Google",
    example: "4/0AY0e-g6...",
  }),
});

export const scopeConsentQuery = z.object({
  group: z.enum(Object.keys(SCOPE_GROUPS) as [string, ...string[]]).meta({
    title: "Capability",
    description: "Which capability group to request consent for",
    example: "gmailModify",
  }),
});

const isoTimestamp = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)?)?$/)
  .meta({
    title: "Timestamp",
    description: "RFC3339 timestamp or YYYY-MM-DD for an all-day event",
    example: "2026-12-25T15:00:00-03:00",
  });

export const eventQuery = z.object({
  text: z.string().optional().meta({
    title: "Text",
    description: "Free-text query (Google Calendar search syntax)",
    example: "almoço",
  }),
  timeMin: isoTimestamp.optional().meta({
    title: "From",
    description: "Inclusive lower bound",
  }),
  timeMax: isoTimestamp.optional().meta({
    title: "To",
    description: "Exclusive upper bound",
  }),
  location: z.string().optional().meta({
    title: "Location",
    description: "Substring matched against the event location",
  }),
  attendees: z
    .union([z.string(), z.array(z.string())])
    .transform((value) => (Array.isArray(value) ? value : [value]))
    .optional()
    .meta({
      title: "Attendees",
      description: "Only events attended by all of these emails",
    }),
  maxResults: z.coerce.number().int().min(1).max(2500).optional().meta({
    title: "Max results",
    description: "Maximum events per calendar",
    example: 50,
  }),
  calendarId: z.string().optional().meta({
    title: "Calendar",
    description: "Restrict to one calendar id",
  }),
  includeDeclined: z
    .enum(["true", "false"])
    .transform((value) => value === "true")
    .optional()
    .meta({
      title: "Include declined",
      description: "Include events the user declined (default true)",
    }),
  orderBy: z.enum(["startTime", "updated"]).optional().meta({
    title: "Order by",
  }),
});

export const eventBody = z.object({
  summary: z.string().min(1).optional().meta({
    title: "Title",
    description: "Event title (required to create)",
    example: "Almoço",
  }),
  description: z.string().optional().meta({ title: "Description" }),
  location: z.string().optional().meta({ title: "Location" }),
  start: isoTimestamp.optional().meta({
    title: "Start",
    description: "RFC3339 timestamp, or YYYY-MM-DD for all-day",
  }),
  end: isoTimestamp.optional().meta({
    title: "End",
    description: "RFC3339 timestamp, or YYYY-MM-DD for all-day",
  }),
  attendees: z.array(z.string().email()).optional().meta({
    title: "Attendees",
    description: "Guest emails",
  }),
  timeZone: z.string().optional().meta({
    title: "Time zone",
    description: "IANA zone for naive start/end (default America/Sao_Paulo)",
    example: "America/Sao_Paulo",
  }),
  calendarId: z.string().optional().meta({
    title: "Calendar",
    description: "Calendar id to write to (default: primary)",
  }),
});

export const messageParams = z.object({
  id: z.string().meta({
    title: "Message id",
    description: "Gmail message id",
  }),
});

export const gmailQuery = z.object({
  email: z.string().email().meta({
    title: "Account",
    description: "Linked Google account to read from",
  }),
  q: z.string().meta({
    title: "Query",
    description: "Gmail search query",
    example: "is:unread",
  }),
  maxResults: z.coerce.number().int().min(1).max(500).optional().meta({
    title: "Max results",
    example: 20,
  }),
});

export const gmailAccountQuery = z.object({
  email: z.string().email().meta({
    title: "Account",
    description: "Linked Google account",
  }),
});

export const gmailModifyBody = z.object({
  email: z.string().email().meta({ title: "Account" }),
  add: z.array(z.string()).optional().meta({ title: "Add label ids" }),
  remove: z.array(z.string()).optional().meta({ title: "Remove label ids" }),
});

export const gmailSendBody = z.object({
  email: z.string().email().meta({
    title: "Account",
    description: "Which linked Google account sends the message",
  }),
  to: z.array(z.string().email()).min(1).meta({ title: "To" }),
  subject: z.string().meta({ title: "Subject" }),
  body: z.string().meta({ title: "Body", description: "Plain-text body" }),
  cc: z.array(z.string().email()).optional().meta({ title: "Cc" }),
  bcc: z.array(z.string().email()).optional().meta({ title: "Bcc" }),
  replyToMessageId: z.string().optional().meta({
    title: "Reply to",
    description: "Message id to thread the reply under",
  }),
});
