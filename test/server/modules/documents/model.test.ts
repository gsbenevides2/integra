import { previewType } from "@server/modules/documents/model";

import { expect, test } from "bun:test";

test("previewType never serves HTML, SVG or unknown types inline", () => {
  expect(previewType("a.PDF")?.kind).toBe("pdf");
  expect(previewType("notes.md")).toEqual({ kind: "text", contentType: "text/plain; charset=utf-8" });
  for (const name of ["a.html", "a.svg", "a.exe", "pdf", "a.constructor"]) {
    expect(previewType(name)).toBeNull();
  }
});
