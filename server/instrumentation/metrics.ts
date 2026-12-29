import "./meterProvider";

import { metrics, type ObservableResult } from "@opentelemetry/api";

// Every instrument of the app lives here (or uses `meter`), so it is created
// after the global MeterProvider is installed (see meterProvider.ts). Keep
// attributes low-cardinality: they become dashboard series.
const meter = metrics.getMeter("integra");

export const cronRuns = meter.createCounter("cron.job.runs", {
  description: "Cron job executions by outcome.",
});
export const cronDuration = meter.createHistogram("cron.job.duration", {
  description: "Cron job duration.",
  unit: "ms",
});
export const cacheRequests = meter.createCounter("cache.requests", {
  description: "Cache lookups by result (hit/miss).",
});
export const httpClientDuration = meter.createHistogram(
  "http.client.request.duration",
  { description: "Outgoing HTTP request duration.", unit: "ms" },
);
export const dbDuration = meter.createHistogram("db.client.operation.duration", {
  description: "Database query duration.",
  unit: "ms",
});
export const pulsarEvents = meter.createCounter("pulsar.events", {
  description: "Tuya Pulsar connection events and messages by type.",
});

// Home server (serverMetrics.* crons)
export const serverMemoryUsed = meter.createGauge("server.memory.used", { unit: "MBy" });
export const serverMemoryTotal = meter.createGauge("server.memory.total", { unit: "MBy" });
export const serverNetwork = meter.createGauge("server.network.throughput", {
  description: "Server network throughput by direction.",
  unit: "kBy/s",
});
export const serverDiskUsage = meter.createGauge("server.disk.usage.percent", {
  description: "Disk usage by mount point.",
});
export const speedtestBandwidth = meter.createGauge("speedtest.bandwidth", {
  description: "Last speed test by direction.",
  unit: "Mbit/s",
});
export const speedtestLatency = meter.createGauge("speedtest.latency", { unit: "ms" });

export const trainLineStatus = meter.createGauge("train.line.status", {
  description: "Line status: 0 ok, 1 warning, 2 critical, -1 unknown.",
});

export const platformUp = meter.createGauge("platform.up", {
  description: "1 when the last check found the platform up.",
});
export const platformCheckDuration = meter.createHistogram("platform.check.duration", {
  unit: "ms",
});

export const assistantDuration = meter.createHistogram("assistant.chat.duration", {
  unit: "ms",
});
export const assistantTokens = meter.createCounter("assistant.tokens", {
  description: "Model tokens by type (input, output, cached, reasoning).",
});
export const assistantCost = meter.createCounter("assistant.cost", { unit: "USD" });
export const assistantToolDuration = meter.createHistogram("assistant.tool.duration", {
  description: "Assistant tool calls; the count is the number of calls.",
  unit: "ms",
});

export const tuyaStateChanges = meter.createCounter("tuya.device.state_changes");
export const tuyaDeviceOnline = meter.createGauge("tuya.device.online");
export const tuyaDevicePower = meter.createGauge("tuya.device.power");
export const tuyaSensorEvents = meter.createCounter("tuya.sensor.events");
export const tuyaSensorValue = meter.createGauge("tuya.sensor.value", {
  description: "Numeric (or boolean as 0/1) sensor readings by code.",
});

export const cameraAlarms = meter.createCounter("camera.alarms");
export const notificationsSent = meter.createCounter("notifications.sent", {
  description: "Gotify messages by outcome.",
});
export const authLogins = meter.createCounter("auth.logins", {
  description: "SSO logins by outcome.",
});

export function observeMemory(result: ObservableResult): void {
  const memory = process.memoryUsage();
  result.observe(memory.rss, { type: "rss" });
  result.observe(memory.heapUsed, { type: "heap_used" });
}
export function observeUptime(result: ObservableResult): void {
  result.observe(process.uptime());
}
meter.createObservableGauge("app.process.memory", { unit: "By" }).addCallback(observeMemory);
meter.createObservableGauge("app.process.uptime", { unit: "s" }).addCallback(observeUptime);

export { meter };
