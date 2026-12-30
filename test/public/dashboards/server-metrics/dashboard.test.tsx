import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { act, cleanup, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterAll, afterEach, describe, expect, mock, test } from "bun:test";

import { fail, fakeRecharts, useApi } from "../../../helpers/dash-api";
import { renderWithProviders } from "../../../helpers/public-render";
import { pick } from "../../../helpers/select";

const realRecharts = { ...(await import("recharts")) };
const realXterm = { ...(await import("@xterm/xterm")) };
const realFit = { ...(await import("@xterm/addon-fit")) };
mock.module("recharts", () => fakeRecharts(React));

const terminals: FakeTerminal[] = [];
class FakeTerminal {
  cols = 80;
  rows = 24;
  options: Record<string, unknown> = {};
  written: unknown[] = [];
  data = (_: string) => {};
  size = (_: { cols: number; rows: number }) => {};
  constructor() {
    terminals.push(this);
  }
  loadAddon() {}
  open() {}
  write(chunk: unknown) {
    this.written.push(chunk);
  }
  onData(fn: (d: string) => void) {
    this.data = fn;
  }
  onResize(fn: (s: { cols: number; rows: number }) => void) {
    this.size = fn;
  }
  dispose() {}
}
mock.module("@xterm/xterm", () => ({ Terminal: FakeTerminal }));
mock.module("@xterm/addon-fit", () => ({ FitAddon: class { fit() {} } }));

const sources: FakeSource[] = [];
class FakeSource {
  onmessage = (_: { data: string }) => {};
  end = () => {};
  closed = false;
  constructor(readonly url: string) {
    sources.push(this);
  }
  addEventListener(_: string, fn: () => void) {
    this.end = fn;
  }
  close() {
    this.closed = true;
  }
}
const realSource = globalThis.EventSource;
globalThis.EventSource = FakeSource as never;

afterAll(() => {
  mock.module("recharts", () => realRecharts);
  mock.module("@xterm/xterm", () => realXterm);
  mock.module("@xterm/addon-fit", () => realFit);
  globalThis.EventSource = realSource;
});

const { ServerDashboard, serverMetricsDashboard } = await import("@public/dashboards/server-metrics/index");
const { get, post } = await import("@public/dashboards/server-metrics/api");
const { bytes, uptime, dateTime } = await import("@public/dashboards/server-metrics/format");
const { groupEntries } = await import("@public/dashboards/server-metrics/component/LogList");
const { parseSearch } = await import("@public/dashboards/server-metrics/tabs/LogsTab");

const overview = (n = 1) => ({
  hostname: "lenovo",
  os: "Ubuntu",
  failedUnits: n > 1 ? [] : ["a.service"],
  updates: n > 1 ? 0 : 3,
  lastLogins: ["bia pts/0"],
  cpu: { percent: 5, cores: 4, load: [1, 2, 3], temperature: n > 1 ? null : 50 },
  memory: { total: 2048, available: 1024, swapTotal: 10, swapFree: 5 },
  uptimeSeconds: 90000,
  model: "Mini",
  assetTag: n > 1 ? "" : "TAG",
  machineId: "abc",
  time: { iso: "2026-01-01T00:00", timezone: "UTC", ntp: n === 1 },
  fingerprints: ["SHA256:x"],
  filesystems: [
    { target: "/", source: "a", fstype: "ext4", size: 100, used: 90, avail: 10 },
    { target: "/boot", source: "b", fstype: "ext4", size: 100, used: 10, avail: 90 },
  ],
  network: [{ name: "lo", rx: 0, tx: 0 }, { name: "eth0", rx: n * 4096, tx: n * 2048 }],
  disks: [{ name: "sda", read: n * 1024, written: n * 1024 }],
  services: { memory: [{ unit: "docker.service", memory: 1 }], io: [{ unit: "j.service", read: 1, written: 2 }] },
});

const entry = (cursor: string, message: string, extra: Record<string, string> = {}) => ({
  __CURSOR: cursor,
  __REALTIME_TIMESTAMP: "1767225600000000",
  MESSAGE: message,
  SYSLOG_IDENTIFIER: "sshd",
  PRIORITY: "3",
  ...extra,
});

