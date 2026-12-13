import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, spyOn, test } from "bun:test";

import { fail, useApi } from "../../../../../../helpers/dash-api";
import { renderWithProviders } from "../../../../../../helpers/public-render";

const { DeviceTab } = await import("@public/dashboards/tuya/component/CameraPage/device/DeviceTab");

const frente = { id: "c1", name: "Câmera Frente", username: "admin", passwordHashed: true };
const ITEMS = {
  SystemInfo: { DeviceModel: "X2-WQ-BL" },
  "NetWork.NetCommon": { HostIP: "0x0A00A8C0", GateWay: "0x0100A8C0", MAC: "00:12:43:a3:92:16" },
  "NetWork.AlarmServer": [{ Enable: false, Server: { Address: "0x00000000" } }],
  "Camera.Param": [{ DayNightColor: "0x00000003", PictureFlip: "0x00000001", PictureMirror: "0x00000000" }],
  "AVEnc.VideoColor": [[{ VideoColorParam: { Brightness: 50, Contrast: 50, Saturation: 50 } }]],
  "Detect.MotionDetect": [{ Enable: true, Level: 3 }],
  Record: [{ RecordMode: "ClosedRecord" }],
  "Uart.PTZPreset": [[{ Id: 1, PresetName: "Frente" }]],
  StorageInfo: [{ Partition: [{ DirverType: 0, Status: 0, TotalSpace: "0x7000", RemainSpace: "0x0", OldStartTime: "a", NewEndTime: "b" }] }],
  OPLogQuery: [{ Time: "2026-12-13 10:00:00", Type: "LogIn", User: "admin", Data: "a" }],
};
// what the API really sends; Eden must not turn it into a Date

let linked: unknown = frente;
let info: unknown = { name: "Câmera Frente", host: "192.168.0.10", items: ITEMS };
let imported: unknown = [{ frigate: "frente", status: "atualizada" }];
let write: unknown = { applied: [], skipped: [] };
let presets: unknown = [];
let recordings: unknown = [];
const calls = useApi({
  "GET /api/cameras/devices/by-frigate/:name": () => linked,
  "POST /api/cameras/import-frigate": () => imported,
  "GET /api/cameras/devices/:id/info": () => info,
  "PUT /api/cameras/devices/:id": () => write,
  "POST /api/cameras/devices/:id/alarms": () => write,
  "POST /api/cameras/devices/:id/network-settings": () => write,
  "POST /api/cameras/devices/:id/settings": () => write,
  "POST /api/cameras/devices/:id/presets": () => presets,
  "PUT /api/cameras/devices/:id/presets/:presetId": () => presets,
  "DELETE /api/cameras/devices/:id/presets/:presetId": () => presets,
  "GET /api/cameras/devices/:id/recordings": () => recordings,
  "POST /api/cameras/devices/:id/storage/format": () => write,
});

