import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import { DeviceDrawerContent } from "@public/dashboards/tplink/component/DeviceDrawerContent/index";

import { act, cleanup, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, mock, test } from "bun:test";

import { fail, useApi } from "../../../../../helpers/dash-api";
import { renderWithProviders } from "../../../../../helpers/public-render";
import { pick } from "../../../../../helpers/select";

const iface = (id: string) => ({
  id, name: `if-${id}`, mac: "aa:bb", ip: "1.2.3.4", deviceId: "d", reservedIp: false, allowList: true,
});
const dev = (over: object = {}) => ({
  id: "d", name: "Dev", brand: "Brand", type: "client" as const, isController: false, interfaces: [iface("i1")], ...over,
});

let history: unknown = [];
let putFail = false;
let delFail = false;
let postFail = false;
let putDeviceFail = false;
const calls = useApi({
  "GET /api/tplink/devices/:id/history": () => history,
  "PUT /api/tplink/devices/:id": () => (putDeviceFail ? fail() : {}),
  "PUT /api/tplink/devices/:id/interface/:iid": () => (putFail ? fail() : {}),
  "DELETE /api/tplink/devices/:id/interface/:iid": () => (delFail ? fail() : {}),
  "POST /api/tplink/devices/:id/interface": () => (postFail ? fail() : {}),
});
afterEach(() => {
  cleanup();
  history = [];
  putFail = delFail = postFail = putDeviceFail = false;
});

const field = (label: string) =>
  screen.getAllByText(label, { selector: "label" }).at(-1)!.parentElement!.querySelector("input") as HTMLInputElement;