const storage = {
  devices: [
    {
      name: "sda", path: "/dev/sda", type: "disk", size: 100, fstype: null, mountpoint: null, fsused: null, pttype: "gpt",
      model: "M", serial: "S", vendor: "V", rev: "1", wwn: "W",
      children: [
        { name: "sda1", path: "/dev/sda1", type: "part", size: 50, fstype: "ext4", mountpoint: "/mnt/x", fsused: 10, pttype: null, model: null, serial: null, vendor: null, rev: null, wwn: null },
      ],
    },
  ],
  disks: [{ name: "sda", read: 1, written: 1 }],
};

const link = (name: string, more = {}) => ({
  name, mac: "aa", mtu: 1500, up: true, carrier: true, ipv4: ["10.0.0.1/24"], ipv6: [], master: "", kind: "", managed: true, connection: name, ...more,
});

let tick = 1;
let broken = false;
let logCalls = 0;
const reply = <T,>(value: T) => () => (broken ? fail(500, { error: "sem SSH" }) : value);

const calls = useApi({
  "GET /api/server/overview": () => (broken ? fail(500, { error: "sem SSH" }) : overview(tick++)),
  "GET /api/server/failed-logins": reply(["root ssh"]),
  "GET /api/server/hardware": reply({
    name: "n", version: "v", vendor: "l", chassis: "35", biosVendor: "b", biosVersion: "1", biosDate: "d", cpu: "i5", cores: 4,
    pci: [{ class: "B", model: "z", vendor: "i", slot: "1" }, { class: "A", model: "a", vendor: "i", slot: "0" }],
  }),
  "GET /api/server/logs": (call) => {
    logCalls++;
    if (broken) return fail(500, { error: "sem journal" });
    if (call.query.cursor) return { entries: [entry("c3", "nova")], identifiers: ["sshd"] };
    return {
      entries: [entry("c0", "igual"), entry("c1", "igual"), entry("c2", "falhou", { _SYSTEMD_UNIT: "ssh.service", PRIORITY: "6" })],
      identifiers: ["sshd"],
    };
  },
  "GET /api/server/units": reply({
    units: [
      { unit: "b.service", description: "Bee", active: "active", sub: "running", enabled: "enabled", next: 1767225600000, last: null },
      { unit: "a.service", description: "Ay", active: "failed", sub: "failed", enabled: "" },
    ],
  }),
  "GET /api/server/unit": reply({ properties: { Description: "d", ActiveState: "failed", SubState: "failed", FragmentPath: "/etc/x", UnitFileState: "", After: "b.target" }, log: ["linha"] }),
  "GET /api/server/storage": reply(storage),
  "GET /api/server/network": () =>
    broken ? fail() : {
      interfaces: [link("eth0"), link("br9", { kind: "bridge", up: false, ipv4: [] }), link("veth1", { managed: false, carrier: false, master: "br9" })],
      counters: [{ name: "lo", rx: 1, tx: 1 }, { name: "eth0", rx: tick * 9999, tx: tick++ * 999 }],
    },
  "GET /api/server/accounts": reply({
    users: [
      { name: "bia", uid: 1001, fullName: "Bia", home: "/home/bia", shell: "/bin/sh", lastActivity: "", groups: ["bia", "midia"] },
      { name: "ana", uid: 1002, fullName: "Ana", home: "/home/ana", shell: "/bin/sh", lastActivity: "ontem", groups: [] },
    ],
    groups: [{ name: "midia", gid: 5, members: ["bia"] }, { name: "vazio", gid: 6, members: [] }],
    shells: ["/bin/sh"],
  }),
  "GET /api/server/account": reply({ logins: ["bia pts/0"] }),
  "GET /api/server/keys": reply([{ type: "ssh-ed25519", blob: "AAAA", comment: "" }]),
  "GET /api/server/updates": reply({ packages: [{ name: "apt", version: "2", current: "1" }], log: [] }),
  "GET /api/server-metrics/history": () => ({ snapshots: [] }),
  "GET /api/server-metrics/speedtest/history": () => ({ snapshots: [] }),
  "GET /api/crons": reply([{ name: "serverMetrics.collect", enabled: true }]),
  "PUT /api/crons/:name/enabled": reply({ ok: true }),
  "POST /api/server/actions/:action": reply({ ok: true }),
  "POST /api/server/user-unit": reply({ ok: true }),
  "POST /api/server/terminal": reply({ id: "t1" }),
  "POST /api/server/terminal/input": reply({ ok: true }),
  "POST /api/server/terminal/resize": reply({ ok: true }),
  "POST /api/server/terminal/close": reply({ ok: true }),
});

