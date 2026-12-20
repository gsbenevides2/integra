import React from "react";

import { DeviceGrid } from "@public/dashboards/tplink/component/DeviceGrid";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, mock, test } from "bun:test";

afterEach(cleanup);

const d = (id: string, name: string, type: "router" | "client", isController = false, macs = 1) => ({
  id, name, brand: "brand", type, isController,
  interfaces: Array.from({ length: macs }, (_, i) => ({ mac: `aa:0${i}`, ip: `10.0.0.${i}` })),
});
const devices = [
  d("c", "Zeta", "client", false, 2),
  d("a", "Alfa", "client", false, 0),
  d("ag", "Agente", "router"),
  d("ctl", "Controlador", "router", true),
];
const isOnline = (x: { id: string }) => x.id === "c" || x.id === "ctl";
const order = () => screen.getAllByRole("button", { name: /^Abrir / }).map((b) => b.getAttribute("aria-label"));

test("controller first, then agents, then clients by name; counts and details", () => {
  render(<DeviceGrid devices={devices} isOnline={isOnline} onOpen={() => {}} onRemove={() => {}} />);
  expect(order()).toEqual(["Abrir Controlador", "Abrir Agente", "Abrir Alfa", "Abrir Zeta"]);
  expect(screen.getByText("2 conectados")).toBeTruthy();
  expect(screen.getByText("2 desconectados")).toBeTruthy();
  expect(screen.getByText("10.0.0.0 · aa:00 (+1)")).toBeTruthy(); // the second interface is only counted
});

test("singular counts", () => {
  render(<DeviceGrid devices={[d("c", "Zeta", "client"), d("x", "X", "client")]} isOnline={(x) => x.id === "c"} onOpen={() => {}} onRemove={() => {}} />);
  expect(screen.getByText("1 conectado")).toBeTruthy();
  expect(screen.getByText("1 desconectado")).toBeTruthy();
});

test("the filter narrows the list, and says so when nothing is left", () => {
  render(<DeviceGrid devices={devices} isOnline={isOnline} onOpen={() => {}} onRemove={() => {}} />);
  const filter = screen.getByLabelText("Filtrar dispositivos");
  fireEvent.change(filter, { target: { value: "online" } });
  expect(order()).toEqual(["Abrir Controlador", "Abrir Zeta"]);
  fireEvent.change(filter, { target: { value: "offline" } });
  expect(order()).toEqual(["Abrir Agente", "Abrir Alfa"]);
  fireEvent.change(filter, { target: { value: "router" } });
  expect(order()).toEqual(["Abrir Controlador", "Abrir Agente"]);
  fireEvent.change(filter, { target: { value: "client" } });
  expect(order()).toEqual(["Abrir Alfa", "Abrir Zeta"]);
  cleanup();
  render(<DeviceGrid devices={[d("a", "Alfa", "client")]} isOnline={() => true} onOpen={() => {}} onRemove={() => {}} />);
  fireEvent.change(screen.getByLabelText("Filtrar dispositivos"), { target: { value: "offline" } });
  expect(screen.getByText("Nenhum dispositivo neste filtro.")).toBeTruthy();
});

test("opening and removing call back with the device; no devices says so", () => {
  const onOpen = mock(() => {});
  const onRemove = mock(() => {});
  render(<DeviceGrid devices={devices} isOnline={isOnline} onOpen={onOpen} onRemove={onRemove} />);
  fireEvent.click(screen.getByLabelText("Abrir Agente"));
  fireEvent.click(screen.getByLabelText("Remover Agente"));
  expect((onOpen.mock.calls[0] as unknown[])[0]).toMatchObject({ id: "ag" });
  expect((onRemove.mock.calls[0] as unknown[])[0]).toMatchObject({ id: "ag" });
  cleanup();
  render(<DeviceGrid devices={[]} isOnline={() => false} onOpen={() => {}} onRemove={() => {}} />);
  expect(screen.getByText("Nenhum dispositivo cadastrado.")).toBeTruthy();
});
