import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, setSystemTime, spyOn, test } from "bun:test";

import { fail, useApi } from "../../../../../../helpers/dash-api";
import { renderWithProviders } from "../../../../../../helpers/public-render";
import { pick } from "../../../../../../helpers/select";

const { DeviceTab } = await import("@public/dashboards/tuya/component/CameraPage/device/DeviceTab");

const frente = { id: "c1", name: "Câmera Frente", username: "admin", passwordHashed: true };
const ITEMS = {
  SystemInfo: { DeviceModel: "X2-WQ-BL" },
  "NetWork.Upnp": { Enable: false },
  "NetWork.Nat": { NatEnable: true, Addr: "secu100.net" },
  "NetWork.OnvifPwdCheckout": { Enable: false },
  "NetWork.NetCommon": { HostIP: "0x0A00A8C0", GateWay: "0x0100A8C0", MAC: "00:12:43:a3:92:16" },
  "NetWork.AlarmServer": [{ Enable: false, Server: { Address: "0x00000000" } }],
  "Camera.Param": [{ DayNightColor: "0x00000003", PictureFlip: "0x00000001", PictureMirror: "0x00000000" }],
  "AVEnc.VideoColor": [[{ VideoColorParam: { Brightness: 50, Contrast: 50, Saturation: 50 } }]],
  "Detect.MotionDetect": [{ Enable: true, Level: 3 }],
  Record: [{ RecordMode: "ClosedRecord" }],
  StorageInfo: [{ Partition: [{ DirverType: 0, Status: 0, TotalSpace: "0x7000", RemainSpace: "0x0", OldStartTime: "a", NewEndTime: "b" }] }],
  OPLogQuery: [{ Time: "2026-12-13 10:00:00", Type: "LogIn", User: "admin", Data: "a" }],
};
// what the API really sends; Eden must not turn it into a Date

let linked: unknown = frente;
let info: unknown = { name: "Câmera Frente", host: "192.168.0.10", items: ITEMS };
let imported: unknown = [{ frigate: "frente", status: "atualizada" }];
let write: unknown = { applied: [], skipped: [] };
let recordings: unknown = [];
let users: unknown = [{ Name: "admin", Group: "admin", Memo: "", Reserved: true, Sharable: true }];
let groups: unknown = [{ Name: "user", Memo: "User Group" }, { Name: "admin", Memo: "Administrator Group" }];
let userWrite: unknown = { ok: true };
let rebootReply: unknown = { ok: true };
const calls = useApi({
  "GET /api/cameras/devices/by-frigate/:name": () => linked,
  "POST /api/cameras/import-frigate": () => imported,
  "GET /api/cameras/devices/:id/info": () => info,
  "PUT /api/cameras/devices/:id": () => write,
  "POST /api/cameras/devices/:id/alarms": () => write,
  "POST /api/cameras/devices/:id/network-settings": () => write,
  "POST /api/cameras/devices/:id/settings": () => write,
  "GET /api/cameras/devices/:id/recordings": () => recordings,
  "POST /api/cameras/devices/:id/storage/format": () => write,
  "GET /api/cameras/devices/:id/users": () => users,
  "GET /api/cameras/devices/:id/groups": () => groups,
  "POST /api/cameras/devices/:id/users": () => userWrite,
  "DELETE /api/cameras/devices/:id/users/:name": () => userWrite,
  "POST /api/cameras/devices/:id/users/:name/password": () => userWrite,
  "POST /api/cameras/devices/:id/reboot": () => rebootReply,
});

afterEach(() => {
  setSystemTime();
  cleanup();
  linked = frente;
  info = { name: "Câmera Frente", host: "192.168.0.10", items: ITEMS };
  imported = [{ frigate: "frente", status: "atualizada" }];
  write = { applied: [], skipped: [] };
  recordings = [];
  users = [{ Name: "admin", Group: "admin", Memo: "", Reserved: true, Sharable: true }];
  groups = [{ Name: "user", Memo: "User Group" }, { Name: "admin", Memo: "Administrator Group" }];
  userWrite = { ok: true };
  rebootReply = { ok: true };
});

