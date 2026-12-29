import { installMeterProvider } from "@server/instrumentation/meterProvider";
import { observeMemory, observeUptime } from "@server/instrumentation/metrics";

import { metrics } from "@opentelemetry/api";
import { expect, mock, spyOn, test } from "bun:test";

test("installs a provider only when there is a collector", () => {
  const set = spyOn(metrics, "setGlobalMeterProvider").mockReturnValue(true);
  const saved = process.env.OTEL_EXPORTER_OTLP_ENDPOINT;
  delete process.env.OTEL_EXPORTER_OTLP_ENDPOINT;
  installMeterProvider();
  expect(set).not.toHaveBeenCalled();
  process.env.OTEL_EXPORTER_OTLP_ENDPOINT = "http://127.0.0.1:1";
  installMeterProvider();
  expect(set).toHaveBeenCalledTimes(1);
  if (saved === undefined) delete process.env.OTEL_EXPORTER_OTLP_ENDPOINT;
  else process.env.OTEL_EXPORTER_OTLP_ENDPOINT = saved;
  set.mockRestore();
});

test("observes the process", () => {
  const observe = mock();
  observeMemory({ observe });
  observeUptime({ observe });
  expect(observe).toHaveBeenCalledTimes(3);
});

// Regression: instruments created before the provider was registered dropped
// every value. A fresh process, as in production, must deliver them.
test("app metrics reach the collector", async () => {
  let received = "";
  const collector = Bun.serve({
    port: 0,
    async fetch(request) {
      received += await request.text();
      return new Response();
    },
  });
  const script = `
    const { cronRuns } = await import("@server/instrumentation/metrics");
    const { metrics } = await import("@opentelemetry/api");
    cronRuns.add(1);
    await metrics.getMeterProvider().forceFlush();
    process.exit(0);
  `;
  const child = Bun.spawn([process.execPath, "-e", script], {
    env: { ...process.env, OTEL_EXPORTER_OTLP_ENDPOINT: collector.url.origin, OTEL_EXPORTER_OTLP_HEADERS: "" },
    stderr: "inherit",
  });
  expect(await child.exited).toBe(0);
  await collector.stop(true);
  expect(received).toContain("cron.job.runs");
  expect(received).toContain("app.process.uptime");
});
