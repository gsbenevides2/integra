import { metrics } from "@opentelemetry/api";
import { OTLPMetricExporter } from "@opentelemetry/exporter-metrics-otlp-proto";
import {
  MeterProvider,
  PeriodicExportingMetricReader,
} from "@opentelemetry/sdk-metrics";

import { appResource } from "./resource";

/**
 * Installs the global MeterProvider. The metrics API, unlike the tracing one,
 * has no proxy: an instrument created before the provider is registered drops
 * everything forever. `metrics.ts` imports this module first, so every
 * instrument is created against the real provider.
 */
export function installMeterProvider(): void {
  const { OTEL_EXPORTER_OTLP_ENDPOINT, OTEL_EXPORTER_OTLP_METRICS_ENDPOINT } =
    process.env;
  if (!OTEL_EXPORTER_OTLP_ENDPOINT && !OTEL_EXPORTER_OTLP_METRICS_ENDPOINT)
    return;
  metrics.setGlobalMeterProvider(
    new MeterProvider({
      resource: appResource,
      readers: [
        new PeriodicExportingMetricReader({ exporter: new OTLPMetricExporter() }),
      ],
    }),
  );
}

installMeterProvider();
