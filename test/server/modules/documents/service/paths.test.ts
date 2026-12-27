import {
  assertFileName,
  documentRoots,
  isInside,
  shellQuote,
} from "@server/modules/documents/service/paths";

import { expect, test } from "bun:test";

test("documentRoots requires at least one absolute path", () => {
  expect(documentRoots("/srv/docs/:relative:/mnt/x/../y")).toEqual(["/srv/docs", "/mnt/y"]);
  expect(() => documentRoots("")).toThrow("DOCUMENTS_ROOTS");
  const saved = process.env.DOCUMENTS_ROOTS;
  delete process.env.DOCUMENTS_ROOTS;
  expect(() => documentRoots()).toThrow("DOCUMENTS_ROOTS");
  if (saved !== undefined) process.env.DOCUMENTS_ROOTS = saved;
});

test("isInside does not accept siblings with the same prefix", () => {
  expect(isInside("/srv/docs", "/srv/docs")).toBe(true);
  expect(isInside("/srv/docs/a", "/srv/docs")).toBe(true);
  expect(isInside("/srv/docs-old/a", "/srv/docs")).toBe(false);
  expect(isInside("/etc", "/")).toBe(true);
});

test("assertFileName", () => {
  expect(assertFileName("a b.pdf")).toBe("a b.pdf");
  for (const name of ["", ".", "..", "a/b", "../x", "a\nb"]) expect(() => assertFileName(name)).toThrow("inválido");
});

test("shellQuote escapes single quotes", () => {
  expect(shellQuote("a'; rm -rf /")).toBe(`'a'\\''; rm -rf /'`);
});