const type = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const paths = (suffix: string) => calls.filter((c) => c.method !== "GET" && c.path.endsWith(suffix));
const confirmDialog = async () => fireEvent.click(await screen.findByText("Confirmar"));
const render = async () => {
  renderWithProviders(<DeviceTab name="frente" />);
  await screen.findByText("X2-WQ-BL");
};

describe("DeviceTab", () => {
  test("not linked: imports from Frigate and then reads the camera", async () => {
    linked = fail(404, { error: "Câmera não ligada ao Frigate" });
    renderWithProviders(<DeviceTab name="frente" />);
    expect(screen.getByText("Carregando...")).toBeDefined();
    await screen.findByText("Aparelho não ligado");

    imported = fail(503, { error: "FRIGATE_CONFIG_PATH is not set" });
    fireEvent.click(screen.getByText("Importar do Frigate"));
    await screen.findByText("FRIGATE_CONFIG_PATH is not set");

    imported = [{ frigate: "frente", status: "atualizada" }];
    fireEvent.click(screen.getByText("Importar do Frigate"));
    await screen.findByText("frente: atualizada");
    linked = frente;
    // the import reloads the link: the device shows up
    fireEvent.click(screen.getByText("Importar do Frigate"));
    await screen.findByText("X2-WQ-BL");
  });

  test("a failure looking the camera up is shown, not taken as 'not linked'", async () => {
    linked = fail(500, { error: "banco fora do ar" });
    renderWithProviders(<DeviceTab name="frente" />);
    await screen.findByText("banco fora do ar");
    expect(screen.queryByText("Importar do Frigate")).toBeNull();
  });

  test("reads the camera into sections, reports read errors and shows the raw data", async () => {
    await render();
    expect(screen.getByText("Cabo (192.168.0.10)")).toBeDefined();
    expect(screen.getByText("Modo 3 (definido pelo app)")).toBeDefined(); // the select's placeholder
    expect(screen.getByText("Sensibilidade · 3 de 6")).toBeDefined();
    expect(screen.getByLabelText("Gravação no cartão").textContent).toBe("Desligada");
    expect(screen.getByText("2026-12-13 10:00:00")).toBeDefined(); // log time kept as text
    fireEvent.click(screen.getByText("Dados brutos"));
    await screen.findByText(/"DeviceModel": "X2-WQ-BL"/);
    fireEvent.keyDown(document, { key: "Escape" });

    info = fail(503, { error: "Usuário ou senha incorretos" });
    fireEvent.click(screen.getByText("Ler de novo"));
    await screen.findByText("Usuário ou senha incorretos");
    info = fail(500, "boom");
    fireEvent.click(screen.getByText("Ler de novo"));
    await screen.findByText("Falha ao ler a câmera");
  });

  test("shows placeholder cards while reading", async () => {
    renderWithProviders(<DeviceTab name="frente" />);
    expect(await screen.findByLabelText("Lendo a câmera")).toBeDefined();
    await screen.findByText("X2-WQ-BL");
  });

  test("a camera without image, motion or recording data still renders", async () => {
    info = { name: "x", host: "h", items: { SystemInfo: { DeviceModel: "X2-WQ-BL" }, "NetWork.AlarmServer": [{ Enable: true, Server: { Address: "0x1" } }] } };
    await render();
    expect(screen.queryByText("Ativar alarmes")).toBeNull();
    expect(screen.queryByLabelText("Modo dia/noite")).toBeNull();
    expect(screen.queryByLabelText("Gravação no cartão")).toBeNull();
  });

  test("credentials: an empty password keeps the stored one", async () => {
    await render();
    fireEvent.click(screen.getByText("Credenciais"));
    type("Usuário", "root");
    fireEvent.click(screen.getByText("Senha já está em hash (8 caracteres)"));
    fireEvent.click(screen.getAllByText("Salvar").at(-1)!);
    await waitFor(() => expect(paths("/c1")).toHaveLength(1));
    expect(paths("/c1")[0]!.body).toEqual({ username: "root", passwordHashed: false });

    fireEvent.click(screen.getByText("Credenciais"));
    type("Senha (vazio mantém a atual)", "nova");
    write = fail(500);
    fireEvent.click(screen.getAllByText("Salvar").at(-1)!);
    await screen.findByText("Falha ao salvar as credenciais");
    expect(paths("/c1")[1]!.body).toEqual({ username: "admin", passwordHashed: true, password: "nova" });
  });

  test("network settings and alarms ask before writing", async () => {
    await render();
    fireEvent.click(screen.getByText("Ajustes de rede"));
    fireEvent.click(await screen.findByText("Aplicar"));
    // untouched switches write nothing: only the NTP server is in the confirmation
    expect((await screen.findByText(/usar a\.st1\.ntp\.br como servidor NTP/)).textContent).not.toMatch(/UPnP|nuvem/);
    fireEvent.click(screen.getByText("Cancelar"));
    expect(paths("/network-settings")).toHaveLength(0);
    write = { applied: [], skipped: ["NetWork.TUTKIOTC"] };
    fireEvent.click(screen.getByText("Aplicar"));
    await confirmDialog();
    await screen.findByText("Ajustes gravados (sem suporte: NetWork.TUTKIOTC)");
    expect(paths("/network-settings")[0]!.body).toEqual({ ntpServer: "a.st1.ntp.br" });

    // the switches show the camera's state (UPnP off, cloud on); flipping them writes the opposite
    fireEvent.click(screen.getByText("Ajustes de rede"));
    const upnp = await screen.findByRole("switch", { name: "UPnP" });
    const cloud = screen.getByRole("switch", { name: "Nuvem/P2P (app iCSee)" });
    const onvifPassword = screen.getByRole("switch", { name: "Exigir senha no ONVIF" });
    expect([upnp.getAttribute("aria-checked"), cloud.getAttribute("aria-checked"), onvifPassword.getAttribute("aria-checked")]).toEqual([
      "false",
      "true",
      "false",
    ]);
    fireEvent.click(upnp);
    fireEvent.click(cloud);
    fireEvent.click(onvifPassword);
    fireEvent.click(screen.getByText("Aplicar"));
    await screen.findByText(/ligar o UPnP; desligar a nuvem\/P2P .*; exigir senha no ONVIF; usar a\.st1\.ntp\.br/);
    await confirmDialog();
    await waitFor(() => expect(paths("/network-settings")).toHaveLength(2));
    expect(paths("/network-settings")[1]!.body).toEqual({ upnp: true, cloud: false, onvifPassword: true, ntpServer: "a.st1.ntp.br" });
    await waitFor(() => expect(screen.queryByText("Ajustes de rede: Câmera Frente")).toBeNull());

    fireEvent.click(screen.getByText("Ajustes de rede"));
    type("Servidor NTP (vazio não altera)", " ");
    fireEvent.click(screen.getByText("Aplicar"));
    await waitFor(() => expect(screen.queryByText("Ajustes de rede: Câmera Frente")).toBeNull());
    fireEvent.click(screen.getByText("Ajustes de rede"));
    write = fail(503, { error: "Ret 607" });
    fireEvent.click(await screen.findByText("Aplicar"));
    await confirmDialog();
    await screen.findByText("Ret 607");
    fireEvent.keyDown(document, { key: "Escape" });

    fireEvent.click(screen.getByText("Ativar alarmes"));
    fireEvent.click(await screen.findByText("Cancelar"));
    expect(paths("/alarms")).toHaveLength(0);
    write = { enabled: [], skipped: ["Alarm.LoginFailed"] };
    fireEvent.click(screen.getByText("Ativar alarmes"));
    await confirmDialog();
    await screen.findByText("Alarmes ativados (sem suporte: Alarm.LoginFailed)");
    write = { enabled: [], skipped: [] };
    fireEvent.click(screen.getByText("Ativar alarmes"));
    await confirmDialog();
    await screen.findByText("Alarmes ativados");
    write = fail(500);
    fireEvent.click(screen.getByText("Ativar alarmes"));
    await confirmDialog();
    await screen.findByText("Falha ao ativar os alarmes");
  });

  test("image, motion and recording write on change, with undo", async () => {
    await render();
    const switchOf = (label: string) => screen.getByText(label).parentElement!.querySelector("button")!;

    // a mode the app set has no known value to go back to: no undo
    pick(screen.getByLabelText("Modo dia/noite"), "bw");
    await screen.findByText("Modo dia/noite: Preto e branco");
    expect(screen.queryByText("Desfazer")).toBeNull();
    expect(paths("/settings")[0]!.body).toEqual({ dayNight: "bw" });

    fireEvent.click(switchOf("Invertida"));
    await screen.findByText("Imagem invertida: desligado");
    expect(switchOf("Invertida").getAttribute("aria-checked")).toBe("false");
    fireEvent.click(screen.getByText("Desfazer"));
    await waitFor(() => expect(paths("/settings").at(-1)!.body).toEqual({ flip: true }));
    await waitFor(() => expect(switchOf("Invertida").getAttribute("aria-checked")).toBe("true"));

    fireEvent.change(screen.getByLabelText(/^Brilho/), { target: { value: "70" } });
    await screen.findByText("Brilho: 70");
    expect(paths("/settings").at(-1)!.body).toEqual({ brightness: 70 });
    fireEvent.change(screen.getByLabelText(/^Brilho/), { target: { value: "70" } }); // same value: no write
    fireEvent.change(screen.getByLabelText(/^Contraste/), { target: { value: "40" } });
    fireEvent.change(screen.getByLabelText(/^Saturação/), { target: { value: "30" } });
    fireEvent.change(screen.getByLabelText(/^Sensibilidade/), { target: { value: "5" } });
    fireEvent.click(switchOf("Espelhada"));
    await waitFor(() => expect(paths("/settings")).toHaveLength(8));

    // a failure puts the control back
    write = fail(503, { error: "Ret 607" });
    fireEvent.click(switchOf("Detecção de movimento na câmera"));
    await screen.findByText("Ret 607");
    expect(switchOf("Detecção de movimento na câmera").getAttribute("aria-checked")).toBe("true");

    // so does a setting the camera does not have
    write = { applied: [], skipped: ["Record"] };
    pick(screen.getByLabelText("Gravação no cartão"), "motion");
    await screen.findByText("Gravação no cartão: sem suporte nesta câmera");
    expect(screen.getByLabelText("Gravação no cartão").textContent).toBe("Desligada");
  });

  test("recordings list and SD card format", async () => {
    setSystemTime(new Date("2026-12-20T12:00:00"));
    await render();
    fireEvent.click(screen.getByText("Ver gravações"));
    fireEvent.click(screen.getByLabelText("Dia")); // opens the calendar on the current month
    fireEvent.click(screen.getByLabelText("12/12/2026"));
    fireEvent.click(screen.getByText("Listar"));
    await screen.findByText("Nenhuma gravação neste dia.");
    expect(calls.find((c) => c.path.endsWith("/recordings"))!.query).toEqual({ date: "2026-12-12" });
    // 01h-12h look like dates to Eden's parser: they must stay text
    const file = "/idea0/2026-12-13/001/08.00.00-08.05.00[R][@1][0].h264";
    recordings = [{ begin: "2026-12-13 08:00:00", end: "2026-12-13 08:05:00", size: 35117, file }];
    fireEvent.click(screen.getByText("Listar"));
    await screen.findByText("08:00:00 – 08:05:00");
    recordings = fail(503, { error: "Ret 607" });
    fireEvent.click(screen.getByText("Listar"));
    await screen.findByText("Ret 607");
    fireEvent.keyDown(document, { key: "Escape" });

    const prompt = spyOn(window, "prompt").mockReturnValueOnce("formatar");
    fireEvent.click(screen.getByText("Formatar cartão"));
    expect(paths("/storage/format")).toHaveLength(0);
    prompt.mockReturnValueOnce("FORMATAR");
    fireEvent.click(screen.getByText("Formatar cartão"));
    await screen.findByText("Cartão formatado");
    expect(paths("/storage/format")[0]!.body).toEqual({ confirm: "FORMATAR" });
    write = fail(503, { error: "A câmera não tem cartão SD" });
    prompt.mockReturnValueOnce("FORMATAR");
    fireEvent.click(screen.getByText("Formatar cartão"));
    await screen.findByText("A câmera não tem cartão SD");
    prompt.mockRestore();
  });

  test("reboot asks before writing", async () => {
    await render();
    fireEvent.click(screen.getByText("Reiniciar"));
    fireEvent.click(await screen.findByText("Cancelar"));
    expect(paths("/reboot")).toHaveLength(0);
    fireEvent.click(screen.getByText("Reiniciar"));
    await confirmDialog();
    await screen.findByText("Reiniciando a câmera...");
    expect(paths("/reboot")).toHaveLength(1);

    rebootReply = fail(503, { error: "DVRIP timeout" });
    fireEvent.click(screen.getByText("Reiniciar"));
    await confirmDialog();
    await screen.findByText("DVRIP timeout");
  });

  test("users: lists, creates, changes password and removes, with a load error shown", async () => {
    await render();
    fireEvent.click(screen.getByText("Usuários"));
    await screen.findByText("Criar usuário");
    expect(screen.queryByText("Remover")).toBeNull(); // the reserved admin account has no Remover button

    type("Novo usuário", "operador");
    type("Senha", "segredo");
    pick(screen.getByLabelText("Grupo"), "user");
    fireEvent.click(screen.getByText("Criar usuário"));
    await screen.findByText("Usuário criado na câmera");
    expect(paths("/users").at(-1)!.body).toEqual({ name: "operador", password: "segredo", group: "user" });

    // reopening reloads the list; the mock backend now has the created user too
    users = [...(users as any[]), { Name: "operador", Group: "user", Memo: "", Reserved: false, Sharable: true }];
    fireEvent.keyDown(document, { key: "Escape" });
    fireEvent.click(screen.getByText("Usuários"));
    await screen.findAllByText("Trocar senha");
    expect(screen.getAllByText("Remover")).toHaveLength(1); // only operador, not the reserved admin

    userWrite = fail(503, { error: "User already exists" });
    type("Novo usuário", "operador");
    type("Senha", "segredo");
    fireEvent.click(screen.getByText("Criar usuário"));
    await screen.findByText("User already exists");

    const prompt = spyOn(window, "prompt").mockReturnValueOnce(null);
    userWrite = { ok: true };
    fireEvent.click(screen.getAllByText("Trocar senha")[1]!);
    expect(paths("/password")).toHaveLength(0);
    prompt.mockReturnValueOnce("antiga").mockReturnValueOnce(null);
    fireEvent.click(screen.getAllByText("Trocar senha")[1]!);
    expect(paths("/password")).toHaveLength(0);
    prompt.mockReturnValueOnce("antiga").mockReturnValueOnce("nova");
    fireEvent.click(screen.getAllByText("Trocar senha")[1]!);
    await screen.findByText(/Senha alterada/);
    expect(paths("/password")[0]!.body).toEqual({ oldPassword: "antiga", newPassword: "nova" });
    prompt.mockRestore();

    fireEvent.click(screen.getByText("Remover"));
    fireEvent.click(await screen.findByText("Cancelar"));
    expect(paths("/users/operador")).toHaveLength(0);
    fireEvent.click(screen.getByText("Remover"));
    await confirmDialog();
    await screen.findByText("Usuário removido");

    userWrite = fail(503, { error: "User does not exist" });
    fireEvent.click(screen.getByText("Remover"));
    await confirmDialog();
    await screen.findByText("User does not exist");
    fireEvent.keyDown(document, { key: "Escape" });

    users = fail(503, { error: "Usuário ou senha incorretos" });
    fireEvent.click(screen.getByText("Usuários"));
    await screen.findByText("Usuário ou senha incorretos");
  });
});