afterEach(() => {
  cleanup();
  linked = frente;
  info = { name: "Câmera Frente", host: "192.168.0.10", items: ITEMS };
  imported = [{ frigate: "frente", status: "atualizada" }];
  write = { applied: [], skipped: [] };
  presets = [];
  recordings = [];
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
    expect(screen.getByText("Modo 3 (definido pelo app)")).toBeDefined();
    expect(screen.getByText("Ligada, sensibilidade 3 de 6")).toBeDefined();
    expect(screen.getByText("Desligada")).toBeDefined(); // recording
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

  test("a camera without presets, image or motion data still renders", async () => {
    info = { name: "x", host: "h", items: { SystemInfo: { DeviceModel: "X2-WQ-BL" }, "NetWork.AlarmServer": [{ Enable: true, Server: { Address: "0x1" } }] } };
    await render();
    expect(screen.queryByText("Posições (PTZ)")).toBeNull();
    expect(screen.queryByText("Ativar alarmes")).toBeNull();
    fireEvent.click(screen.getByText("Ajustar"));
    fireEvent.click(await screen.findByText("Aplicar"));
    await waitFor(() => expect(screen.queryByText("Imagem, movimento e gravação: Câmera Frente")).toBeNull());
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
    await screen.findByText(/desligar o UPnP; desligar a nuvem\/P2P .*; usar a\.st1\.ntp\.br como servidor NTP/);
    fireEvent.click(screen.getByText("Cancelar"));
    expect(paths("/network-settings")).toHaveLength(0);
    write = { applied: [], skipped: ["NetWork.TUTKIOTC"] };
    fireEvent.click(screen.getByText("Aplicar"));
    await confirmDialog();
    await screen.findByText("Ajustes gravados (sem suporte: NetWork.TUTKIOTC)");
    expect(paths("/network-settings")[0]!.body).toEqual({ disableUpnp: true, disableCloud: true, ntpServer: "a.st1.ntp.br" });

    fireEvent.click(screen.getByText("Ajustes de rede"));
    fireEvent.click(await screen.findByText("Desligar UPnP"));
    fireEvent.click(screen.getByText("Desligar nuvem/P2P"));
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

  test("image, motion and recording: only what changed, after a confirmation", async () => {
    await render();
    const open = async () => {
      fireEvent.click(screen.getByText("Ajustar"));
      await screen.findByText("Imagem, movimento e gravação: Câmera Frente");
    };
    await open();
    fireEvent.click(screen.getByText("Aplicar")); // nothing changed: no write
    await waitFor(() => expect(screen.queryByText("Imagem, movimento e gravação: Câmera Frente")).toBeNull());

    await open();
    type("Modo dia/noite", "bw");
    fireEvent.click(screen.getByText("Imagem invertida (de cabeça para baixo)"));
    fireEvent.click(screen.getByText("Imagem espelhada"));
    type("Brilho (0 a 100)", "70");
    type("Contraste (0 a 100)", "40");
    type("Saturação (0 a 100)", "30");
    fireEvent.click(screen.getByText("Detecção de movimento na câmera"));
    type("Sensibilidade (1 a 6)", "5");
    type("Gravação no cartão SD", "motion");
    fireEvent.click(screen.getByText("Aplicar"));
    await screen.findByText(/modo dia\/noite: Preto e branco; imagem invertida: não; imagem espelhada: sim; brilho: 70.*gravação no cartão: Só com movimento/);
    fireEvent.click(screen.getByText("Cancelar"));
    expect(paths("/settings")).toHaveLength(0);
    write = { applied: [], skipped: ["Record"] };
    fireEvent.click(screen.getByText("Aplicar"));
    await confirmDialog();
    await screen.findByText("Ajustes gravados (sem suporte: Record)");
    expect(paths("/settings")[0]!.body).toEqual({
      dayNight: "bw",
      flip: false,
      mirror: true,
      brightness: 70,
      contrast: 40,
      saturation: 30,
      motionDetection: false,
      motionLevel: 5,
      recordMode: "motion",
    });

    await open();
    type("Brilho (0 a 100)", "10");
    write = { applied: ["AVEnc.VideoColor"], skipped: [] };
    fireEvent.click(screen.getByText("Aplicar"));
    await confirmDialog();
    await screen.findByText("Ajustes gravados");
    await open();
    type("Brilho (0 a 100)", "11");
    write = fail(503, { error: "Ret 607" });
    fireEvent.click(screen.getByText("Aplicar"));
    await confirmDialog();
    await screen.findByText("Ret 607");
  });

  test("presets: save the current position, rename and delete", async () => {
    await render();
    const prompt = spyOn(window, "prompt");
    type("Salvar a posição atual como", "Garagem");
    fireEvent.click(screen.getByText("Salvar"));
    fireEvent.click(await screen.findByText("Cancelar"));
    expect(paths("/presets")).toHaveLength(0);
    fireEvent.click(screen.getByText("Salvar"));
    await confirmDialog();
    await screen.findByText("Posição salva");
    expect(paths("/presets")[0]!.body).toEqual({ name: "Garagem" });

    prompt.mockReturnValueOnce(null);
    fireEvent.click(screen.getByText("Renomear"));
    prompt.mockReturnValueOnce("Frente");
    fireEvent.click(screen.getByText("Renomear"));
    expect(paths("/presets/1")).toHaveLength(0);
    prompt.mockReturnValueOnce(" Rua ");
    fireEvent.click(screen.getByText("Renomear"));
    await screen.findByText("Posição renomeada");
    expect(paths("/presets/1")[0]).toMatchObject({ method: "PUT", body: { name: "Rua" } });

    fireEvent.click(screen.getByText("Apagar"));
    fireEvent.click(await screen.findByText("Cancelar"));
    presets = fail(503, { error: "OPPTZControl: Ret 607" });
    fireEvent.click(screen.getByText("Apagar"));
    await confirmDialog();
    await screen.findByText("OPPTZControl: Ret 607");
    expect(paths("/presets/1").map((c) => c.method)).toEqual(["PUT", "DELETE"]);
    prompt.mockRestore();
  });

  test("recordings list and SD card format", async () => {
    await render();
    fireEvent.click(screen.getByText("Ver gravações"));
    type("Dia", "2026-12-12");
    fireEvent.click(screen.getByText("Listar"));
    await screen.findByText("Nenhuma gravação neste dia.");
    expect(calls.find((c) => c.path.endsWith("/recordings"))!.query).toEqual({ date: "2026-12-12" });
    // 01h-12h look like dates to Eden's parser: they must stay text
    recordings = [{ begin: "2026-12-13 08:00:00", end: "2026-12-13 08:05:00", size: 35117 }];
    fireEvent.click(screen.getByText("Listar"));
    await screen.findByText("08:00:00 – 08:05:00");
    expect(screen.getByText("34 MB")).toBeDefined();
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
});
