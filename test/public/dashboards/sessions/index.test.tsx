// Must load first: the dashboards import this module back (cycle).
import "@public/components/GlobalDrawerContext";

import React from "react";

import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test } from "bun:test";

import { fail, malformed, useApi } from "../../../helpers/dash-api";
import { ME_FIXTURE, renderWithMe } from "../../../helpers/me";
import { pick } from "../../../helpers/select";

const { deviceName, SessionsDashboard, sessionsDashboard } = await import("@public/dashboards/sessions");

const session = (extra: Record<string, unknown>) => ({
  id: "s1",
  ip: "10.0.0.1",
  userAgent: "Mozilla/5.0 (Windows NT 10.0) Chrome/140 Safari/537",
  createdAt: "2026-01-01T10:00:00.000Z",
  lastSeenAt: "2026-01-02T10:00:00.000Z",
  expiresAt: null,
  endedAt: null,
  status: "active",
  persistent: false,
  current: false,
  ...extra,
});

let mine: unknown;
let others: unknown;
let users: unknown;
let removal: unknown;
const calls = useApi({
  "GET /api/sessions/mine": () => mine,
  "DELETE /api/sessions/mine/:id": () => removal,
  "GET /api/sessions/users": () => users,
  "GET /api/sessions/users/:id": () => others,
  "DELETE /api/sessions/users/:id/:sessionId": () => removal,
});
afterEach(() => {
  cleanup();
  mine = others = users = removal = undefined;
});

const deletes = () => calls.filter((c) => c.method === "DELETE").map((c) => c.path);
const viewer = { ...ME_FIXTURE, routes: ["GET /api/sessions/users", "GET /api/sessions/users/:id"] };
const manager = { ...viewer, routes: [...viewer.routes, "DELETE /api/sessions/users/:id/:sessionId"] };

test("names the device out of the user agent", () => {
  expect(deviceName(null)).toBe("Dispositivo desconhecido");
  expect(deviceName("X (Windows) Chrome/1")).toBe("Chrome no Windows");
  expect(deviceName("Firefox/1")).toBe("Firefox");
  expect(deviceName("(Android)")).toBe("Android");
  expect(deviceName("curl/8")).toBe("curl/8");
  expect(sessionsDashboard.name).toBe("Sessões");
});

test("shows the history and ends a session after confirming", async () => {
  mine = [
    session({ current: true, persistent: true }),
    session({ id: "s2", status: "logout", endedAt: "2026-01-03T10:00:00.000Z", ip: null }),
  ];
  removal = { ok: true };
  renderWithMe(<SessionsDashboard />);
  await screen.findByText("Este navegador");
  expect(screen.getByText("Saiu")).toBeTruthy();
  expect(screen.getByText("IP: desconhecido")).toBeTruthy();
  expect(screen.getByText("Manter conectado")).toBeTruthy();
  expect(screen.queryByText("Usuário")).toBeNull();
  fireEvent.click(screen.getByLabelText("Abrir menu"));

  fireEvent.click(screen.getByText("Encerrar"));
  await screen.findByText(/Você vai sair deste navegador/);
  fireEvent.click(screen.getByRole("button", { name: /cancelar/i }));
  expect(deletes()).toEqual([]);

  fireEvent.click(screen.getByText("Encerrar"));
  fireEvent.click(await screen.findByRole("button", { name: /confirmar/i }));
  await waitFor(() => expect(deletes()).toEqual(["/api/sessions/mine/s1"]));
});

test("a manager picks another user and ends their session", async () => {
  mine = [];
  users = [{ id: "u2", username: "bob" }];
  others = [session({})];
  removal = fail(500);
  renderWithMe(<SessionsDashboard />, manager);
  await screen.findByText("Nenhuma sessão registrada.");
  await waitFor(() => expect(calls.some((c) => c.path === "/api/sessions/users")).toBe(true));
  await new Promise((r) => setTimeout(r, 20));
  pick(screen.getByLabelText("Usuário"), "u2");
  fireEvent.click(await screen.findByText("Encerrar"));
  fireEvent.click(await screen.findByRole("button", { name: /confirmar/i }));
  await screen.findByText("Falha ao encerrar a sessão");
  expect(deletes()).toEqual(["/api/sessions/users/u2/s1"]);
});

test("without the end grant another user's sessions are read-only", async () => {
  mine = [];
  users = [{ id: "u2", username: "bob" }];
  others = [session({})];
  renderWithMe(<SessionsDashboard />, viewer);
  await screen.findByText("Nenhuma sessão registrada.");
  await new Promise((r) => setTimeout(r, 20));
  pick(screen.getByLabelText("Usuário"), "u2");
  await screen.findByText("Ativa");
  expect(screen.queryByText("Encerrar")).toBeNull();
});

test("reports load failures and lets the user retry", async () => {
  mine = fail(500);
  renderWithMe(<SessionsDashboard />);
  await screen.findByText("Não foi possível carregar as sessões");
  mine = malformed();
  fireEvent.click(screen.getByText("Tentar novamente"));
  await screen.findByText("Não foi possível carregar as sessões");
});

test("a failed user list is reported", async () => {
  mine = [];
  users = malformed();
  renderWithMe(<SessionsDashboard />, manager);
  await screen.findByText("Falha ao listar os usuários");
});
