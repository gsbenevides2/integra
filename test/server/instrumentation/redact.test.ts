import { REDACTED, RedactingSpanProcessor, redactSpan, redactText } from "@server/instrumentation/redact";

import { expect, test } from "bun:test";

test("blanks secret keys at any depth and leaves the rest", () => {
  const body = JSON.stringify({ args: [{ password: "p4ssword", username: "bia" }], n: 1, x: null });
  expect(JSON.parse(redactText(body))).toEqual({ args: [{ password: REDACTED, username: "bia" }], n: 1, x: null });
  expect(redactText('{"a":1}')).toBe('{"a":1}');
  // nothing can be cut out of text that is not JSON
  expect(redactText("password=hunter22")).toBe(REDACTED);
});

function span(attributes: Record<string, unknown>, message = "") {
  return { attributes, events: [{ attributes: { "exception.message": 'bad {"password":"x"}', n: 1 } }, {}], status: { message } };
}

test("redacts bodies, exception events and status before exporting", async () => {
  const calls: string[] = [];
  const processor = new RedactingSpanProcessor({
    onStart: () => calls.push("start"),
    onEnd: () => calls.push("end"),
    forceFlush: async () => void calls.push("flush"),
    shutdown: async () => void calls.push("shutdown"),
  });

  const typed = span({ "url.path": "/api/server/terminal/input", "http.request.body": '{"data":"ls"}', "http.response.body": "{}" }, "password wrong");
  processor.onStart({} as never, {} as never);
  processor.onEnd(typed as never);
  expect(typed.attributes["http.request.body"]).toBe(REDACTED);
  expect(typed.events[0]!.attributes!["exception.message"]).toBe(REDACTED);
  expect(typed.status.message).toBe(REDACTED);

  const journal = span({ "http.route": "/api/server/logs", "http.response.body": '{"entries":[]}' });
  processor.onEnd(journal as never);
  expect(journal.attributes["http.response.body"]).toBe(REDACTED);

  const other = span({ "http.request.body": '{"password":"abc"}' });
  processor.onEnd(other as never);
  expect(other.attributes["http.request.body"]).toBe(`{"password":"${REDACTED}"}`);

  await processor.forceFlush();
  await processor.shutdown();
  expect(calls).toEqual(["start", "end", "end", "end", "flush", "shutdown"]);
});

test.each(["keys", "failed-logins", "account", "accounts", "overview"])("hides the %s response", (view) => {
  const read = span({ "url.path": `/api/server/${view}`, "http.response.body": '["x"]' });
  redactSpan(read as never);
  expect(read.attributes["http.response.body"]).toBe(REDACTED);
});
