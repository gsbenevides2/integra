import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterAll, afterEach, expect, spyOn, test } from "bun:test";

import { fail, useApi } from "../../../../../../helpers/dash-api";
import { renderWithProviders } from "../../../../../../helpers/public-render";

const { RecordingsList, POLL_MS } = await import("@public/dashboards/tuya/component/CameraPage/device/RecordingsList");

const camera = { id: "c1", name: "Câmera Frente", username: "admin", passwordHashed: true };
const rec = (h: string, m: string, size = 35117) => ({
  begin: `2026-12-13 ${h}:${m}:00`,
  end: `2026-12-13 ${h}:${String(Number(m) + 5).padStart(2, "0")}:00`,
  size,
  file: `/idea0/2026-12-13/001/${h}.${m}.00[R][@1][0].h264`,
});
const LIST = [rec("08", "00"), rec("08", "05"), rec("09", "00", 1024)];
const url = (r: { file: string }, download = false) =>
  `/api/cameras/devices/c1/recordings/file.mp4?file=${encodeURIComponent(r.file)}${download ? "&download=true" : ""}`;

let list: unknown = LIST;
let prepare: (file: string) => unknown = () => ({ status: "queued", received: 0, total: 1 });
// each poll of a file moves to its next state and then stays there, like the server
const states = new Map<string, unknown[]>();
const calls = useApi({
  "GET /api/cameras/devices/:id/recordings": () => list,
  "POST /api/cameras/devices/:id/recordings/prepare": (c) => prepare(c.body.file),
  "GET /api/cameras/devices/:id/recordings/job": (c) => {
    const queue = states.get(c.query.file!);
    if (!queue?.length) return fail(404);
    return queue.length > 1 ? queue.shift() : queue[0];
  },
});

// fast polling (setInterval only: testing-library takes a spied setTimeout for fake timers)
const realSetInterval = globalThis.setInterval;
const interval = spyOn(globalThis, "setInterval").mockImplementation(((fn: () => void, ms?: number) =>
  realSetInterval(fn, ms === POLL_MS ? 5 : ms)) as any);
afterAll(() => interval.mockRestore());

afterEach(() => {
  cleanup();
  list = LIST;
  prepare = () => ({ status: "queued", received: 0, total: 1 });
  states.clear();
});

const prepared = () => calls.filter((c) => c.path.endsWith("/prepare")).map((c) => c.body);
const show = async () => {
  renderWithProviders(<RecordingsList camera={camera} />);
  fireEvent.click(screen.getByText("Listar"));
  await screen.findByText("08:00:00 – 08:05:00");
};

test("groups the day by hour, most recent first, and reports list failures", async () => {
  await show();
  const groups = [...document.querySelectorAll("details")];
  expect(groups.map((d) => d.querySelector("summary")!.textContent)).toEqual(["09h1 gravações · 1 MB", "08h2 gravações · 69 MB"]);
  expect(groups.map((d) => d.open)).toEqual([true, false]);
  expect(screen.getByText(/3 arquivos, 0.1 GB/)).toBeDefined();
  list = [];
  fireEvent.click(screen.getByText("Listar"));
  await screen.findByText("Nenhuma gravação neste dia.");
  list = fail(503, { error: "Ret 607" });
  fireEvent.click(screen.getByText("Listar"));
  await screen.findByText("Ret 607");
});

