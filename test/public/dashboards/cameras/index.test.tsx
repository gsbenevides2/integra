import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { cleanup, fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, test } from "bun:test";

import { fail, useApi } from "../../../helpers/dash-api";
import { renderWithProviders } from "../../../helpers/public-render";

const { CamerasDashboard, camerasDashboard } = await import("@public/dashboards/cameras/index");

let reply: unknown = [];
const api = useApi({ "GET /api/cameras/discovery": () => reply, "GET /api/cameras/devices": () => [] });

afterEach(() => {
  cleanup();
  reply = [];
});

describe("CamerasDashboard", () => {
  test("lists cameras, answering interfaces and silent ones", async () => {
    reply = [
      {
        hostName: "camera_1dd2",
        serial: "s",
        version: "V5.00",
        buildDate: "2023-12-15",
        deviceName: "Câmera frente",
        interfaces: [
          { mac: "48:9A:5B:57:1D:D2", ip: "192.168.0.13", gateway: "", submask: "", registeredName: "Wi-Fi" },
          { mac: "AA:AA:AA:AA:AA:AA", ip: "192.168.0.99", gateway: "", submask: "", registeredName: null },
        ],
        silent: [{ name: "Cabo", mac: "00:12:43:A3:92:16", ip: "192.168.0.10" }],
      },
      { hostName: "camera_fd26", serial: "", version: "V5.03", buildDate: "", deviceName: null, interfaces: [], silent: [] },
    ];
    const { unmount } = renderWithProviders(<CamerasDashboard />);
    expect(camerasDashboard.id).toBe("cameras");
    screen.getByText("Procurando câmeras na rede…");
    await screen.findByText("Câmera frente");
    screen.getByText("✅ Wi-Fi");
    screen.getByText("✅ Não cadastrada");
    screen.getByText("⚠️ Cabo não respondeu");
    screen.getAllByText("camera_fd26");
    fireEvent.click(screen.getByText("Buscar"));
    expect(api.length).toBeGreaterThanOrEqual(1);
    fireEvent.click(screen.getByLabelText("Abrir menu"));
    unmount();
  });

  test("empty and error states", async () => {
    renderWithProviders(<CamerasDashboard />);
    await screen.findByText("Nenhuma câmera respondeu.");
    cleanup();
    reply = fail();
    renderWithProviders(<CamerasDashboard />);
    await screen.findByText("Falha ao buscar as câmeras");
  });
});
