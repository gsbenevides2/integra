import {
  ALL_SCOPES,
  GOOGLE_SCOPES,
  hasScopeGroup,
  missingScopes,
  parseScopes,
  SCOPE_GROUPS,
} from "@server/modules/google/service/scopes";

import { describe, expect, test } from "bun:test";

describe("google scopes", () => {
  test("ALL_SCOPES deduplicates and includes every group", () => {
    expect(ALL_SCOPES).toContain(GOOGLE_SCOPES.email);
    expect(ALL_SCOPES).toContain(GOOGLE_SCOPES.calendarReadonly);
    expect(ALL_SCOPES).toContain(GOOGLE_SCOPES.gmailSend);
    expect(new Set(ALL_SCOPES).size).toBe(ALL_SCOPES.length);
  });

  test("parseScopes splits the space-separated column", () => {
    expect(parseScopes(null)).toEqual([]);
    expect(parseScopes("")).toEqual([]);
    expect(parseScopes("a b  c") as string[]).toEqual(["a", "b", "c"]);
  });

  test("missingScopes returns only what is not held", () => {
    expect(
      missingScopes([GOOGLE_SCOPES.gmailReadonly], SCOPE_GROUPS.gmailModify),
    ).toEqual([GOOGLE_SCOPES.gmailModify]);
    expect(missingScopes(ALL_SCOPES, SCOPE_GROUPS.gmailSend)).toEqual([]);
  });

  test("hasScopeGroup requires the whole group", () => {
    expect(hasScopeGroup(ALL_SCOPES, "calendarWrite")).toBe(true);
    expect(hasScopeGroup([GOOGLE_SCOPES.calendarReadonly], "calendarWrite")).toBe(
      false,
    );
  });
});
