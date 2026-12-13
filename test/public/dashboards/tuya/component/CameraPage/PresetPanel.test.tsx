import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, mock, spyOn, test } from "bun:test";

import { fail, useApi } from "../../../../../helpers/dash-api";
import { renderWithProviders } from "../../../../../helpers/public-render";

const { PresetPanel, THUMBNAIL_DELAY_MS } = await import("@public/dashboards/tuya/component/CameraPage/PresetPanel");

const LIST = [
  { Id: 1, PresetName: "Frente", thumbnailAt: 5000 },
  { Id: 3, PresetName: "Portão", thumbnailAt: null },
];
let linked: unknown = { id: "c1", name: "Câmera Frente" };
let list: unknown = LIST;
let saved: unknown = [...LIST, { Id: 2, PresetName: "Garagem" }];
let write: unknown = { ok: true };
let restart: unknown = { ok: true };
let thumb: unknown = { ok: true };
const calls = useApi({
  "GET /api/cameras/devices/by-frigate/:name": () => (typeof linked === "function" ? (linked as () => unknown)() : linked),
  "GET /api/cameras/devices/:id/presets": () => list,
  "POST /api/cameras/devices/:id/presets": () => saved,
  "POST /api/cameras/devices/:id/presets/:presetId/goto": () => write,
  "POST /api/cameras/devices/:id/presets/:presetId/thumbnail": () => thumb,
  "PUT /api/cameras/devices/:id/presets/:presetId": () => write,
  "DELETE /api/cameras/devices/:id/presets/:presetId": () => write,
  "POST /api/frigate/restart": () => restart,
});

afterEach(() => {
  cleanup();
  linked = { id: "c1", name: "Câmera Frente" };
  list = LIST;
  saved = [...LIST, { Id: 2, PresetName: "Garagem" }];
  write = { ok: true };
  restart = { ok: true };
  thumb = { ok: true };
});

const send = mock((_command: string) => {});
const writes = (suffix: string) => calls.filter((c) => c.method !== "GET" && c.path.endsWith(suffix));
const reads = () => calls.filter((c) => c.method === "GET" && c.path.endsWith("/presets")).length;
const render = async (frigatePresets: string[] = []) => {
  renderWithProviders(<PresetPanel name="frente" frigatePresets={frigatePresets} send={send} />);
  await screen.findByText("Frente");
};

test("a camera not linked to a device falls back to Frigate's presets", async () => {
  linked = fail(404, { error: "Câmera não ligada ao Frigate" });
  renderWithProviders(<PresetPanel name="frente" frigatePresets={["1"]} send={send} />);
  fireEvent.click(await screen.findByText("Posição 1"));
  expect(send).toHaveBeenCalledWith("preset_1");
  cleanup();
  const { container } = renderWithProviders(<PresetPanel name="frente" frigatePresets={[]} send={send} />);
  await waitFor(() => expect(calls.some((c) => c.path.includes("by-frigate"))).toBe(true));
  await Bun.sleep(10);
  expect(container.textContent).not.toContain("Posição");
});

test("a failure looking the camera up is shown instead of the fallback", async () => {
  linked = fail(500, { error: "banco fora do ar" });
  renderWithProviders(<PresetPanel name="frente" frigatePresets={["1"]} send={send} />);
  await screen.findByText("banco fora do ar");
  expect(screen.queryByText("Posição 1")).toBeNull();
  cleanup();
  linked = () => {
    throw new Error("rede");
  };
  renderWithProviders(<PresetPanel name="frente" frigatePresets={["1"]} send={send} />);
  await screen.findByText("Falha ao buscar a câmera");
});

test("lists the camera's presets with thumbnails, after placeholder rows", async () => {
  renderWithProviders(<PresetPanel name="frente" frigatePresets={[]} send={send} />);
  expect(screen.getByLabelText("Carregando posições")).toBeDefined();
  await screen.findByText("Frente");
  const img = screen.getByTitle("Ir para Frente").querySelector("img")!;
  expect(img.getAttribute("src")).toBe("/api/cameras/devices/c1/presets/1/thumbnail.jpg?t=5000");
  expect(screen.getByTitle("Ir para Portão").querySelector("img")).toBeNull();
});

test("an empty list invites to save; a read failure is shown", async () => {
  list = [];
  renderWithProviders(<PresetPanel name="frente" frigatePresets={[]} send={send} />);
  await screen.findByText(/Nenhuma posição salva/);
  cleanup();
  list = fail(503, { error: "Usuário ou senha incorretos" });
  renderWithProviders(<PresetPanel name="frente" frigatePresets={[]} send={send} />);
  await screen.findByText("Usuário ou senha incorretos");
});

// polls without waitFor: testing-library takes a spied setTimeout for jest fake timers
const until = async (check: () => boolean) => {
  for (let i = 0; i < 200 && !check(); i++) await Bun.sleep(5);
  expect(check()).toBe(true);
};

