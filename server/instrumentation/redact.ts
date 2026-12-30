import type { Context } from "@opentelemetry/api";
import type { ReadableSpan, Span, SpanProcessor } from "@opentelemetry/sdk-trace-node";

export const REDACTED = "REDACTED";

/** JSON keys whose value never leaves the process, wherever they appear. */
const SECRET_KEY = /password|passphrase|secret_line/i;
/** Routes whose request or response is private as a whole. */
const PRIVATE_REQUEST = /^\/api\/server\/terminal/;
const PRIVATE_RESPONSE = /^\/api\/server\/(logs|unit$|terminal|keys|failed-logins|account|overview)/;
const BODY_ATTRIBUTES = ["http.request.body", "http.response.body"] as const;

function scrub(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(scrub);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [
      key,
      SECRET_KEY.test(key) ? REDACTED : scrub(item),
    ]),
  );
}

/** A traced body with its secrets blanked. */
export function redactText(text: string): string {
  if (!SECRET_KEY.test(text)) return text;
  try {
    return JSON.stringify(scrub(JSON.parse(text)));
  } catch {
    // not JSON (form data, a validation message): nothing can be cut out safely
    return REDACTED;
  }
}

export function redactSpan(span: ReadableSpan): void {
  const attributes = span.attributes as Record<string, unknown>;
  const path = String(attributes["url.path"] ?? attributes["http.route"] ?? "");
  for (const key of BODY_ATTRIBUTES) {
    const body = attributes[key];
    if (typeof body !== "string") continue;
    const hidden = (key === "http.request.body" ? PRIVATE_REQUEST : PRIVATE_RESPONSE).test(path);
    attributes[key] = hidden ? REDACTED : redactText(body);
  }
  // validation errors quote the value that failed
  for (const event of span.events) {
    const details = (event.attributes ?? {}) as Record<string, unknown>;
    for (const [key, value] of Object.entries(details))
      if (typeof value === "string") details[key] = redactText(value);
  }
  if (span.status.message) span.status.message = redactText(span.status.message);
}

export class RedactingSpanProcessor implements SpanProcessor {
  constructor(private readonly next: SpanProcessor) {}

  onStart(span: Span, context: Context): void {
    this.next.onStart(span, context);
  }

  onEnd(span: ReadableSpan): void {
    redactSpan(span);
    this.next.onEnd(span);
  }

  forceFlush(): Promise<void> {
    return this.next.forceFlush();
  }

  shutdown(): Promise<void> {
    return this.next.shutdown();
  }
}
