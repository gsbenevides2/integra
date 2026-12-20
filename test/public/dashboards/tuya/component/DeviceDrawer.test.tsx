import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { TuyaDeviceDrawer } from "@public/dashboards/tuya/component/DeviceDrawer";

import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, mock, test } from "bun:test";

import { fail, useApi } from "../../../../helpers/dash-api";
import { renderWithProviders } from "../../../../helpers/public-render";
import { device } from "../../../../helpers/tuya-fixtures";

let devices: unknown[] = [];
let commandFails = false;
const calls = useApi({
  "GET /api/tuya/devices": () => devices,
  "GET /api/tuya/devices/:id/history": () => ({ snapshots: [] }),
  "POST /api/tuya/devices/:id/command": () => (commandFails ? fail() : { power: false, online: true }),
});
afterEach(() => {
  cleanup();
  devices = [];
  commandFails = false;
});

test("loads the device by id, shows its drawer, and applies a command", async () => {
  devices = [device({ id: "d1", name: "Lâmpada Gui" }), device({ id: "d2", name: "Outra" })];
  renderWithProviders(<TuyaDeviceDrawer deviceId="d1" onClose={() => {}} />);
  await screen.findByRole("heading", { name: "Lâmpada Gui", level: 2 });
  expect(screen.queryByText("Outra")).toBeNull();
  fireEvent.click(screen.getByLabelText("Desligar"));
  await waitFor(() => expect(calls.some((c) => c.method === "POST")).toBe(true));
});

test("a failed command reverts the state and warns", async () => {
  devices = [device({ id: "d1", name: "Lâmpada Gui" })];
  commandFails = true;
  renderWithProviders(<TuyaDeviceDrawer deviceId="d1" onClose={() => {}} />);
  await screen.findByRole("heading", { name: "Lâmpada Gui", level: 2 });
  fireEvent.click(screen.getByLabelText("Desligar"));
  await screen.findByText('Falha ao comandar "Lâmpada Gui"');
});

test("nothing is shown without an id, or when the device is gone", async () => {
  const onClose = mock(() => {});
  const { rerender } = renderWithProviders(<TuyaDeviceDrawer deviceId={null} onClose={onClose} />);
  expect(document.querySelector("[data-drawer-open]")).toBeNull();
  rerender(<TuyaDeviceDrawer deviceId="missing" onClose={onClose} />);
  await waitFor(() => expect(calls.some((c) => c.path.includes("/api/tuya/devices"))).toBe(true));
  expect(document.querySelector("[data-drawer-open]")).toBeNull();
});
