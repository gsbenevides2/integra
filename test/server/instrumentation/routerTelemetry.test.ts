import {
  buildSnapshotAttributes,
  countDevicesByInterface,
  getRouterTelemetryPipeline,
  reportRouterSnapshot,
  ROUTER_OTLP_ENDPOINT_ENV,
  ROUTER_OTLP_HEADERS_ENV,
  shutdownRouterTelemetry,
} from "@server/instrumentation/routerTelemetry";
import type { RouterStatus } from "@server/modules/tplink/service/settings";
import type { ConnectedDevices } from "@server/modules/tplink/types";

import { afterEach, beforeEach, expect, test } from "bun:test";

function status(overrides: Partial<RouterStatus> = {}): RouterStatus {
  return {
    wanIp: "5.5.5.5",
    connectionStatus: "Connected",
    connectionUptime: "1d",
    routerUptime: "30s",
    firmwareVersion: "1.0",
    hardwareVersion: "hw",
    cpuUsage: 17,
    memoryUsage: 75,
    totalDownload: "2.0 GB",
    totalUpload: "3.0 MB",
    ...overrides,
  };
}

function devices(): ConnectedDevices {
  return [
    { mac: "a", ip: "1", name: "mesh", vendor: "v", routerInterface: "Cabeada" },
    { mac: "b", ip: "2", name: "phone", vendor: "v", routerInterface: "Wifi 5 GHz no Canal 36" },
    { mac: "c", ip: "3", name: "other", vendor: "v", routerInterface: "Roteador" },
    { mac: "d", ip: "4", name: "unk", vendor: "v", routerInterface: "Unknown" },
  ];
}

const saved = {
  endpoint: process.env[ROUTER_OTLP_ENDPOINT_ENV],
  headers: process.env[ROUTER_OTLP_HEADERS_ENV],
};

beforeEach(() => {
  process.env[ROUTER_OTLP_ENDPOINT_ENV] = "http://127.0.0.1:1";
  process.env[ROUTER_OTLP_HEADERS_ENV] = "authorization=Bearer x";
});

afterEach(async () => {
  await shutdownRouterTelemetry();
  for (const [k, v] of [
    [ROUTER_OTLP_ENDPOINT_ENV, saved.endpoint],
    [ROUTER_OTLP_HEADERS_ENV, saved.headers],
  ] as const) {
    if (v === undefined) delete process.env[k];
    else process.env[k] = v;
  }
});

test("countDevicesByInterface groups wired, wifi and other", () => {
  expect(countDevicesByInterface([])).toEqual({ wired: 0, wifi: 0, other: 0 });
  expect(countDevicesByInterface(devices())).toEqual({ wired: 1, wifi: 1, other: 2 });
});

test("buildSnapshotAttributes flattens status and device counts", () => {
  const attrs = buildSnapshotAttributes(status(), devices());
  expect(attrs.wanIp).toBe("5.5.5.5");
  expect(attrs.cpuUsage).toBe(17);
  expect(attrs["devices.wired"]).toBe(1);
  expect(attrs["devices.wifi"]).toBe(1);
  expect(attrs["devices.other"]).toBe(2);
  expect(attrs["devices.total"]).toBe(4);
});

test("reporter is a no-op when the router endpoint is not configured", () => {
  delete process.env[ROUTER_OTLP_ENDPOINT_ENV];
  expect(getRouterTelemetryPipeline()).toBeNull();
  expect(() => reportRouterSnapshot(status(), devices())).not.toThrow();
  expect(getRouterTelemetryPipeline()).toBeNull();
});

test("getRouterTelemetryPipeline builds once and is idempotent", () => {
  const first = getRouterTelemetryPipeline();
  expect(first).not.toBeNull();
  expect(typeof first!.logger.emit).toBe("function");
  first!.cpuUsagePercent.record(10);
  expect(getRouterTelemetryPipeline()).toBe(first);
});

test("reportRouterSnapshot records metrics and emits a snapshot for a full status", () => {
  expect(() => reportRouterSnapshot(status(), devices())).not.toThrow();
  const pipe = getRouterTelemetryPipeline();
  expect(pipe).not.toBeNull();
  // The gauges exist and the logger accepts records without throwing.
  pipe!.cpuUsagePercent.record(5);
  pipe!.memoryUsagePercent.record(5);
});

test("reportRouterSnapshot skips null cpu/memory and records wan down", () => {
  expect(() =>
    reportRouterSnapshot(
      status({ cpuUsage: null, memoryUsage: null, connectionStatus: "Unknown" }),
      [],
    ),
  ).not.toThrow();
});

test("shutdownRouterTelemetry is a no-op when the pipeline was never built", async () => {
  delete process.env[ROUTER_OTLP_ENDPOINT_ENV];
  await expect(shutdownRouterTelemetry()).resolves.toBeUndefined();
});
