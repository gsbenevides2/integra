import type { Attributes, AttributeValue, Gauge } from "@opentelemetry/api";
import { context } from "@opentelemetry/api";
import type { Logger } from "@opentelemetry/api-logs";
import { SeverityNumber } from "@opentelemetry/api-logs";
import { parseKeyPairsIntoRecord } from "@opentelemetry/core";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-proto";
import { OTLPMetricExporter } from "@opentelemetry/exporter-metrics-otlp-proto";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";
import { MeterProvider, PeriodicExportingMetricReader } from "@opentelemetry/sdk-metrics";

import type { RouterStatus } from "../modules/tplink/service/settings";
import type { ConnectedDevices } from "../modules/tplink/types";
import { appResource } from "./resource";

/**
 * Secondary OTLP destination (a second OpenObserve organization) that the
 * router cron snapshots are retransmitted to. When the endpoint is unset the
 * whole reporter is a no-op, so the feature is opt-in per deployment and never
 * breaks a cron run on a host that was not configured for it.
 */
export const ROUTER_OTLP_ENDPOINT_ENV = "ROUTER_OTEL_EXPORTER_OTLP_ENDPOINT";
export const ROUTER_OTLP_HEADERS_ENV = "ROUTER_OTEL_EXPORTER_OTLP_HEADERS";

interface RouterTelemetryPipeline {
  loggerProvider: LoggerProvider;
  logger: Logger;
  meterProvider: MeterProvider;
  cpuUsagePercent: Gauge;
  memoryUsagePercent: Gauge;
  wanConnected: Gauge;
  devicesOnline: Gauge;
}

let pipeline: RouterTelemetryPipeline | null = null;

/**
 * Builds (once) a dedicated OTel pipeline pointed at the router OpenObserve
 * organization, or returns null when the endpoint is not configured.
 */
export function getRouterTelemetryPipeline(): RouterTelemetryPipeline | null {
  const endpoint = process.env[ROUTER_OTLP_ENDPOINT_ENV]?.replace(/\/+$/, "");
  if (!endpoint) return null;
  if (pipeline) return pipeline;

  const headers = parseKeyPairsIntoRecord(process.env[ROUTER_OTLP_HEADERS_ENV]);

  const loggerProvider = new LoggerProvider({ resource: appResource });
  loggerProvider.addLogRecordProcessor(
    new BatchLogRecordProcessor(
      new OTLPLogExporter({ url: `${endpoint}/v1/logs`, headers }),
    ),
  );

  const meterProvider = new MeterProvider({
    resource: appResource,
    readers: [
      new PeriodicExportingMetricReader({
        exporter: new OTLPMetricExporter({ url: `${endpoint}/v1/metrics`, headers }),
      }),
    ],
  });
  const meter = meterProvider.getMeter("integra-router");

  pipeline = {
    loggerProvider,
    logger: loggerProvider.getLogger("tplink.router"),
    meterProvider,
    cpuUsagePercent: meter.createGauge("router.cpu.usage.percent", {
      description: "TP-Link router CPU usage.",
      unit: "%",
    }),
    memoryUsagePercent: meter.createGauge("router.memory.usage.percent", {
      description: "TP-Link router memory usage.",
      unit: "%",
    }),
    wanConnected: meter.createGauge("router.wan.connected", {
      description: "WAN connection state (1 connected, 0 down/unknown).",
    }),
    devicesOnline: meter.createGauge("router.devices.online", {
      description: "Currently online devices by connection type.",
    }),
  };

  return pipeline;
}

/**
 * Connected-device counts grouped by connection type, mirroring the labels
 * already used in the UI ("Cabeada", "Wifi … GHz no Canal …").
 */
export function countDevicesByInterface(devices: ConnectedDevices): {
  wired: number;
  wifi: number;
  other: number;
} {
  const counts = { wired: 0, wifi: 0, other: 0 };
  for (const device of devices) {
    const iface = device.routerInterface;
    if (iface === "Cabeada") counts.wired += 1;
    else if (iface.startsWith("Wifi ")) counts.wifi += 1;
    else counts.other += 1;
  }
  return counts;
}

/** Folds a router snapshot into OTLP log attributes. */
export function buildSnapshotAttributes(
  status: RouterStatus,
  devices: ConnectedDevices,
): Attributes {
  const counts = countDevicesByInterface(devices);
  const attrs: Attributes = {};
  for (const [key, value] of Object.entries(status)) {
    // AttributeValue cannot be null/undefined; drop the fields the router
    // does not report this run instead of serializing a "N/A" placeholder.
    if (value !== null && value !== undefined) attrs[key] = value as AttributeValue;
  }
  attrs["devices.wired"] = counts.wired;
  attrs["devices.wifi"] = counts.wifi;
  attrs["devices.other"] = counts.other;
  attrs["devices.total"] = devices.length;
  return attrs;
}

/**
 * Retransmits a freshly collected router snapshot (status + connected
 * devices) to the router OpenObserve organization. No-op when not configured.
 * Runs inside the cron span, so the snapshot joins the rest of the trace.
 */
export function reportRouterSnapshot(
  status: RouterStatus,
  devices: ConnectedDevices,
): void {
  const pipe = getRouterTelemetryPipeline();
  if (!pipe) return;

  if (status.cpuUsage !== null) pipe.cpuUsagePercent.record(status.cpuUsage);
  if (status.memoryUsage !== null) pipe.memoryUsagePercent.record(status.memoryUsage);
  pipe.wanConnected.record(status.connectionStatus === "Connected" ? 1 : 0);

  const counts = countDevicesByInterface(devices);
  pipe.devicesOnline.record(counts.wired, { interface: "wired" });
  pipe.devicesOnline.record(counts.wifi, { interface: "wifi" });
  pipe.devicesOnline.record(counts.other, { interface: "other" });

  pipe.logger.emit({
    severityNumber: SeverityNumber.INFO,
    body: "router.snapshot",
    attributes: buildSnapshotAttributes(status, devices),
    context: context.active(),
  });
}

/**
 * Stops the secondary pipeline so its export timers do not keep the process
 * alive on shutdown. No-op when the pipeline was never built.
 */
export async function shutdownRouterTelemetry(): Promise<void> {
  if (!pipeline) return;
  await Promise.allSettled([
    pipeline.loggerProvider.shutdown(),
    pipeline.meterProvider.shutdown(),
  ]);
  pipeline = null;
}
