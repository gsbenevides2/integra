import React from "react";

import { HistoryTab } from "@public/dashboards/tuya/component/CameraPage/HistoryTab";

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test } from "bun:test";

import { fail, mockTuyaFetch } from "../../../../../helpers/tuya-fetch";

let m: ReturnType<typeof mockTuyaFetch>;
afterEach(() => {
  cleanup();
  m?.restore();
});

const BASE = "/api/cameras/devices/d1";
const LINKED = { "GET /api/cameras/devices/by-frigate/cam": () => ({ id: "d1" }) };
const unix = (iso: string) => new Date(iso).getTime() / 1000;
const clock = (time: number) => new Date(time * 1000).toLocaleTimeString("pt-BR");

function open(routes: Parameters<typeof mockTuyaFetch>[0] = {}) {
  m = mockTuyaFetch({ ...LINKED, ...routes });
  return render(<HistoryTab name="cam" />);
}

/** Taps the timeline at `time` (8 s/px, newest at the top of the day). */
function tapTimeline(time: number, dayEnd: number) {
  const track = screen.getByTestId("timeline-track");
  track.getBoundingClientRect = () => ({ top: 0 }) as DOMRect;
  const clientY = (dayEnd - time) / 8;
  fireEvent.pointerDown(track, { clientY });
  fireEvent.pointerUp(track, { clientY });
}

test("no device linked: stays on the loading state", async () => {
  m = mockTuyaFetch({ "GET /api/cameras/devices/by-frigate/cam": fail });
  render(<HistoryTab name="cam" />);
  await screen.findByText("Carregando...");
});

test("no recordings, whether the day list is empty or the request fails", async () => {
  open({ [`GET ${BASE}/recordings/summary`]: () => [] });
  await screen.findByText("Sem gravações.");

  cleanup();
  open({ [`GET ${BASE}/recordings/summary`]: fail });
  await screen.findByText("Sem gravações.");
});

test("asks for the summary in the viewer's timezone", async () => {
  open({ [`GET ${BASE}/recordings/summary`]: () => [] });
  await screen.findByText("Sem gravações.");
  expect(m.calls.find((c) => c.path.endsWith("/summary"))!.query.get("timezone")).toBe(
    Intl.DateTimeFormat().resolvedOptions().timeZone,
  );
});

test("seeks on the timeline, plays hour after hour and chains into the next recording", async () => {
  const nine = unix("2020-01-05T09:00:00");
  const dayEnd = unix("2020-01-06T00:00:00");
  const clipA = { file: "a", begin: nine + 600, end: nine + 900 };
  const clipB = { file: "b", begin: nine + 1000, end: nine + 1300 };
  const today = new Date().toLocaleDateString("sv");
  open({
    [`GET ${BASE}/recordings/summary`]: () => [
      { day: "2020-01-05", hours: ["10", "09", "07"] },
      { day: today, hours: [] },
    ],
    [`GET ${BASE}/motion`]: () => [{ start_time: nine + 60, end_time: nine + 90 }],
    [`GET ${BASE}/recordings/at`]: (call) => (call.query.get("time") === String(nine + 600) ? clipA : fail()),
    [`GET ${BASE}/recordings/next`]: (call) => (call.query.get("after") === String(clipA.begin) ? clipB : fail()),
    [`GET ${BASE}/events`]: (call) =>
      call.query.get("after") === String(nine) ? [{ file: "a", begin: nine + 700, end: nine + 705 }] : [],
  });
  expect(await screen.findByText("Escolha um momento na linha do tempo")).toBeTruthy();
  expect(screen.getByRole("option", { name: "Hoje" })).toBeTruthy();
  await waitFor(() => expect(screen.getAllByTestId("motion-bar")).toHaveLength(1));
  const motion = m.calls.find((c) => c.path === `${BASE}/motion`)!.query;
  expect([motion.get("after"), motion.get("before")]).toEqual([String(unix("2020-01-05T00:00:00")), String(dayEnd)]);

  const src = () => document.querySelector("video")!.getAttribute("src");
  tapTimeline(nine + 600, dayEnd);
  await waitFor(() => expect(src()).toBe(`${BASE}/recordings/clip.mp4?file=a`));
  const player = document.querySelector("video")!;
  player.currentTime = 100;
  fireEvent.timeUpdate(player);
  expect(screen.getByText(`dom., 05/01, ${clock(clipA.begin + 100)}`)).toBeTruthy();

  await screen.findByText("Movimento nesta hora");
  const events = m.calls.find((c) => c.path === `${BASE}/events` && c.query.has("after"))!.query;
  expect([events.get("after"), events.get("before")]).toEqual([String(nine), String(nine + 3600)]);
  expect(screen.getByAltText("Movimento").closest("button")!.getAttribute("aria-current")).toBe("true");

  // The clip ends: chains into the next recording, wherever it starts.
  fireEvent.ended(document.querySelector("video")!);
  await waitFor(() => expect(src()).toBe(`${BASE}/recordings/clip.mp4?file=b`));

  // An hour the day summary says has nothing recorded: plays nothing, no request.
  tapTimeline(unix("2020-01-05T05:00:00"), dayEnd);
  expect(screen.getByText("Sem gravação neste horário")).toBeTruthy();
  expect(document.querySelector("video")).toBeNull();

  fireEvent.click(screen.getByRole("option", { name: "Hoje" }));
  expect(await screen.findByText("Escolha um momento na linha do tempo")).toBeTruthy();
});

