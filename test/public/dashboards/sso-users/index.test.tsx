// Must load first: the dashboards import this module back (cycle).
import "@public/components/GlobalDrawerContext";

import React from "react";

import { cleanup, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, test } from "bun:test";

import { fail, malformed, useApi } from "../../../helpers/dash-api";
import { renderWithMe } from "../../../helpers/me";

const { SsoUsersDashboard, ssoUsersDashboard } = await import("@public/dashboards/sso-users");

const user = (id: number, username: string, extra: Record<string, unknown> = {}) => ({
  id,
  username,
  name: "",
  email: "",
  active: true,
  allowed: false,
  member: false,
  admin: false,
  lastLogin: null,
  ...extra,
});

let list: unknown;
let creation: unknown;
let access: unknown;
const calls = useApi({
  "GET /api/sso-users/list": () => list,
  "POST /api/sso-users/create": () => creation,
  "PUT /api/sso-users/:id/access": () => access,
});
afterEach(() => {
  cleanup();
  list = creation = access = undefined;
});

const puts = () => calls.filter((c) => c.method === "PUT").map((c) => c.body);
const row = (name: string) => within(screen.getByRole("listitem", { name }));

test("shows who is allowed and changes access", async () => {
  list = [
    user(1, "ana", { allowed: true, member: true, name: "Ana", email: "ana@x.com" }),
    user(2, "bob"),
    user(3, "root", { allowed: true, admin: true }),
    user(4, "old", { active: false }),
    user(5, "gone", { active: false, member: true }),
  ];
  access = { ok: true };
  renderWithMe(<SsoUsersDashboard />);
  await screen.findByRole("listitem", { name: "ana" });
  expect(ssoUsersDashboard.name).toBe("Usuários");
  fireEvent.click(screen.getByLabelText("Abrir menu"));
  expect(row("ana").getByText("Liberado")).toBeTruthy();
  expect(row("bob").getByText("Sem acesso")).toBeTruthy();
  expect(row("root").queryByRole("button")).toBeNull();
  expect(row("old").getByText("Desativado")).toBeTruthy();
  expect(row("old").queryByRole("button")).toBeNull();
  expect(row("gone").getByText("Remover acesso")).toBeTruthy();

  fireEvent.click(row("bob").getByText("Liberar"));
  await waitFor(() => expect(puts()).toEqual([{ allowed: true }]));

  fireEvent.click(row("ana").getByText("Remover acesso"));
  fireEvent.click(await screen.findByRole("button", { name: /cancelar/i }));
  expect(puts()).toHaveLength(1);
  access = fail(409, { error: "Você não pode remover o próprio acesso" });
  fireEvent.click(row("ana").getByText("Remover acesso"));
  fireEvent.click(await screen.findByRole("button", { name: /confirmar/i }));
  await screen.findByText("Você não pode remover o próprio acesso");

  access = malformed();
  fireEvent.click(row("bob").getByText("Liberar"));
  await screen.findByText("Falha ao alterar o acesso");
});

test("registers a user and shows the password once", async () => {
  list = [];
  renderWithMe(<SsoUsersDashboard />);
  await screen.findByText("Cadastrar usuário");
  const fill = () => {
    fireEvent.change(screen.getByLabelText("Usuário"), { target: { value: "carol" } });
    fireEvent.change(screen.getByLabelText("Nome"), { target: { value: "Carol" } });
  };
  const submit = () => fireEvent.submit(screen.getByText("Cadastrar").closest("form")!);

  creation = fail(409, { error: "Este nome de usuário já existe" });
  fill();
  submit();
  await screen.findByText("Este nome de usuário já existe");

  creation = fail(500);
  submit();
  await screen.findByText("Falha ao cadastrar o usuário");

  cleanup();
  renderWithMe(<SsoUsersDashboard />);
  await screen.findByText("Cadastrar usuário");
  creation = malformed();
  fill();
  submit();
  await screen.findByText("Falha ao cadastrar o usuário");

  creation = { id: 9, password: "Temp-123" };
  fireEvent.click(screen.getByRole("switch"));
  submit();
  const secret = await screen.findByText("Temp-123");
  expect(secret.getAttribute("data-o2-privacy")).toBe("hidden");
  expect(calls.filter((c) => c.method === "POST").at(-1)!.body).toEqual({
    username: "carol",
    name: "Carol",
    email: "",
    allowed: false,
  });
  fireEvent.click(screen.getByText("Já copiei"));
  expect(screen.queryByText("Temp-123")).toBeNull();
});

test("handles failures and missing permission", async () => {
  list = fail(503, { error: "Integração com o Authentik não configurada" });
  renderWithMe(<SsoUsersDashboard />);
  await screen.findByText("Integração com o Authentik não configurada");
  list = malformed();
  fireEvent.click(screen.getByText("Tentar novamente"));
  await screen.findByText("Não foi possível carregar os usuários");
  cleanup();
  list = fail(403, { error: "Access Denied" });
  renderWithMe(<SsoUsersDashboard />);
  await waitFor(() => expect(screen.queryByText("Carregando usuários...")).toBeNull());
  expect(screen.queryByText("Cadastrar usuário")).toBeNull();
});
