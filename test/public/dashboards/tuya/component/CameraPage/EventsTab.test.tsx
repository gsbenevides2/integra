import React from "react";

import { EventsTab } from "@public/dashboards/tuya/component/CameraPage/EventsTab";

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
const event = (file: string, begin: number, end = begin + 5) => ({ file, begin, end });

function open(routes: Parameters<typeof mockTuyaFetch>[0] = {}) {
  m = mockTuyaFetch({ ...LINKED, ...routes });
  return render(<EventsTab name="cam" />);
}

test("lists motion clips from the device's own catalog", async () => {
  open({ [`GET ${BASE}/events`]: () => [event("a", 1700000000)] });
  await screen.findByText("Movimento");
  expect(m.calls.find((c) => c.path === `${BASE}/events`)!.query.get("limit")).toBe("30");
  expect(document.querySelector("img")!.getAttribute("src")).toBe(
    `${BASE}/recordings/thumbnail.jpg?file=a`,
  );
});

test("no device linked, or the request fails: no events", async () => {
  m = mockTuyaFetch({ "GET /api/cameras/devices/by-frigate/cam": fail });
  render(<EventsTab name="cam" />);
  await screen.findByText("Nenhum evento.");

  cleanup();
  open({ [`GET ${BASE}/events`]: fail });
  await screen.findByText("Nenhum evento.");
});

test("paginates with 'before', and opens an event in a drawer with prev/next", async () => {
  const page = Array.from({ length: 30 }, (_, i) => event(`e${i}`, 1700000000 - i * 10));
  open({
    [`GET ${BASE}/events`]: (call) => (call.query.get("before") ? [event("old", 1699999000)] : page),
  });
  await screen.findAllByText("Movimento");

  fireEvent.click(screen.getAllByAltText("Movimento")[0]!);
  expect(document.querySelector("video")!.getAttribute("src")).toBe(`${BASE}/recordings/clip.mp4?file=e0`);
  expect(screen.getByText("5 s")).toBeTruthy();
  expect(screen.getByLabelText("Baixar clipe").getAttribute("download")).toBe("camera-e0.mp4");
  expect((screen.getByLabelText("Evento mais recente") as HTMLButtonElement).disabled).toBe(true);

  fireEvent.click(screen.getByLabelText("Evento mais antigo"));
  expect(document.querySelector("video")!.getAttribute("src")).toBe(`${BASE}/recordings/clip.mp4?file=e1`);
  fireEvent.click(screen.getByLabelText("Evento mais recente"));
  fireEvent.click(screen.getAllByLabelText("Fechar")[0]!);

  fireEvent.click(screen.getByText("Carregar mais"));
  await waitFor(() => expect(m.calls.at(-1)!.query.get("before")).toBe("1699999710"));
  await waitFor(() => expect(screen.getAllByAltText("Movimento")).toHaveLength(31));
});

test("a file with special characters is URL-encoded", async () => {
  open({ [`GET ${BASE}/events`]: () => [event("/idea0/2026-12-13/001/00.34.49-00.35.01[M][@198d][0].h264", 1700000000)] });
  await screen.findByText("Movimento");
  expect(document.querySelector("img")!.getAttribute("src")).toContain("file=%2Fidea0%2F2026-12-13%2F001%2F00.34.49-00.35.01%5BM%5D%5B%40198d%5D%5B0%5D.h264");
});
