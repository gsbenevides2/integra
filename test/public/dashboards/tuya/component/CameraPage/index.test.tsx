import React from "react";

import { ToastProvider } from "@public/components/Toast";
import { CameraPage } from "@public/dashboards/tuya/component/CameraPage";
import { ControlsTab } from "@public/dashboards/tuya/component/CameraPage/ControlsTab";

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, mock, test } from "bun:test";

import { fail, mockTuyaFetch } from "../../../../../helpers/tuya-fetch";
import { renderTuya } from "../../../../../helpers/tuya-render";

let m: ReturnType<typeof mockTuyaFetch>;
afterEach(() => {
  cleanup();
  m?.restore();
});

const BASE = "/api/frigate/cameras/cam";
const state = {
  ptz: { features: ["pt"], presets: ["1", "100"] },
  features: { detect: true, recordings: false, snapshots: false, audio: false, ptz_autotracker: false },
};
const event = (id: string, label: string, has_clip = true) => ({
  id,
  label,
  start_time: 1700000000,
  end_time: id === "live" ? null : 1700000005,
  zones: id === "e0" ? ["porta"] : [],
  has_clip,
  has_snapshot: id !== "e0",
});

// not linked to a camera device: the live tab shows Frigate's presets
const NOT_LINKED = { "GET /api/cameras/devices/by-frigate/cam": () => new Response(JSON.stringify({ error: "x" }), { status: 404 }) };

function open(routes: Parameters<typeof mockTuyaFetch>[0] = {}) {
  m = mockTuyaFetch({ [`GET ${BASE}/state`]: () => state, ...NOT_LINKED, ...routes });
  const onBack = mock(() => {});
  renderTuya(<CameraPage name="cam" onBack={onBack} />);
  return onBack;
}
const tab = (name: string) => fireEvent.click(screen.getByRole("tab", { name }));

test("live tab: back, mute toggle, hold-to-move ptz and presets", async () => {
  const onBack = open({ [`POST ${BASE}/ptz`]: () => ({ ok: true }) });
  fireEvent.click(screen.getByLabelText("Voltar"));
  expect(onBack).toHaveBeenCalled();

  fireEvent.click(screen.getByLabelText("Ativar áudio"));
  expect(screen.getByLabelText("Silenciar")).toBeTruthy();
  fireEvent.click(screen.getByLabelText("Ressincronizar"));

  const left = await screen.findByLabelText("Esquerda");
  fireEvent.pointerDown(left);
  fireEvent.pointerUp(left);
  fireEvent.pointerLeave(left, { buttons: 1 });
  fireEvent.pointerLeave(left, { buttons: 0 });
  fireEvent.pointerCancel(left);
  fireEvent.click(screen.getByText("Posição 100"));
  await waitFor(() =>
    expect(m.calls.filter((c) => c.path === `${BASE}/ptz`).map((c) => c.body.command)).toEqual([
      "MOVE_LEFT",
      "STOP",
      "STOP",
      "STOP",
      "preset_100",
    ]),
  );
});

test("live tab lists the last events, plays one and goes back to live", async () => {
  open({
    [`GET ${BASE}/events`]: () => [event("a", "person"), event("b", "dog", false)],
  });
  const clip = await screen.findByAltText("person");
  expect(m.calls.find((c) => c.path === `${BASE}/events`)!.query.get("limit")).toBe("12");
  expect((screen.getByAltText("dog").closest("button") as HTMLButtonElement).disabled).toBe(true);

  fireEvent.click(clip);
  expect(document.querySelector("video")!.getAttribute("src")).toBe(`${BASE}/events/a/clip.mp4`);
  expect(screen.queryByLabelText("Ativar áudio")).toBeNull();
  fireEvent.click(screen.getByText("Voltar ao vivo"));
  expect(document.querySelector("video")!.getAttribute("src")).toBe(`${BASE}/stream?audio=1`);
});

test("live tab keeps the last events in the right column, not under the video", async () => {
  open({
    [`GET ${BASE}/events`]: () => [event("a", "person")],
  });
  const thumbnail = await screen.findByAltText("person");
  expect(thumbnail.closest("aside")).toBeTruthy();
  expect(screen.getByText("Últimos eventos")).toBeTruthy();
});

