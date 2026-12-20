import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { builtAssets } from "@server/builtAssets";

import { expect, test } from "bun:test";

test("without a prebuilt frontend it adds nothing", async () => {
  const app = await builtAssets(false, "does-not-matter");
  const res = await app.handle(new Request("http://localhost/app.js"));
  expect(res.status).toBe(404);
});

test("with one, the built files are served from the given folder", async () => {
  const dir = mkdtempSync(join(tmpdir(), "integra-built-"));
  mkdirSync(join(dir, "assets"));
  writeFileSync(join(dir, "assets/app.js"), "console.log('built')");
  try {
    const app = await builtAssets(true, dir);
    const res = await app.handle(new Request("http://localhost/assets/app.js"));
    expect(res.status).toBe(200);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
