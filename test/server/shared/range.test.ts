import { parseRange } from "@server/shared/range";

import { expect, test } from "bun:test";

test("parseRange", () => {
  expect(parseRange(null, 10)).toBeNull();
  expect(parseRange("bytes=-", 10)).toBeNull();
  expect(parseRange("items=0-1", 10)).toBeNull();
  expect(parseRange("bytes=2-", 10)).toEqual({ start: 2, end: 9 });
  expect(parseRange("bytes=2-50", 10)).toEqual({ start: 2, end: 9 });
  expect(parseRange("bytes=-3", 10)).toEqual({ start: 7, end: 9 });
  expect(parseRange("bytes=10-", 10)).toBe("unsatisfiable");
  expect(parseRange("bytes=0-", 0)).toBe("unsatisfiable");
});
