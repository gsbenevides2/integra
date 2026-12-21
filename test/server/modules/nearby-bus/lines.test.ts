import { dayType, parseTimes, scheduleOf } from "@server/modules/nearby-bus/service/eta";
import { lineOverview } from "@server/modules/nearby-bus/service/lines";

import { describe, expect, test } from "bun:test";

import { makeLine } from "./fixtures";

// 10:00 in São Paulo (UTC-3).
const WED = new Date("2026-10-28T13:00:00Z");
const SAT = new Date("2026-10-31T13:00:00Z");
const SUN = new Date("2026-11-01T13:00:00Z");

describe("schedule helpers", () => {
  test("dayType follows São Paulo's weekday", () => {
    expect([WED, SAT, SUN].map(dayType)).toEqual(["weekday", "saturday", "sunday"]);
  });

  test("parseTimes pads and skips blanks", () => {
    expect(parseTimes("5:3,12:40")).toEqual([{ time: "05:03", at: 303 }, { time: "12:40", at: 760 }]);
    expect(parseTimes("")).toEqual([]);
  });

  test("scheduleOf splits the three tables", () => {
    expect(scheduleOf(makeLine(0).rotas[1]!)).toEqual({
      weekday: ["10:30", "11:00", "12:00", "13:00"],
      saturday: ["10:15", "10:45"],
      sunday: ["10:20"],
    });
  });
});

test("scheduleOf fills only today's blank table from horarios", () => {
  const route = { ...makeLine(0).rotas[1]!, horariosdiasuteis: "", horariossabados: "", horarios: "7:05" };
  expect(scheduleOf(route, WED)).toEqual({ weekday: ["07:05"], saturday: [], sunday: ["10:20"] });
});

describe("lineOverview", () => {
  test("counts active, off-route and silent buses, and finds today's next departure", () => {
    const line = lineOverview(makeLine(WED.getTime()), WED);
    expect(line).toMatchObject({
      line: "381",
      fare: null,
      operator: null,
      avgSpeedKmh: 30,
      today: "weekday",
      fleet: { active: 4, offRoute: 1, stale: 1 },
    });
    expect(line.routes.map((r) => [r.direction, r.next])).toEqual([["ida", "10:30"], ["volta", "10:30"]]);
    expect(line.vehicles.map((v) => v.id)).toEqual(["AHEAD", "FAR", "PASSED", "OPPOSITE"]); // in service only
    expect(line.vehicles[0]).toEqual({ id: "AHEAD", direction: "volta", lat: -23.61, lng: -46.3 });
    expect(line.routes[0]!.path).toBe(makeLine(0).rotas[0]!.encode);
  });

  test("next is null after the last departure", () => {
    const late = new Date("2026-10-28T23:00:00Z");
    expect(lineOverview(makeLine(late.getTime()), late).routes[0]!.next).toBeNull();
  });
});
