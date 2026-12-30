import { chmodSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterAll, expect, test } from "bun:test";

// A fake journalctl answers in whatever order the test asks for.
const bin = mkdtempSync(join(tmpdir(), "journal-"));
writeFileSync(
  join(bin, "journalctl"),
  `#!/bin/sh
case "$*" in *--field*) echo sshd; exit ;; esac
for t in $ORDER; do echo "{\\"__REALTIME_TIMESTAMP\\":\\"$t\\"}"; done
`,
);
chmodSync(join(bin, "journalctl"), 0o755);
afterAll(() => rmSync(bin, { recursive: true, force: true }));

function stamps(order: string): string[] {
  const run = Bun.spawnSync(["python3", "server/modules/server/host/read.py", "logs", btoa("{}")], {
    env: { PATH: `${bin}:${process.env.PATH}`, ORDER: order },
  });
  const { entries } = JSON.parse(run.stdout.toString()) as { entries: { __REALTIME_TIMESTAMP: string }[] };
  return entries.map((e) => e.__REALTIME_TIMESTAMP);
}

test("log entries are always oldest first, so the last one is the cursor", () => {
  expect(stamps("1 2 3")).toEqual(["1", "2", "3"]);
  // --grep answers newest first
  expect(stamps("3 2 1")).toEqual(["1", "2", "3"]);
  expect(stamps("")).toEqual([]);
});
