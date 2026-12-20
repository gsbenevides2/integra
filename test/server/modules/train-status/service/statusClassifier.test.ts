import { getTrainLineStatus } from "@server/modules/train-status/service/statusClassifier";

import { expect, test } from "bun:test";

test.each([
  ["Operação Normal", "OK"],
  ["Velocidade reduzida", "WARNING"],
  ["Operação parcial", "WARNING"],
  ["Atividade Programada", "WARNING"],
  ["Paralisada", "CRITICAL"],
  ["Operação Encerrada", "OK"], // not running, no incident
  ["algo inesperado", "UNKNOWN"],
])("%s -> %s", (situation, expected) => {
  expect(getTrainLineStatus(situation)).toBe(expected as never);
});

test("a line's usual situation counts as normal, for that line only", () => {
  expect(getTrainLineStatus("Operação Diferenciada")).toBe("WARNING");
  expect(getTrainLineStatus("Operação Diferenciada", ["diferenciada"])).toBe("OK");
  expect(getTrainLineStatus("Paralisada", ["diferenciada"])).toBe("CRITICAL");
});