test("live tab shows an empty events panel when the camera has no events", async () => {
  open({ [`GET ${BASE}/events`]: () => [] });
  await screen.findByText("Nenhum evento recente.");
});

test("live tab renders a ptz camera that has no presets", async () => {
  m = mockTuyaFetch({
    [`GET ${BASE}/state`]: () => ({ ptz: { features: ["pt"] }, features: {} }),
  });
  renderTuya(<CameraPage name="cam" onBack={() => {}} />);
  await screen.findByText("Controle PTZ");
  expect(screen.queryByText("Posições salvas")).toBeNull();
});

test("live tab hides ptz when the state fails", async () => {
  m = mockTuyaFetch({ [`GET ${BASE}/state`]: fail });
  renderTuya(<CameraPage name="cam" onBack={() => {}} />);
  await waitFor(() => expect(m.calls.length).toBe(1));
  expect(screen.queryByText("PTZ")).toBeNull();
});

test("live tab reports ptz failures", async () => {
  open({ [`POST ${BASE}/ptz`]: fail });
  fireEvent.pointerDown(await screen.findByLabelText("Cima"));
  await screen.findByText("Falha ao enviar comando PTZ");
});

test("events and history tabs render (their own behavior is covered in their own test files)", async () => {
  open();
  tab("Eventos");
  await screen.findByText("Nenhum evento.");
  tab("Histórico");
  await screen.findByText("Carregando...");
});

test("controls tab: a new state from the server replaces the local toggles", async () => {
  m = mockTuyaFetch({ [`PUT ${BASE}/features/audio`]: () => ({ ok: true }) });
  const ui = (features: Record<string, boolean>) => (
    <ToastProvider>
      <ControlsTab name="cam" state={{ ...state, features }} />
    </ToastProvider>
  );
  const view = render(ui(state.features));
  const audio = () => screen.getByRole("switch", { name: "Detecção de áudio" });
  fireEvent.click(audio());
  await waitFor(() => expect(audio().getAttribute("aria-checked")).toBe("true"));
  // The same values in a new object keep the local toggle...
  view.rerender(ui({ ...state.features }));
  expect(audio().getAttribute("aria-checked")).toBe("true");
  // ...but changed values from the server replace it.
  view.rerender(ui({ ...state.features, audio: false, detect: false }));
  expect(audio().getAttribute("aria-checked")).toBe("false");
  // A different set of features also counts as new values.
  fireEvent.click(audio());
  await waitFor(() => expect(audio().getAttribute("aria-checked")).toBe("true"));
  view.rerender(ui({ detect: true }));
  expect(audio().getAttribute("aria-checked")).toBe("false");
});

test("controls tab toggles features and rolls back on failure", async () => {
  open({
    [`PUT ${BASE}/features/audio`]: () => ({ ok: true }),
    [`PUT ${BASE}/features/detect`]: fail,
  });
  tab("Controles");
  const audio = await screen.findByRole("switch", { name: "Detecção de áudio" });
  expect(audio.getAttribute("aria-checked")).toBe("false");
  fireEvent.click(audio);
  await waitFor(() => expect(audio.getAttribute("aria-checked")).toBe("true"));
  expect(m.calls.find((c) => c.path === `${BASE}/features/audio`)!.body).toEqual({ value: true });

  const detect = screen.getByRole("switch", { name: "Detecção de objetos" });
  fireEvent.click(detect);
  await screen.findByText("Falha ao alterar");
  expect(detect.getAttribute("aria-checked")).toBe("true");
});

test("controls tab waits for the state", () => {
  m = mockTuyaFetch({ [`GET ${BASE}/state`]: () => new Promise(() => {}) as never });
  renderTuya(<CameraPage name="cam" onBack={() => {}} />);
  tab("Controles");
  expect(screen.getByText("Carregando...")).toBeTruthy();
});

test("device tab shows the camera device behind the Frigate camera", async () => {
  open({ "GET /api/cameras/devices/by-frigate/cam": () => fail });
  tab("Aparelho");
  await screen.findByText("Falha ao buscar a câmera");
});