test("an hour the summary lists but with no recording right at that instant: says so, doesn't chain past the day", async () => {
  const nine = unix("2020-01-05T09:00:00");
  const dayEnd = unix("2020-01-06T00:00:00");
  open({
    [`GET ${BASE}/recordings/summary`]: () => [{ day: "2020-01-05", hours: ["09"] }],
    [`GET ${BASE}/motion`]: fail,
    [`GET ${BASE}/recordings/at`]: fail,
  });
  await screen.findByText("Escolha um momento na linha do tempo");
  tapTimeline(nine + 30, dayEnd);
  await waitFor(() => expect(screen.getByText("Sem gravação neste horário")).toBeTruthy());
  expect(screen.queryAllByTestId("motion-bar")).toHaveLength(0);
});

test("the next recording past the end of the day does not play", async () => {
  const nine = unix("2020-01-05T09:00:00");
  const dayEnd = unix("2020-01-06T00:00:00");
  const clipA = { file: "a", begin: nine, end: nine + 300 };
  open({
    [`GET ${BASE}/recordings/summary`]: () => [{ day: "2020-01-05", hours: ["09"] }],
    [`GET ${BASE}/motion`]: () => [],
    [`GET ${BASE}/recordings/at`]: () => clipA,
    [`GET ${BASE}/recordings/next`]: () => ({ file: "tomorrow", begin: dayEnd + 10, end: dayEnd + 40 }),
  });
  await screen.findByText("Escolha um momento na linha do tempo");
  tapTimeline(nine, dayEnd);
  const src = () => document.querySelector("video")!.getAttribute("src");
  await waitFor(() => expect(src()).toBe(`${BASE}/recordings/clip.mp4?file=a`));
  const last = document.querySelector("video")!;
  fireEvent.ended(last);
  await new Promise((resolve) => setTimeout(resolve, 10));
  expect(document.querySelector("video")).toBe(last);
});

test("drops a late answer for the day it left, and the previous camera's playback on switch", async () => {
  let answer!: (value: unknown) => void;
  m = mockTuyaFetch({
    ...LINKED,
    [`GET ${BASE}/recordings/summary`]: () => [
      { day: "2020-01-05", hours: ["10"] },
      { day: "2020-01-04", hours: ["10"] },
    ],
    [`GET ${BASE}/motion`]: (call) =>
      call.query.get("after") === String(unix("2020-01-05T00:00:00")) ? new Promise((resolve) => (answer = resolve)) : [],
  });
  const view = render(<HistoryTab name="cam" />);
  await screen.findByText("Escolha um momento na linha do tempo");
  fireEvent.click(screen.getByRole("option", { name: /04\/01/ }));
  await waitFor(() => expect(m.calls.filter((c) => c.path === `${BASE}/motion`)).toHaveLength(2));
  answer([{ start_time: unix("2020-01-05T10:00:00"), end_time: unix("2020-01-05T10:01:00") }]);
  await new Promise((resolve) => setTimeout(resolve, 10));
  expect(screen.queryAllByTestId("motion-bar")).toHaveLength(0);

  view.rerender(<HistoryTab name="old" />);
  expect(await screen.findByText("Carregando...")).toBeTruthy();
});
