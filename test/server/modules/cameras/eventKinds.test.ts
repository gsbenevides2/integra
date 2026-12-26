import { EVENT_LABELS, eventName } from "@server/modules/cameras/eventKinds";

import { expect, test } from "bun:test";

test("only people, vehicles and animals make an event", () => {
  expect(eventName(["dog", "bench", "person", "truck"])).toBe("Pessoa, Veículo, Animal");
  expect(eventName(["bench", "cake"])).toBe("");
  expect(EVENT_LABELS).toContain("cat");
  expect(EVENT_LABELS).not.toContain("boat");
});
