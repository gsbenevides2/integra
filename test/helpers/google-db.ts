import { mock } from "bun:test";

// createGoogleDb() registers a fake `@server/db` (chainable, awaitable). Call restoreDb() in afterAll.
//
// One call per test file: each gets its own `state`, so two files mocking "@server/db" at once
// (bun runs files concurrently by default) never clobber each other's queued result — they used
// to share one module-level `state` here, a real flaky-test cause.
process.env.DATABASE_URL ??= "postgres://u:p@localhost:5432/d";
const real = { ...(await import("@server/db")) };

export function createGoogleDb() {
  const state: { result: unknown; ops: { op: string; args: unknown[] }[] } = { result: [], ops: [] };
  const chain: any = new Proxy(
    {},
    {
      get(_t, prop: string) {
        if (prop === "then") return (res: (v: unknown) => void) => res(state.result);
        return (...args: unknown[]) => (state.ops.push({ op: prop, args }), chain);
      },
    },
  );
  const installDb = () => mock.module("@server/db", () => ({ db: chain }));
  const restoreDb = () => mock.module("@server/db", () => real);
  return { state, installDb, restoreDb };
}