test("clicking a preset moves there; one without thumbnail gets it once the camera arrives", async () => {
  await render();
  const realSetTimeout = globalThis.setTimeout;
  const timers = spyOn(globalThis, "setTimeout").mockImplementation(((fn: () => void, ms?: number) =>
    realSetTimeout(fn, ms === THUMBNAIL_DELAY_MS ? 0 : ms)) as any);
  try {
    fireEvent.click(screen.getByText("Frente"));
    await until(() => writes("/presets/1/goto").length === 1);
    expect(writes("/thumbnail")).toHaveLength(0);

    fireEvent.click(screen.getByText("Portão"));
    await until(() => writes("/presets/3/thumbnail").length === 1 && reads() === 2);

    // a failed thumbnail does not reload
    thumb = fail(503, { error: "Câmera sem ligação com o Frigate" });
    fireEvent.click(screen.getByText("Portão"));
    await until(() => writes("/presets/3/thumbnail").length === 2);
    await Bun.sleep(20);
    expect(reads()).toBe(2);
  } finally {
    timers.mockRestore();
  }
  write = fail(503, { error: "Ret 607" });
  fireEvent.click(screen.getByText("Frente"));
  await screen.findByText("Ret 607");
});

test("saves the current position with undo; a failed save is reported", async () => {
  await render();
  fireEvent.change(screen.getByLabelText("Nome da nova posição"), { target: { value: " Garagem " } });
  fireEvent.click(screen.getByText("Salvar aqui"));
  await screen.findByText('Posição "Garagem" salva');
  expect(writes("/c1/presets")[0]!.body).toEqual({ name: "Garagem" });
  expect((screen.getByLabelText("Nome da nova posição") as HTMLInputElement).value).toBe("");
  fireEvent.click(screen.getByText("Desfazer"));
  await waitFor(() => expect(writes("/presets/2").map((c) => c.method)).toEqual(["DELETE"]));

  // nothing new in the reply: no undo
  saved = LIST;
  fireEvent.change(screen.getByLabelText("Nome da nova posição"), { target: { value: "Rua" } });
  fireEvent.click(screen.getByText("Salvar aqui"));
  await screen.findByText('Posição "Rua" salva');
  expect(screen.queryByText("Desfazer")).toBeNull();

  saved = fail(503, { error: "Já há uma sessão em andamento com esta câmera" });
  fireEvent.change(screen.getByLabelText("Nome da nova posição"), { target: { value: "Rua" } });
  fireEvent.click(screen.getByText("Salvar aqui"));
  await screen.findByText("Já há uma sessão em andamento com esta câmera");
});

test("renames in place: Enter saves, Escape or an unchanged name cancels, a failure keeps editing", async () => {
  await render();
  const edit = () => fireEvent.click(screen.getByLabelText("Renomear Frente"));
  const field = () => screen.getByLabelText("Novo nome para Frente");

  edit();
  fireEvent.keyDown(field(), { key: "Escape" });
  expect(screen.queryByLabelText("Novo nome para Frente")).toBeNull();
  edit();
  fireEvent.keyDown(field(), { key: "a" }); // other keys keep editing
  fireEvent.blur(field()); // same name: nothing written
  edit();
  fireEvent.change(field(), { target: { value: "  " } });
  fireEvent.submit(field());
  expect(writes("/presets/1")).toHaveLength(0);

  edit();
  write = fail(503, { error: "Ret 607" });
  fireEvent.change(field(), { target: { value: "Rua" } });
  fireEvent.submit(field());
  await screen.findByText("Ret 607");
  expect(field()).toBeDefined();
  write = { ok: true };
  fireEvent.submit(field());
  await waitFor(() => expect(screen.queryByLabelText("Novo nome para Frente")).toBeNull());
  expect(writes("/presets/1").at(-1)).toMatchObject({ method: "PUT", body: { name: "Rua" } });
});

test("deletes after asking, then offers to restart Frigate", async () => {
  await render();
  expect(screen.queryByText("Atualizar no Frigate")).toBeNull();
  fireEvent.click(screen.getByLabelText("Apagar Portão"));
  fireEvent.click(await screen.findByText("Cancelar"));
  expect(writes("/presets/3")).toHaveLength(0);
  fireEvent.click(screen.getByLabelText("Apagar Portão"));
  fireEvent.click(await screen.findByText("Confirmar"));
  await waitFor(() => expect(writes("/presets/3").map((c) => c.method)).toEqual(["DELETE"]));

  fireEvent.click(await screen.findByText("Atualizar no Frigate"));
  fireEvent.click(await screen.findByText("Cancelar"));
  expect(writes("/restart")).toHaveLength(0);
  restart = fail(502);
  fireEvent.click(screen.getByText("Atualizar no Frigate"));
  fireEvent.click(await screen.findByText("Confirmar"));
  await screen.findByText("Falha ao reiniciar o Frigate");
  restart = { ok: true };
  fireEvent.click(screen.getByText("Atualizar no Frigate"));
  fireEvent.click(await screen.findByText("Confirmar"));
  await screen.findByText("Frigate reiniciando; volta em uns 30 segundos");
  expect(screen.queryByText("Atualizar no Frigate")).toBeNull();
});
