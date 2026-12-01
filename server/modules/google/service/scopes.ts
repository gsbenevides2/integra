/**
 * Catalogue of the OAuth scopes the Integra asks Google for, grouped by the
 * capability they unlock. Keeping them named (instead of a flat array) is what
 * lets the assistant tell the user *which* feature is missing consent and ask
 * for an incremental re-consent instead of re-linking the whole account.
 */
export const GOOGLE_SCOPES = {
  /** Read the account email; every link needs it. */
  email: "https://www.googleapis.com/auth/userinfo.email",
  /** Read calendars and events, including the private ones. */
  calendarReadonly: "https://www.googleapis.com/auth/calendar.readonly",
  /** Create, edit and delete calendar events. */
  calendarWrite: "https://www.googleapis.com/auth/calendar.events",
  /** Read Gmail messages and labels. */
  gmailReadonly: "https://www.googleapis.com/auth/gmail.readonly",
  /** Apply/remove labels and move messages (trash). */
  gmailModify: "https://www.googleapis.com/auth/gmail.modify",
  /** Send messages on the user's behalf. */
  gmailSend: "https://www.googleapis.com/auth/gmail.send",
} as const;

export type GoogleScope = (typeof GOOGLE_SCOPES)[keyof typeof GOOGLE_SCOPES];

/**
 * Scopes a capability needs. Google grants scopes individually, so a linked
 * account may hold some of these and not others; a feature checks the group it
 * needs, not the whole catalogue.
 */
export const SCOPE_GROUPS = {
  calendarRead: [GOOGLE_SCOPES.calendarReadonly],
  calendarWrite: [GOOGLE_SCOPES.calendarWrite],
  gmailRead: [GOOGLE_SCOPES.gmailReadonly],
  gmailModify: [GOOGLE_SCOPES.gmailModify],
  gmailSend: [GOOGLE_SCOPES.gmailSend],
} satisfies Record<string, readonly GoogleScope[]>;

export type ScopeGroup = keyof typeof SCOPE_GROUPS;

/** Every scope a fresh link asks for (the union of all groups, deduplicated). */
export const ALL_SCOPES: GoogleScope[] = [
  GOOGLE_SCOPES.email,
  ...new Set(Object.values(SCOPE_GROUPS).flat()),
];

/** Parses the space-separated `scope` Google returns/stores into a list. */
export function parseScopes(scope: string | null | undefined): GoogleScope[] {
  return (scope ?? "").split(/\s+/).filter(Boolean) as GoogleScope[];
}

/** The scopes in `required` that `granted` is still missing. */
export function missingScopes(
  granted: readonly string[],
  required: readonly GoogleScope[],
): GoogleScope[] {
  const held = new Set(granted);
  return required.filter((scope) => !held.has(scope));
}

/** True when `granted` covers every scope in the group. */
export function hasScopeGroup(
  granted: readonly string[],
  group: ScopeGroup,
): boolean {
  return missingScopes(granted, SCOPE_GROUPS[group]).length === 0;
}
