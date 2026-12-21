import { TRAIN_LINES } from "@server/modules/train-status/model";
import { along, LAYOUT, layOut, onFlat } from "@public/dashboards/transport/networkLayout";

import { describe, expect, test } from "bun:test";

describe("layOut", () => {
  test("pins named points, spreads the others evenly along the path, bends carry no station", () => {
    const [line] = layOut([{ code: 1, entries: [["A", 0, 0], "B", [10, 0], "C", ["D", 10, 20]] }]);
    expect(line!.path).toEqual([[0, 0], [10, 0], [10, 20]]);
    expect(line!.stops).toEqual([
      { name: "A", at: [0, 0], flat: true },
      { name: "B", at: [10, 0], flat: true }, // 1/3 of 30 is the bend itself
      { name: "C", at: [10, 10], flat: false },
      { name: "D", at: [10, 20], flat: false },
    ]);
  });

  test("covers every line of the status model, each starting and ending on a pinned station", () => {
    expect([...new Set(LAYOUT.map((l) => l.code))].sort((a, b) => a - b)).toEqual(TRAIN_LINES.map((l) => l.code));
    for (const { entries } of LAYOUT) {
      expect(entries[0]).toHaveLength(3);
      expect(entries.at(-1)).toHaveLength(3);
    }
  });
});

test("a line's end facing east is not slanted, so its name goes beside it", () => {
  const east = layOut([{ code: 1, entries: [["W", 0, 0], ["E", 10, 0]] }])[0]!.stops;
  expect(east.map((s) => s.flat)).toEqual([true, false]);
  const west = layOut([{ code: 1, entries: [["E", 10, 0], ["W", 0, 0]] }])[0]!.stops;
  expect(west.map((s) => s.flat)).toEqual([false, true]);
});

test("along stops at the path's end when asked past it", () => {
  expect(along([[0, 0], [3, 4]], 99)).toEqual([3, 4]);
});

test("onFlat needs a horizontal segment that holds the point", () => {
  expect(onFlat([[0, 0], [10, 0]], [5, 0])).toBe(true);
  expect(onFlat([[0, 0], [10, 0]], [15, 0])).toBe(false);
  expect(onFlat([[0, 0], [0, 10]], [0, 5])).toBe(false);
});
