import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, test } from "bun:test";

import { fail, useApi } from "../../../helpers/dash-api";
import { renderWithProviders } from "../../../helpers/public-render";

const { RegisteredCameras } = await import("@public/dashboards/cameras/RegisteredCameras");

const frente = { id: "c1", name: "frente", tplinkDeviceId: "d1", username: "admin", passwordHashed: true };
let tplinkDevices: unknown = [
  { id: "d1", name: "Câmera Frente", type: "client" },
  { id: "d2", name: "Câmera Trás", type: "client" },
  { id: "r1", name: "Roteador", type: "router" },
];
let list: unknown = [frente];
let write: unknown = { id: "c1" };
let info: unknown = { name: "frente", host: "h", items: { "NetWork.Upnp": { Enable: false } } };
const calls = useApi({
  "GET /api/cameras/devices": () => list,
  "GET /api/tplink/devices": () => tplinkDevices,
  "POST /api/cameras/devices": () => write,
  "PUT /api/cameras/devices/:id": () => write,
  "DELETE /api/cameras/devices/:id": () => write,
  "GET /api/cameras/devices/:id/info": () => info,
});

afterEach(() => {
  cleanup();
  list = [frente];
  write = { id: "c1" };
  info = { name: "frente", host: "h", items: { "NetWork.Upnp": { Enable: false } } };
});

const type = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });

describe("RegisteredCameras", () => {
  test("registers a camera with the hashed-password flag", async () => {
    list = [];
    renderWithProviders(<RegisteredCameras />);
    fireEvent.click(screen.getByText("Cadastrar"));
    await screen.findByText("Câmera Trás");
    expect(screen.queryByText("Roteador")).toBeNull();
    type("Aparelho no TP-Link", "d2");
    type("Usuário", "root");
    type("Senha", "segredo");
    fireEvent.click(screen.getByText("Senha já está em hash (8 caracteres)"));
    fireEvent.click(screen.getByText("Salvar"));
    await waitFor(() => expect(calls.some((c) => c.method === "POST")).toBe(true));
    expect(calls.find((c) => c.method === "POST")!.body).toEqual({
      tplinkDeviceId: "d2",
      username: "root",
      passwordHashed: true,
      password: "segredo",
    });
  });

  test("editing with an empty password keeps the stored one; save errors toast", async () => {
    renderWithProviders(<RegisteredCameras />);
    fireEvent.click(await screen.findByText("Editar"));
    await screen.findByText("Câmera Frente");
    type("Usuário", "root");
    fireEvent.click(screen.getByText("Salvar"));
    await waitFor(() => expect(calls.some((c) => c.method === "PUT")).toBe(true));
    expect(calls.find((c) => c.method === "PUT")!.body).not.toHaveProperty("password");

    write = fail();
    fireEvent.click(await screen.findByText("Editar"));
    await screen.findByText("Câmera Frente");
    type("Senha (vazio mantém a atual)", "nova");
    fireEvent.click(screen.getByText("Salvar"));
    await screen.findByText("Falha ao salvar a câmera");
    fireEvent.keyDown(document, { key: "Escape" });
  });

  test("reads the configuration and shows it; shows the camera error", async () => {
    renderWithProviders(<RegisteredCameras />);
    fireEvent.click(await screen.findByText("Ler configuração"));
    await screen.findByText("Configuração: frente");
    screen.getByText(/"Enable": false/);
    fireEvent.keyDown(document, { key: "Escape" });

    info = fail(503, { error: "Usuário ou senha incorretos" });
    fireEvent.click(screen.getByText("Ler configuração"));
    await screen.findByText("Usuário ou senha incorretos");
    info = fail(503, "boom");
    fireEvent.click(screen.getByText("Ler configuração"));
    await screen.findByText("Falha ao ler a câmera");
  });

  test("toasts when the TP-Link devices cannot be listed", async () => {
    tplinkDevices = fail();
    renderWithProviders(<RegisteredCameras />);
    fireEvent.click(screen.getByText("Cadastrar"));
    await screen.findByText("Falha ao listar os aparelhos do TP-Link");
    tplinkDevices = [{ id: "d1", name: "Câmera Frente", type: "client" }];
  });

  test("removes after confirming; list and delete errors toast", async () => {
    renderWithProviders(<RegisteredCameras />);
    fireEvent.click(await screen.findByText("Remover"));
    fireEvent.click(await screen.findByText("Cancelar"));
    fireEvent.click(screen.getByText("Remover"));
    fireEvent.click(await screen.findByText("Confirmar"));
    await waitFor(() => expect(calls.some((c) => c.method === "DELETE")).toBe(true));

    write = fail();
    fireEvent.click(screen.getByText("Remover"));
    fireEvent.click(await screen.findByText("Confirmar"));
    await screen.findByText("Falha ao remover a câmera");
    cleanup();

    list = fail();
    renderWithProviders(<RegisteredCameras />);
    await screen.findByText("Falha ao listar as câmeras cadastradas");
  });
});