/** Runs the interval callbacks registered while `render` was running. */
const timers: (() => void)[] = [];
const realInterval = globalThis.setInterval;
globalThis.setInterval = ((fn: () => void, ms: number) => (ms >= 3000 ? (timers.push(fn), 0) : realInterval(fn, ms))) as never;
afterAll(() => {
  globalThis.setInterval = realInterval;
});
const poll = () => act(async () => { for (const fn of timers) fn(); await Bun.sleep(5); });

afterEach(() => {
  cleanup();
  timers.length = 0;
  broken = false;
  localStorage.clear();
});

const click = (text: string | RegExp, index = 0) => fireEvent.click(screen.getAllByText(text)[index]!);
const open = async (tab: string) => {
  renderWithProviders(<ServerDashboard />);
  if (tab) fireEvent.click(within(document.querySelector("nav")!).getByText(tab));
};
const dialog = (title: string | RegExp) => screen.getByRole("dialog", { name: title });
const type = (label: string | RegExp, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const sent = (path: string) => calls.filter((c) => c.path === path).at(-1)?.body;
/** Opens the action behind a button, fills it and submits. */
async function run(button: string | RegExp, fields: Record<string, string> = {}, confirm?: string, index = 0) {
  fireEvent.click(screen.getAllByRole("button", { name: button })[index]!);
  const form = (await screen.findByText("Executar")).closest("form")!;
  for (const [label, value] of Object.entries(fields)) fireEvent.change(within(form).getByLabelText(label), { target: { value } });
  if (confirm) type(/para confirmar/, confirm);
  await act(async () => {
    fireEvent.submit(form);
    await Bun.sleep(5);
  });
}

describe("helpers", () => {
  test("format and parsing", () => {
    expect(bytes(null)).toBe("0 B");
    expect(bytes(1536)).toBe("1.5 KB");
    expect(bytes(1024 ** 5)).toBe("1024 TB");
    expect(uptime(90061)).toBe("1 d 1 h 1 min");
    expect(dateTime(null)).toBe("—");
    expect(parseSearch("priority:err deu ruim")).toEqual({ priority: "err", search: "deu ruim" });
    expect(groupEntries([entry("1", "a"), entry("2", "a")])[0]!.lines[0]!.count).toBe(2);
  });

  test("errors are explained", async () => {
    const real = globalThis.fetch;
    globalThis.fetch = (async () => new Response("x", { status: 403 })) as never;
    await expect(get("/a", { b: "" })).rejects.toThrow("Sem permissão");
    globalThis.fetch = (async () => new Response("x", { status: 500 })) as never;
    await expect(post("/a")).rejects.toThrow("Falha na requisição (500)");
    globalThis.fetch = real;
  });
});

describe("overview", () => {
  test("shows health and asks for a typed confirmation before power actions", async () => {
    await open("");
    expect(screen.getByText("Lendo o servidor...")).toBeTruthy();
    await screen.findByText(/executando Ubuntu/);
    await screen.findByText("root ssh");
    fireEvent.click(screen.getByLabelText("Abrir menu"));
    expect(serverMetricsDashboard.name).toBe("Servidor");

    fireEvent.click(screen.getByText("Reiniciar"));
    expect((screen.getByText("Executar").closest("button") as HTMLButtonElement).disabled).toBe(true);
    click("Cancelar");
    await run("Reiniciar", {}, "reboot");
    expect(sent("/api/server/actions/power")).toEqual({ args: { mode: "reboot" }, confirm: "reboot" });
    await run("Desligar", {}, "poweroff");
    await run("Editar nome", { Nome: "casa" });
    expect(sent("/api/server/actions/set-hostname")).toEqual({ args: { hostname: "casa" } });

    fireEvent.click(screen.getByText("Ajustar hora"));
    fireEvent.click(screen.getByRole("switch"));
    broken = true;
    await act(async () => {
      fireEvent.submit(screen.getByText("Executar").closest("form")!);
      await Bun.sleep(5);
    });
    await screen.findAllByText("sem SSH");
    broken = false;
    await poll();
    await screen.findByText("Nenhum serviço falhou");
    click("Sistema atualizado");
    await screen.findByText("Atualizações disponíveis (1)");
  });

  test("links to the failed services and survives a missing root helper", async () => {
    tick = 1;
    await open("");
    await screen.findByText(/serviço\(s\) falharam/);
    click(/serviço\(s\) falharam/);
    await screen.findByText("Bee");
    cleanup();
    broken = true;
    await open("");
    await screen.findByText("sem SSH");
  });
});

describe("read tabs", () => {
  test("metrics live panel and collector switches", async () => {
    tick = 1;
    await open("Métricas");
    await screen.findByText("CPU e memória agora");
    await poll();
    await poll();
    const toggle = await screen.findByRole("switch", { name: "" }).catch(() => screen.getAllByRole("switch")[0]!);
    await act(async () => {
      fireEvent.click(toggle);
      await Bun.sleep(5);
    });
    expect(sent("/api/crons/serverMetrics.collect/enabled")).toEqual({ enabled: false });
    broken = true;
    await act(async () => {
      fireEvent.click(screen.getAllByRole("switch")[0]!);
      await Bun.sleep(5);
    });
    await screen.findByText("sem SSH");
    cleanup();
    // the temperature dash and an unreachable cron list
    tick = 2;
    broken = false;
    await open("Métricas");
    await screen.findByText("—", { selector: "dd" });
    cleanup();
    broken = true;
    await open("Métricas");
    await screen.findByText("Configurações de métricas");
  });

  test("hardware sorts its table", async () => {
    await open("Hardware");
    await screen.findByText("Mini PC");
    click(/Classe/);
    click(/Classe/);
    click(/Fabricante ↕/);
    expect(screen.getByText("4x i5")).toBeTruthy();
  });

  test("logs: filters, follow, detail and jump to the unit", async () => {
    await open("Logs");
    await screen.findByText("igual");
    pick(screen.getByLabelText("Identificador"), "sshd");
    pick(screen.getByLabelText("Período"), "-1h");
    pick(screen.getByLabelText("Prioridade"), "warning");
    type("Busca", "unit:ssh.service erro");
    fireEvent.submit(screen.getByLabelText("Busca").closest("form")!);
    await screen.findByText("falhou");
    expect(calls.filter((c) => c.path === "/api/server/logs").at(-1)!.query).toMatchObject({ unit: "ssh.service", search: "erro" });
    await poll();
    await screen.findByText("nova");
    click("Pausar");
    await screen.findByText("Acompanhar");
    await screen.findByText("falhou");
    click("falhou");
    click("Ir para ssh.service");
    await screen.findByRole("dialog", { name: "ssh.service" });
  });

  test("logs: a failing journal and a closed entry", async () => {
    broken = true;
    await open("Logs");
    await screen.findByText("sem journal");
    cleanup();
    broken = false;
    await open("Logs");
    click((await screen.findByText("falhou")).textContent!);
    fireEvent.keyDown(window, { key: "Escape" });
    const before = logCalls;
    await poll();
    expect(logCalls).toBeGreaterThan(before);
  });
});

describe("services", () => {
  test("filters, pins, opens a unit and acts on it", async () => {
    await open("Serviços");
    await screen.findByText("Bee");
    fireEvent.click(screen.getByLabelText("Fixar b.service"));
    fireEvent.click(screen.getByLabelText("Fixar b.service"));
    fireEvent.click(screen.getByLabelText("Fixar b.service"));
    type("Filtrar", "bee");
    expect(screen.queryByText("Ay")).toBeNull();
    type("Filtrar", "");
    pick(screen.getByLabelText("Estado ativo"), "failed");
    pick(screen.getByLabelText("Estado ativo"), "");
    pick(screen.getByLabelText("Estado do arquivo"), "enabled");

    click("b.service");
    await screen.findByText("linha");
    fireEvent.click(within(dialog("b.service")).getByText("Reiniciar"));
    await act(async () => {
      fireEvent.submit(screen.getByText("Executar").closest("form")!);
      await Bun.sleep(5);
    });
    expect(sent("/api/server/actions/unit")).toEqual({ args: { unit: "b.service", verb: "restart" } });
    fireEvent.keyDown(window, { key: "Escape" });

    click("Usuário");
    pick(screen.getByLabelText("Estado do arquivo"), "");
    click("b.service");
    await screen.findByText("linha");
    await act(async () => {
      fireEvent.click(within(dialog("b.service")).getByText("Iniciar"));
      await Bun.sleep(5);
    });
    expect(sent("/api/server/user-unit")).toEqual({ unit: "b.service", verb: "start" });
    broken = true;
    await act(async () => {
      fireEvent.click(within(dialog("b.service")).getByText("Parar"));
      await Bun.sleep(5);
    });
    await screen.findByText("sem SSH");
  });

  test("timers can be created", async () => {
    await open("Serviços");
    click("Timers");
    await screen.findByText("Próxima");
    await run("Criar timer", { Nome: "bkp", Comando: "true", "Quando (OnCalendar: daily, *-*-* 03:00)": "daily" });
    expect(sent("/api/server/actions/create-timer").args).toMatchObject({ name: "bkp", trigger: "calendar" });
    fireEvent.click(screen.getByText("Criar timer"));
    pick(screen.getByLabelText("Gatilho"), "boot");
  });
});

describe("storage and network", () => {
  test("devices expose the right actions", async () => {
    await open("Armazenamento");
    await screen.findByText("sda1");
    await poll();
    await run("Montar NFS", { Servidor: "nas", "Caminho exportado": "/d", "Montar em (/mnt/...)": "/mnt/n" });
    await run("Criar RAID", { "Nome (md0)": "md0", "Dispositivos separados por vírgula": "/dev/sdb,/dev/sdc" }, "md0");
    click("sda1");
    await run("Desmontar");
    await run("Formatar", {}, "/dev/sda1");
    await run("Redimensionar", {}, "/dev/sda1");
    await run("Excluir partição", {}, "/dev/sda1");
    expect(sent("/api/server/actions/delete-partition")).toEqual({ args: { device: "/dev/sda1" }, confirm: "/dev/sda1" });
    fireEvent.keyDown(window, { key: "Escape" });
    click("sda");
    await run("Montar", { "Ponto de montagem (/mnt/...)": "/mnt/y" });
    fireEvent.keyDown(window, { key: "Escape" });
    click("Mostrar");
    await screen.findByText("falhou");
    click("Ocultar");
  });

  test("the offer to keep a change ends when the host reverts it", async () => {
    let revert: (() => void) | undefined;
    const real = globalThis.setTimeout;
    globalThis.setTimeout = ((fn: () => void, ms?: number) => (ms === 60_000 ? ((revert = fn), 0) : real(fn, ms))) as never;
    await open("Rede");
    await screen.findByText("veth1");
    await run("Adicionar ponte", { "Nome da interface": "br1" });
    await screen.findByText("Manter mudança");
    act(() => revert!());
    expect(screen.queryByText("Manter mudança")).toBeNull();
    globalThis.setTimeout = real;
  });

  test("network changes ask to be kept", async () => {
    await open("Rede");
    await screen.findByText("veth1");
    await poll();
    await poll();
    click(/Nome ↕/);
    await run("Adicionar VLAN", { "Nome da interface": "v10", "Interface pai": "eth0", "ID da VLAN": "10" });
    await screen.findByText("Manter mudança");
    await run("Manter mudança");
    await waitFor(() => expect(screen.queryByText("Manter mudança")).toBeNull());
    click("eth0", 0);
    await run("Excluir", {}, "eth0");
    expect(sent("/api/server/actions/net-delete")).toMatchObject({ confirm: "eth0" });
    expect(screen.queryByText("Manter mudança")).toBeNull();
    fireEvent.keyDown(window, { key: "Escape" });
    await run("Adicionar ponte", { "Nome da interface": "br1" });
    click("eth0", 0);
    await run("Desativar");
    await run("Editar");
    await run("Adicionar membro", { Interface: "eth1" });
    fireEvent.keyDown(window, { key: "Escape" });
    click("br9");
    expect(screen.getByRole("button", { name: "Ativar" })).toBeTruthy();
    fireEvent.click(screen.getByText("Editar"));
    expect(screen.getByText("Spanning tree (STP)")).toBeTruthy();
    click("Cancelar");
    fireEvent.keyDown(window, { key: "Escape" });
    click("veth1");
    fireEvent.keyDown(window, { key: "Escape" });
    click("Mostrar");
    await screen.findByText("falhou");
    click("Ocultar");
  });
});

describe("accounts and updates", () => {
  test("lists, filters and manages accounts", async () => {
    await open("Contas");
    await screen.findByText("midia: 1");
    for (const header of [/Usuário ↕/, /Nome completo ↕/, /UID ↕/, /Última atividade ↕/]) click(header);
    type("Pesquisar", "midia");
    expect(screen.queryByText("ana")).toBeNull();
    await run("Criar grupo", { Nome: "x" });
    await run("Criar conta", { "Nome de usuário": "leo", Senha: "s3nhasegura" });
    click("bia", 0);
    await screen.findByText("Remover");
    await run("Editar", { "Nome completo": "Beatriz" });
    await run("Definir senha", { "Nova senha": "s3nhasegura" });
    await run("Validade");
    await run("Encerrar sessão", {}, "bia");
    await run("Excluir", {}, "bia");
    await run("Adicionar chave", { "Chave pública": "ssh-ed25519 AAAA" });
    await run("Remover");
    expect(sent("/api/server/actions/remove-key")).toEqual({ args: { username: "bia", blob: "AAAA" } });
    fireEvent.keyDown(window, { key: "Escape" });
  });

  test("updates can be applied", async () => {
    await open("Atualizações");
    await screen.findByText("Nada ainda.");
    click(/Pacote ↕/);
    await run("Atualizar tudo");
    expect(sent("/api/server/actions/upgrade")).toEqual({ args: {} });
  });

  test("every tab explains a failure", async () => {
    broken = true;
    for (const tab of ["Hardware", "Serviços", "Armazenamento", "Contas", "Atualizações"]) {
      await open(tab);
      await screen.findByText("sem SSH");
      cleanup();
    }
    await open("Rede");
    await screen.findByText("boom", { exact: false }).catch(() => screen.getByText(/Falha na requisição/));
  });
});

describe("terminal", () => {
  test("streams output, sends input in order and resets", async () => {
    await open("Terminal");
    await screen.findByText("Conectado");
    const term = terminals.at(-1)!;
    const source = sources.at(-1)!;
    act(() => source.onmessage({ data: btoa("oi") }));
    expect(term.written.length).toBe(1);
    await act(async () => {
      term.data("l");
      term.data("s");
      term.size({ cols: 90, rows: 30 });
      window.dispatchEvent(new Event("resize"));
      await Bun.sleep(10);
    });
    expect(calls.filter((c) => c.path.endsWith("/input")).map((c) => c.body.data)).toEqual(["l", "s"]);
    click("+");
    click("−");
    pick(screen.getByLabelText("Aparência"), "white");
    broken = true;
    await act(async () => {
      term.data("x");
      await Bun.sleep(10);
    });
    await screen.findByText("sem SSH");
    act(() => source.end());
    await screen.findByText("Sessão encerrada");
    broken = false;
    await act(async () => {
      click("Redefinir");
      await Bun.sleep(10);
    });
    expect(source.closed).toBe(true);
    cleanup();
  });

  test("reports a shell that cannot open, and closes one that opens too late", async () => {
    broken = true;
    await open("Terminal");
    await screen.findByText("sem SSH");
    cleanup();
    broken = false;
    await open("Terminal");
    await act(async () => {
      cleanup();
      await Bun.sleep(10);
    });
    expect(calls.some((c) => c.path === "/api/server/terminal/close")).toBe(true);
  });
});