describe("DeviceDrawerContent", () => {
  test("client device: toggles, removal, add interface", async () => {
    const onChanged = mock(() => {});
    history = [
      { checkId: "1", createdAt: 2000, online: true },
      { checkId: "2", createdAt: 1000, online: false },
    ];
    renderWithProviders(<DeviceDrawerContent device={dev()} onChanged={onChanged} />);
    expect(screen.getByText("Carregando histórico...")).toBeTruthy();
    await screen.findByText("50% conectado no período");
    expect(screen.getByText("Cliente", { selector: "span:not([data-select-value])" })).toBeTruthy();

    fireEvent.click(screen.getByRole("switch", { name: "IP fixo" }));
    await waitFor(() => expect(onChanged).toHaveBeenCalledTimes(1));
    expect(calls.find((c) => c.method === "PUT")!.body).toEqual({ reservedIp: true });
    fireEvent.click(screen.getByRole("switch", { name: "Permitido" }));
    await waitFor(() => expect(calls.filter((c) => c.method === "PUT").at(-1)!.body).toEqual({ allowList: false }));
    putFail = true;
    fireEvent.click(screen.getByRole("switch", { name: "IP fixo" }));
    await screen.findByText("Falha ao atualizar interface");

    const trash = screen.getByLabelText("Remover a interface if-i1");
    fireEvent.click(trash);
    fireEvent.click(await screen.findByText("Cancelar"));
    await act(async () => {});
    expect(calls.some((c) => c.method === "DELETE")).toBe(false);
    delFail = true;
    fireEvent.click(trash);
    fireEvent.click(await screen.findByText("Confirmar"));
    await screen.findByText("Falha ao remover interface");
    delFail = false;
    const before = onChanged.mock.calls.length;
    fireEvent.click(trash);
    fireEvent.click(await screen.findByText("Confirmar"));
    await waitFor(() => expect(onChanged.mock.calls.length).toBe(before + 1));

    // new interface form
    fireEvent.click(screen.getByRole("button", { name: /Adicionar interface/ }));
    await screen.findByText("Preencha nome, MAC e IP");
    fireEvent.change(field("Nome"), { target: { value: "n" } });
    fireEvent.change(field("MAC"), { target: { value: "m" } });
    fireEvent.change(field("IP"), { target: { value: "i" } });
    postFail = true;
    fireEvent.click(screen.getByRole("button", { name: /Adicionar interface/ }));
    await screen.findByText("Falha ao criar interface");
    postFail = false;
    const b2 = onChanged.mock.calls.length;
    fireEvent.click(screen.getByRole("button", { name: /Adicionar interface/ }));
    await waitFor(() => expect(onChanged.mock.calls.length).toBe(b2 + 1));
    expect(field("Nome").value).toBe("");
  });

  test("controller router is read-only", async () => {
    renderWithProviders(
      <DeviceDrawerContent device={dev({ type: "router", isController: true })} onChanged={() => {}} />,
    );
    await screen.findByText("Sem histórico de conexão no período.");
    expect(screen.getByText("Controlador")).toBeTruthy();
    expect(screen.getByText("Roteador", { selector: "span:not([data-select-value])" })).toBeTruthy();
    expect(screen.getByText("Interface do controlador não pode ser editada.")).toBeTruthy();
    // the only switch is the controller flag in the edit form: no interface can be toggled
    expect(screen.getAllByRole("switch")).toHaveLength(1);
    expect(screen.queryByText("Adicionar interface")).toBeNull();
  });

  test("router without interfaces offers the form; null history becomes empty", async () => {
    history = null;
    renderWithProviders(<DeviceDrawerContent device={dev({ type: "router", interfaces: [] })} onChanged={() => {}} />);
    await screen.findByText("Sem histórico de conexão no período.");
    expect(screen.getByText("Nenhuma interface cadastrada.")).toBeTruthy();
    expect(within(document.body).getByText("Adicionar interface")).toBeTruthy();
  });

  test("shows the Tuya shortcut only when told there is a Tuya device", () => {
    const open = mock(() => {});
    renderWithProviders(<DeviceDrawerContent device={dev()} onChanged={() => {}} onOpenTuya={open} />);
    fireEvent.click(screen.getByText("Abrir na Tuya"));
    expect(open).toHaveBeenCalledTimes(1);
    cleanup();
    renderWithProviders(<DeviceDrawerContent device={dev()} onChanged={() => {}} />);
    expect(screen.queryByText("Abrir na Tuya")).toBeNull();
  });

  test("edits the device: name, brand, type and controller flag", async () => {
    const onChanged = mock(() => {});
    renderWithProviders(<DeviceDrawerContent device={dev()} onChanged={onChanged} />);
    await screen.findByText("Sem histórico de conexão no período.");
    const nameField = screen.getAllByText("Nome", { selector: "label" })[0]!.parentElement!.querySelector("input")!;
    fireEvent.change(nameField, { target: { value: "" } });
    fireEvent.click(screen.getByText("Salvar dispositivo"));
    await screen.findByText("Preencha nome e marca");

    fireEvent.change(nameField, { target: { value: "Novo nome" } });
    pick(screen.getByLabelText("Tipo"), "router");
    fireEvent.click(screen.getByLabelText("Este roteador é o controlador"));
    putDeviceFail = true;
    fireEvent.click(screen.getByText("Salvar dispositivo"));
    await screen.findByText("Falha ao salvar dispositivo");
    putDeviceFail = false;
    fireEvent.click(screen.getByText("Salvar dispositivo"));
    await screen.findByText("Dispositivo salvo");
    expect(calls.filter((c) => c.method === "PUT" && c.path.endsWith("/devices/d")).at(-1)!.body).toMatchObject({
      name: "Novo nome",
      type: "router",
      isController: true,
    });
    expect(onChanged).toHaveBeenCalled();
    // a client never carries the controller flag
    pick(screen.getByLabelText("Tipo"), "client");
    fireEvent.click(screen.getByText("Salvar dispositivo"));
    await waitFor(() =>
      expect(calls.filter((c) => c.method === "PUT" && c.path.endsWith("/devices/d")).at(-1)!.body).toMatchObject({
        type: "client",
        isController: false,
      }),
    );
  });

  test("edits an interface: validation, failure, success and cancel", async () => {
    const onChanged = mock(() => {});
    renderWithProviders(<DeviceDrawerContent device={dev()} onChanged={onChanged} />);
    await screen.findByText("Sem histórico de conexão no período.");
    fireEvent.click(screen.getByLabelText("Editar a interface if-i1"));
    const ifaceField = (label: string) =>
      within(screen.getByText("Salvar interface").parentElement!.parentElement!)
        .getByText(label, { selector: "label" })
        .parentElement!.querySelector("input")!;
    fireEvent.change(ifaceField("IP"), { target: { value: "" } });
    fireEvent.click(screen.getByText("Salvar interface"));
    await screen.findByText("Preencha nome, MAC e IP");
    fireEvent.change(ifaceField("IP"), { target: { value: "10.0.0.50" } });
    putFail = true;
    fireEvent.click(screen.getByText("Salvar interface"));
    await screen.findByText("Falha ao atualizar interface");
    putFail = false;
    fireEvent.click(screen.getByText("Salvar interface"));
    await waitFor(() => expect(onChanged).toHaveBeenCalledTimes(1));
    expect(calls.filter((c) => c.method === "PUT").at(-1)!.body).toMatchObject({ ip: "10.0.0.50" });
    expect(screen.queryByText("Salvar interface")).toBeNull(); // closed after saving
    fireEvent.click(screen.getByLabelText("Editar a interface if-i1"));
    fireEvent.click(within(screen.getByText("Salvar interface").parentElement!).getByText("Cancelar"));
    expect(screen.queryByText("Salvar interface")).toBeNull();
  });

  test("offers to remove the whole device only when the caller handles it", () => {
    const remove = mock(() => {});
    renderWithProviders(<DeviceDrawerContent device={dev()} onChanged={() => {}} onRemove={remove} />);
    fireEvent.click(screen.getByText("Remover dispositivo"));
    expect(remove).toHaveBeenCalledTimes(1);
    cleanup();
    renderWithProviders(<DeviceDrawerContent device={dev()} onChanged={() => {}} />);
    expect(screen.queryByText("Remover dispositivo")).toBeNull();
  });

  test("picks an icon (or back to automatic) and saves it with the device", async () => {
    renderWithProviders(<DeviceDrawerContent device={dev({ icon: "printer" })} onChanged={() => {}} />);
    await screen.findByText("Sem histórico de conexão no período.");
    expect(screen.getByLabelText("Impressora").getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByLabelText("Câmera"));
    expect(screen.getByLabelText("Câmera").getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByText("Salvar dispositivo"));
    await screen.findByText("Dispositivo salvo");
    expect(calls.filter((c) => c.method === "PUT" && c.path.endsWith("/devices/d")).at(-1)!.body).toMatchObject({ icon: "camera" });
    fireEvent.click(screen.getByLabelText("Automático"));
    fireEvent.click(screen.getByText("Salvar dispositivo"));
    await waitFor(() =>
      expect(calls.filter((c) => c.method === "PUT" && c.path.endsWith("/devices/d")).at(-1)!.body).toMatchObject({ icon: null }),
    );
  });
});
