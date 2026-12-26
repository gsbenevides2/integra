import React from "react";

import { CameraPage } from "@public/dashboards/tuya/component/CameraPage";

import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, mock, test } from "bun:test";

import { fail, mockTuyaFetch } from "../../../../../helpers/tuya-fetch";
import { renderTuya } from "../../../../../helpers/tuya-render";

let m: ReturnType<typeof mockTuyaFetch>;
afterEach(() => {
  cleanup();
  m?.restore();
});

const BY_FRIGATE = "/api/cameras/devices/by-frigate/cam";
const DEVICE = "/api/cameras/devices/c1";
const LINKED = { [`GET ${BY_FRIGATE}`]: () => ({ id: "c1" }), [`GET ${DEVICE}/presets`]: () => [] };
const NOT_LINKED = { [`GET ${BY_FRIGATE}`]: () => new Response(JSON.stringify({ error: "x" }), { status: 404 }) };

function open(routes: Parameters<typeof mockTuyaFetch>[0] = {}) {
  m = mockTuyaFetch({ ...LINKED, ...routes });
  const onBack = mock(() => {});
  renderTuya(<CameraPage name="cam" onBack={onBack} />);
  return onBack;
}
const tab = (name: string) => fireEvent.click(screen.getByRole("tab", { name }));

test("live tab: back, mute toggle and hold-to-move ptz", async () => {
  const onBack = open({ [`POST ${DEVICE}/ptz`]: () => ({ ok: true }) });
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
  await waitFor(() =>
    expect(m.calls.filter((c) => c.path === `${DEVICE}/ptz`).map((c) => c.body.command)).toEqual([
      "MOVE_LEFT",
      "STOP",
      "STOP",
      "STOP",
    ]),
  );
});

test("hides the ptz panel when the camera isn't linked to a device", async () => {
  m = mockTuyaFetch({ ...NOT_LINKED });
  renderTuya(<CameraPage name="cam" onBack={() => {}} />);
  await waitFor(() => expect(m.calls.some((c) => c.path === BY_FRIGATE)).toBe(true));
  expect(screen.queryByText("Controle PTZ")).toBeNull();
});

test("live tab reports ptz failures", async () => {
  open({ [`POST ${DEVICE}/ptz`]: fail });
  fireEvent.pointerDown(await screen.findByLabelText("Cima"));
  await screen.findByText("Falha ao enviar comando PTZ");
});

test("live tab lists the last events, plays one and goes back to live", async () => {
  open({
    [`GET ${DEVICE}/events`]: () => [
      { file: "a.h264", begin: 1700000000 },
      { file: "b.h264", begin: 1700000005 },
    ],
  });
  const thumbs = await screen.findAllByAltText("Movimento");
  expect(thumbs).toHaveLength(2);
  expect(m.calls.find((c) => c.path === `${DEVICE}/events`)!.query.get("limit")).toBe("12");

  fireEvent.click(thumbs[0]!.closest("button")!);
  expect(document.querySelector("video")!.getAttribute("src")).toBe(`${DEVICE}/recordings/clip.mp4?file=a.h264`);
  expect(screen.queryByLabelText("Ativar áudio")).toBeNull();
  fireEvent.click(screen.getByText("Voltar ao vivo"));
  expect(document.querySelector("video")!.getAttribute("src")).toBe(`${DEVICE}/stream`);
});

test("live tab keeps the last events in the right column, not under the video", async () => {
  open({ [`GET ${DEVICE}/events`]: () => [{ file: "a.h264", begin: 1700000000 }] });
  const thumbnail = await screen.findByAltText("Movimento");
  expect(thumbnail.closest("aside")).toBeTruthy();
  expect(screen.getByText("Últimos eventos")).toBeTruthy();
});

test("live tab shows an empty events panel when the camera has no events", async () => {
  open({ [`GET ${DEVICE}/events`]: () => [] });
  await screen.findByText("Nenhum evento recente.");
});

test("events and history tabs render (their own behavior is covered in their own test files)", async () => {
  open();
  tab("Eventos");
  await screen.findByText("Nenhum evento.");
  tab("Histórico");
  await screen.findByText("Carregando...");
});

test("controls tab explains the feature is gone with the Frigate", async () => {
  open();
  tab("Controles");
  await screen.findByText("Esses controles dependiam do Frigate e ficaram indisponíveis com ele desligado.");
});

test("device tab shows the camera device behind the Frigate camera", async () => {
  open({ [`GET ${BY_FRIGATE}`]: fail });
  tab("Aparelho");
  await screen.findByText("Falha ao buscar a câmera");
});
