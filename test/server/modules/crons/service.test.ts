import { afterAll, expect, mock, test } from "bun:test";

const real = { ...(await import("@server/db")) };
const writes: unknown[] = [];
const fakeDb = {
  select: () => ({
    from: () => ({ where: async () => [{ name: "a", enabled: false }, { name: "b", enabled: false }] }),
  }),
  insert: () => ({
    values: (v: unknown) => ({
      onConflictDoUpdate: async (c: unknown) => void writes.push([v, c]),
    }),
  }),
};
mock.module("@server/db", () => ({ db: fakeDb }));
afterAll(() => mock.module("@server/db", () => real));

const { CronSettingsService } = await import("@server/modules/crons/service");

test("disabledNames returns the names of the jobs switched off", async () => {
  expect(await CronSettingsService.disabledNames()).toEqual(new Set(["a", "b"]));
});

test("setEnabled upserts by job name", async () => {
  await CronSettingsService.setEnabled("a", true);
  expect(writes).toHaveLength(1);
  expect((writes[0] as [unknown, { set: unknown }])[0]).toEqual({ name: "a", enabled: true });
  expect((writes[0] as [unknown, { set: unknown }])[1].set).toEqual({ enabled: true });
});
