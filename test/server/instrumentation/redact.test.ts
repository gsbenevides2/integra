import { redactCredentials } from "@server/instrumentation/redact";

import { expect, mock, test } from "bun:test";

test("drops credentials before the span is exported", async () => {
  const inner = {
    onStart: mock(() => {}),
    onEnd: mock(() => {}),
    forceFlush: mock(async () => {}),
    shutdown: mock(async () => {}),
  };
  const processor = redactCredentials(inner);
  const span = {
    attributes: {
      "http.request.cookie": "a",
      "http.request.header.cookie": "b",
      "http.request.header.authorization": "c",
      "http.request.method": "GET",
    },
  };
  processor.onStart(span as never, {} as never);
  processor.onEnd(span as never);
  await processor.forceFlush();
  await processor.shutdown();
  expect(span.attributes as object).toEqual({ "http.request.method": "GET" });
  expect(inner.onStart).toHaveBeenCalled();
  expect(inner.onEnd).toHaveBeenCalledWith(span);
  expect(inner.forceFlush).toHaveBeenCalled();
  expect(inner.shutdown).toHaveBeenCalled();
});
