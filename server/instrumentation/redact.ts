import type { SpanProcessor } from "@opentelemetry/sdk-trace-node";

/** Request attributes that would put a live session or password in a trace. */
const SECRET_ATTRIBUTES = [
  "http.request.cookie",
  "http.request.header.cookie",
  "http.request.header.authorization",
];

export function redactCredentials(processor: SpanProcessor): SpanProcessor {
  return {
    onStart: (span, context) => processor.onStart(span, context),
    onEnd: (span) => {
      for (const attribute of SECRET_ATTRIBUTES)
        delete span.attributes[attribute];
      processor.onEnd(span);
    },
    forceFlush: () => processor.forceFlush(),
    shutdown: () => processor.shutdown(),
  };
}