test("play: the row shows the progress, then it plays, the next one is fetched and follows on its own", async () => {
  const [first, second] = LIST;
  states.set(first!.file, [
    { status: "downloading", received: 10 * 1048576, total: 34 * 1048576 },
    { status: "converting", received: 1, total: 1 },
    { status: "ready", received: 1, total: 1 },
  ]);
  states.set(second!.file, [{ status: "ready", received: 1, total: 1 }]);
  await show();
  fireEvent.click(screen.getByText("08:00:00 – 08:05:00"));
  expect(await screen.findByText("Na fila")).toBeDefined();
  expect(await screen.findByLabelText("Baixando 10 de 34 MB")).toBeDefined();
  const video = await screen.findByLabelText("Gravação 08:00:00");
  expect(video.getAttribute("src")).toBe(url(first!));
  expect(screen.getByText(/a seguir 08:05:00/)).toBeDefined();

  // the next one was prefetched; once it is ready, ending this one plays it
  await waitFor(() => expect(prepared().map((b) => b.file)).toEqual([first!.file, second!.file]));
  expect(prepared()[0]).toEqual({ file: first!.file, size: 35117 });
  await waitFor(() => expect(screen.getAllByLabelText("Pronta")).toHaveLength(2), { timeout: 4000 }); // polls on real timers: 1 s is short for CI
  expect(screen.getByLabelText("Gravação 08:00:00")).toBeDefined(); // a prefetch does not start playing
  fireEvent.ended(screen.getByLabelText("Gravação 08:00:00"));
  expect((await screen.findByLabelText("Gravação 08:05:00")).getAttribute("src")).toBe(url(second!));

  // asking again for a ready one does not prepare it again
  fireEvent.click(screen.getByText("08:00:00 – 08:05:00"));
  expect((await screen.findByLabelText("Gravação 08:00:00")).getAttribute("src")).toBe(url(first!));
  expect(prepared()).toHaveLength(3); // the 09h one, prefetched after 08:05
});

test("save: the browser saves it once ready; a ready one is saved at once", async () => {
  const click = spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {});
  const [, , last] = LIST;
  states.set(last!.file, [{ status: "ready", received: 1, total: 1 }]);
  await show();
  fireEvent.click(screen.getByLabelText("Baixar 09:00:00"));
  await waitFor(() => expect(click).toHaveBeenCalledTimes(1));
  expect((click.mock.contexts[0] as HTMLAnchorElement).getAttribute("href")).toBe(url(last!, true));
  // clicking twice while it is on its way only asks once; once ready it saves right away
  fireEvent.click(screen.getByLabelText("Baixar 09:00:00"));
  await waitFor(() => expect(click).toHaveBeenCalledTimes(2));
  expect(prepared()).toHaveLength(1);
  click.mockRestore();
});

test("failures: a refused request and a failed download are reported, a failed prefetch is not", async () => {
  const [first, second] = LIST;
  prepare = () => fail(422, { error: "file inválido" });
  await show();
  fireEvent.click(screen.getByText("08:00:00 – 08:05:00"));
  await screen.findByText("file inválido");

  prepare = () => ({ status: "queued", received: 0, total: 1 });
  states.set(first!.file, [{ status: "ready", received: 1, total: 1 }]);
  states.set(second!.file, [{ status: "error", received: 0, total: 1, error: "DVRIP timeout" }]);
  fireEvent.click(screen.getByText("08:00:00 – 08:05:00"));
  await screen.findByLabelText("Gravação 08:00:00");
  // the prefetched 08:05 failed: shown in its row only
  await waitFor(() => expect(document.querySelector('[title="DVRIP timeout"]')).not.toBeNull());
  expect(document.body.textContent!.match(/DVRIP timeout/g)).toHaveLength(1);

  // asked for explicitly, a failed one starts over and its failure is a toast
  states.set(second!.file, [{ status: "error", received: 0, total: 1 }]);
  fireEvent.click(screen.getByText("08:05:00 – 08:10:00"));
  await screen.findByText("Falha ao baixar a gravação");
});

test("a job the server forgot becomes an error that a click restarts; one already ready plays at once", async () => {
  const [first, second] = LIST;
  // no states for the first: its poll answers 404
  await show();
  fireEvent.click(screen.getByLabelText("Baixar 08:00:00"));
  await waitFor(() => expect(document.querySelector('[title="Gravação não preparada"]')).not.toBeNull());
  fireEvent.click(screen.getByLabelText("Baixar 08:00:00"));
  await waitFor(() => expect(prepared()).toHaveLength(2));

  prepare = (file) => (file === second!.file ? { status: "ready", received: 1, total: 1 } : { status: "queued", received: 0, total: 1 });
  fireEvent.click(screen.getByText("08:05:00 – 08:10:00"));
  expect((await screen.findByLabelText("Gravação 08:05:00")).getAttribute("src")).toBe(url(second!));
  expect(first).toBeDefined();
});
