import { TRAIN_LINES } from "@server/modules/train-status/model";
import { along, labelFor, LABELS, LAYOUT, layOut } from "@public/dashboards/transport/networkLayout";

import { describe, expect, test } from "bun:test";

describe("layOut", () => {
  test("pins named points, spreads the others evenly along the path, bends carry no station", () => {
    const [line] = layOut([{ code: 1, entries: [["A", 0, 0], "B", [10, 0], "C", ["D", 10, 20]] }]);
    expect(line!.path).toEqual([[0, 0], [10, 0], [10, 20]]);
    expect(line!.stops).toEqual([
      { name: "A", at: [0, 0] },
      { name: "B", at: [10, 0] }, // 1/3 of 30 is the bend itself
      { name: "C", at: [10, 10] },
      { name: "D", at: [10, 20] },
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

test("along stops at the path's end when asked past it", () => {
  expect(along([[0, 0], [3, 4]], 99)).toEqual([3, 4]);
});

describe("labelFor", () => {
  test("names an unlisted stop to its right, flat, clear of a diagonal line", () => {
    expect(labelFor("Nowhere", [[0, 0]], 4)).toEqual({ x: 6.5, y: 0, angle: 0, anchor: "start", lines: ["Nowhere"] });
  });

  test("breaks a two-line name at its middle, keeping the hyphen, and stacks it above the stop", () => {
    const l = labelFor("Palmeiras-Barra Funda", [[0, 0], [0, 10]], 4);
    expect(l.lines).toEqual(["Palmeiras-", "Barra Funda"]);
    expect(l).toMatchObject({ x: 0, anchor: "middle" });
    expect(l.y).toBeLessThan(-4.6 * 2); // both lines clear of the pill's top
    expect(labelFor("Vila Clarice", [[0, 0]], 4).lines).toEqual(["Vila", "Clarice"]);
  });

  test("abbreviates Jardim and Engenheiro as the official map does", () => {
    expect(labelFor("Jardim Romano", [[0, 0]], 4).lines).toEqual(["Jd. Romano"]);
    expect(labelFor("Engenheiro Goulart", [[0, 0], [0, 9]], 4).lines).toEqual(["Engº", "Goulart"]);
    expect(labelFor("Jardim Helena-Vila Mara", [[0, 0]], 4).lines).toEqual(["Jd. Helena-", "Vila Mara"]);
  });

  test("slants names on the 8 and the 11 as the official map does", () => {
    expect(labelFor("Itapevi", [[0, 0]], 4)).toMatchObject({ angle: -45, anchor: "end" });
    expect(labelFor("Amador Bueno", [[0, 0]], 4)).toMatchObject({ angle: -45, anchor: "start" });
    expect(labelFor("Dom Bosco", [[0, 0]], 4)).toMatchObject({ angle: 45, anchor: "start" });
  });

  test("every direction lands on its side of the stop", () => {
    const at = (dir: string) => {
      LABELS.Probe = dir as never;
      return labelFor("Probe", [[0, 0], [0, 10]], 4);
    };
    expect(at("et").y).toBe(0);
    expect(at("eb").y).toBe(10);
    expect(at("w")).toMatchObject({ x: -6.5, anchor: "end" });
    expect(at("s").y).toBeGreaterThan(10);
    expect(at("ne")).toMatchObject({ x: 0, anchor: "start" });
    expect(at("nw")).toMatchObject({ x: 0, anchor: "end" });
    expect(at("se").y).toBeGreaterThan(10);
    expect(at("sw")).toMatchObject({ anchor: "end" });
    expect(at("n2").lines).toEqual(["Probe"]); // nothing to break at
    LABELS.Probe = ["w", 1, -2];
    expect(labelFor("Probe", [[0, 0]], 4)).toMatchObject({ x: -5.5, y: -2 }); // nudged 1 right, 2 up
    delete LABELS.Probe;
  });

  test("lists only stations that exist on the map", () => {
    const names = new Set(layOut().flatMap((l) => l.stops.map((s) => s.name)));
    expect(Object.keys(LABELS).filter((n) => !names.has(n))).toEqual([]);
  });
});
