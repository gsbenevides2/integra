import { afterAll, describe, expect, mock, test } from "bun:test";

import { installTestAuthz } from "../../../helpers/auth";

const realSettings = { ...(await import("@server/modules/crons/service")) };
const settings = { disabled: new Set<string>(), set: [] as [string, boolean][] };
mock.module("@server/modules/crons/service", () => ({
  CronSettingsService: {
    disabledNames: async () => settings.disabled,
    setEnabled: async (name: string, enabled: boolean) => void settings.set.push([name, enabled]),
  },
}));
mock.module("@server/db", () => ({ db: {} }));
const restoreAuthz = await installTestAuthz();

const envKeys = ["TUYA_ACCESS_ID", "TUYA_ACCESS_SECRET", "DATABASE_URL"];
const prev = envKeys.map((k) => process.env[k]);
for (const k of envKeys) process.env[k] ??= "x";
afterAll(() => {
  restoreAuthz();
  mock.module("@server/modules/crons/service", () => realSettings);
  envKeys.forEach((k, i) => {
    if (prev[i] === undefined) delete process.env[k];
    else process.env[k] = prev[i];
  });
});

const { jobRegistry } = await import("@server/cron");
const { cronsRoutes } = await import("@server/modules/crons/index");

const call = (path: string, init?: RequestInit) =>
  cronsRoutes.handle(new Request(`http://localhost${path}`, init));

describe("crons routes", () => {
  test("list maps schedules to labels, falling back to the raw expression", async () => {
    let ran = 0;
    jobRegistry.set("test.custom", { label: "Custom", schedule: "7 7 * * *", fn: async () => void ran++ });
    const body = (await (await call("/api/crons/list")).json()) as {
      ok: boolean;
      jobs: { name: string; scheduleLabel: string; schedule: string }[];
    };
    expect(body.ok).toBe(true);
    expect(body.jobs.find((j) => j.name === "test.custom")?.scheduleLabel).toBe("7 7 * * *");
    expect(body.jobs.find((j) => j.name === "trainStatus.check")?.scheduleLabel).toBe("A cada 2 min");

    const run = (await (await call("/api/crons/run/test.custom", { method: "POST" })).json()) as {
      ok: boolean;
      job: string;
      elapsed: number;
    };
    expect(run).toMatchObject({ ok: true, job: "test.custom" });
    expect(ran).toBe(1);
    jobRegistry.delete("test.custom");
  });

  test("run unknown job returns 404", async () => {
    const res = await call("/api/crons/run/nope", { method: "POST" });
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ ok: false, error: "Job 'nope' not found" });
  });

  test("list reports whether each job is enabled; the switch route stores it", async () => {
    settings.disabled = new Set(["trainStatus.check"]);
    const body = (await (await call("/api/crons/list")).json()) as { jobs: { name: string; enabled: boolean }[] };
    expect(body.jobs.find((j) => j.name === "trainStatus.check")!.enabled).toBe(false);
    expect(body.jobs.find((j) => j.name === "tplink.sync")!.enabled).toBe(true);
    settings.disabled = new Set();

    const res = await call("/api/crons/tplink.sync/enabled", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ enabled: false }),
    });
    expect(await res.json()).toEqual({ ok: true, job: "tplink.sync", enabled: false });
    expect(settings.set).toEqual([["tplink.sync", false]]);
  });

  test("switching an unknown job is a 404 and stores nothing", async () => {
    const res = await call("/api/crons/nope/enabled", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ enabled: true }),
    });
    expect(res.status).toBe(404);
    expect(settings.set.length).toBe(1); // only the previous test's write
  });
});
