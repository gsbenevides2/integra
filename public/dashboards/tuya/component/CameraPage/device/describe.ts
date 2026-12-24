/**
 * Turns the raw DVRIP read of a camera (GET /api/cameras/devices/:id/info)
 * into labelled rows in pt-BR. Items the firmware lacks come as `{ error }`
 * and are left out.
 */

export type Row = [label: string, value: string];
type Items = Record<string, unknown>;
type Obj = Record<string, unknown>;

/** "0x0A00A8C0" (little-endian) -> "192.168.0.10". */
export function hexToIp(hex: string): string {
  const n = Number.parseInt(hex, 16);
  return [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255].join(".");
}

const ok = (value: unknown): value is Obj => !!value && typeof value === "object" && !("error" in value);
const firstOf = (value: unknown): Obj | undefined => (Array.isArray(value) && ok(value[0]) ? value[0] : undefined);
const onOff = (on: unknown) => (on ? "Ligado" : "Desligado");

export const DAY_NIGHT_LABELS = { color: "Colorido", auto: "Automático", bw: "Preto e branco" } as const;
export type DayNight = keyof typeof DAY_NIGHT_LABELS;
const DAY_NIGHT_BY_HEX: Record<number, DayNight> = { 0: "color", 1: "auto", 2: "bw" };

export const RECORD_LABELS = { always: "Sempre", motion: "Só com movimento", off: "Desligada" } as const;
export type RecordMode = keyof typeof RECORD_LABELS;

export interface CameraDescription {
  device: Row[];
  network: Row[];
  remote: Row[];
  video: Row[];
  image: { dayNight: DayNight | null; label: string; flip: boolean; mirror: boolean; brightness: number; contrast: number; saturation: number } | null;
  motion: { enabled: boolean; level: number } | null;
  record: { mode: RecordMode | null; label: string } | null;
  storage: Row[] | null;
  alarmsToIntegra: boolean;
  /** Current UPnP / cloud state; null when the firmware does not report it. */
  upnpEnabled: boolean | null;
  cloudEnabled: boolean | null;
  /** Whether ONVIF (used by e.g. Frigate) currently requires a password. */
  onvifPasswordEnabled: boolean | null;
  log: { time: string; type: string; user: string; data: string }[];
}

const LOG_TYPES: Record<string, string> = {
  LogIn: "Entrou",
  LogOut: "Saiu",
  SaveConfig: "Configuração salva",
  SetTime: "Horário ajustado",
  Reboot: "Reiniciou",
  ShutDown: "Desligou",
  Upgrade: "Atualização",
};

function recordMode(record: Obj): RecordMode | null {
  if (record.RecordMode === "ClosedRecord") return "off";
  if (record.RecordMode !== "ConfigRecord") return null;
  const days = record.TimeSection;
  const masks = record.Mask;
  if (!Array.isArray(days) || !Array.isArray(masks)) return null;
  // every day: first section all day, the rest unused, one mask everywhere
  const wholeDay = (days as string[][]).every((s) => s[0] === "1 00:00:00-24:00:00" && s.slice(1).every((x) => x.startsWith("0 ")));
  const mask = new Set((masks as string[][]).map((m) => Number.parseInt(m[0]!, 16)));
  if (!wholeDay || mask.size !== 1) return null;
  const [bits] = [...mask];
  return bits === 7 ? "always" : bits === 6 ? "motion" : null;
}

const mb = (hex: unknown) => Number.parseInt(String(hex), 16);

export function describeCamera(items: Items, host: string): CameraDescription {
  const sys = ok(items.SystemInfo) ? items.SystemInfo : {};
  const wired = ok(items["NetWork.NetCommon"]) ? items["NetWork.NetCommon"] : undefined;
  const wifi = ok(items["NetWork.Wifi"]) ? items["NetWork.Wifi"] : undefined;
  const dhcp = Array.isArray(items["NetWork.NetDHCP"]) ? (items["NetWork.NetDHCP"] as Obj[]) : [];
  const nat = ok(items["NetWork.Nat"]) ? items["NetWork.Nat"] : undefined;
  const upnp = ok(items["NetWork.Upnp"]) ? items["NetWork.Upnp"] : undefined;
  const ntp = ok(items["NetWork.NetNTP"]) ? items["NetWork.NetNTP"] : undefined;
  const onvifPwd = ok(items["NetWork.OnvifPwdCheckout"]) ? items["NetWork.OnvifPwdCheckout"] : undefined;

  const device: Row[] = [
    ["Modelo", String(sys.DeviceModel ?? "?")],
    ["Firmware", String(sys.SoftWareVersion ?? "?")],
    ["Hardware", String(sys.HardWare ?? "?")],
    ["Número de série", String(sys.SerialNo ?? "?")],
    ["Firmware compilado em", String(sys.BuildTime ?? "?")],
  ];

  const wiredIp = wired?.HostIP ? hexToIp(String(wired.HostIP)) : undefined;
  const wifiIp = wifi?.HostIP ? hexToIp(String(wifi.HostIP)) : undefined;
  const via = host === wifiIp ? "Wi-Fi" : host === wiredIp ? "Cabo" : "?";
  const network: Row[] = [["Conectada agora por", `${via} (${host})`]];
  if (wired) {
    network.push(["Cabo", `${wiredIp} · MAC ${String(wired.MAC).toUpperCase()} · ${dhcp[0]?.Enable ? "DHCP" : "IP fixo"}`]);
    network.push(["Gateway", hexToIp(String(wired.GateWay))]);
  }
  if (wifi) network.push(["Wi-Fi", wifi.Enable ? `rede "${String(wifi.SSID)}" · ${wifiIp}` : "Desligado"]);

  const remote: Row[] = [];
  if (nat) remote.push(["Nuvem/P2P (app iCSee)", nat.NatEnable ? `Ligada (${String(nat.Addr)})` : "Desligada"]);
  if (upnp) remote.push(["UPnP", onOff(upnp.Enable)]);
  if (ntp) {
    const server = (ntp.Server as Obj | undefined)?.Name;
    remote.push(["Horário (NTP)", ntp.Enable ? `${String(server)}, a cada ${String(ntp.UpdatePeriod)} min` : "Desligado"]);
  }
  if (onvifPwd) remote.push(["Senha no ONVIF", onOff(onvifPwd.Enable)]);

  const video: Row[] = [];
  const encode = firstOf(items["AVEnc.Encode"]);
  for (const [label, key] of [
    ["Stream principal", "MainFormat"],
    ["Stream secundário", "ExtraFormat"],
  ] as const) {
    const format = (encode?.[key] as Obj[] | undefined)?.[0];
    const v = format?.Video as Obj | undefined;
    if (v) video.push([label, `${String(v.Resolution)} · ${String(v.Compression)} · ${String(v.FPS)} fps · ${String(v.BitRate)} kbps`]);
  }

  const param = firstOf(items["Camera.Param"]);
  // per channel, a list of time sections: the first one is in use
  const colorSections = items["AVEnc.VideoColor"];
  const color = ((Array.isArray(colorSections) && firstOf(colorSections[0])?.VideoColorParam) || {}) as Obj;
  let image: CameraDescription["image"] = null;
  if (param) {
    const mode = mb(param.DayNightColor);
    const dayNight = DAY_NIGHT_BY_HEX[mode] ?? null;
    image = {
      dayNight,
      label: dayNight ? DAY_NIGHT_LABELS[dayNight] : `Modo ${mode} (definido pelo app)`,
      flip: mb(param.PictureFlip) === 1,
      mirror: mb(param.PictureMirror) === 1,
      brightness: Number(color.Brightness ?? 50),
      contrast: Number(color.Contrast ?? 50),
      saturation: Number(color.Saturation ?? 50),
    };
  }

  const motionCfg = firstOf(items["Detect.MotionDetect"]);
  const motion = motionCfg ? { enabled: !!motionCfg.Enable, level: Number(motionCfg.Level ?? 3) } : null;

  const recordCfg = firstOf(items.Record);
  const mode = recordCfg ? recordMode(recordCfg) : null;
  const record = recordCfg ? { mode, label: mode ? RECORD_LABELS[mode] : "Agenda personalizada (definida pelo app)" } : null;

  let storage: Row[] | null = null;
  if (Array.isArray(items.StorageInfo)) {
    const partitions = (items.StorageInfo as Obj[]).flatMap((d) => (d.Partition as Obj[] | undefined) ?? []);
    const recordings = partitions.find((p) => p.DirverType === 0) ?? partitions[0];
    storage = recordings
      ? [
          ["Cartão", `${(partitions.reduce((sum, p) => sum + mb(p.TotalSpace), 0) / 1024).toFixed(1)} GB · ${recordings.Status === 0 ? "OK" : `com problema (${String(recordings.Status)})`}`],
          ["Livre", `${(mb(recordings.RemainSpace) / 1024).toFixed(1)} GB (cheio sobrescreve o mais antigo)`],
          ["Gravações de", `${String(recordings.OldStartTime)} até ${String(recordings.NewEndTime)}`],
        ]
      : [["Cartão", "Sem cartão SD"]];
  }


  const alarmServer = firstOf(items["NetWork.AlarmServer"]);
  const alarmsToIntegra = !!alarmServer?.Enable && (alarmServer.Server as Obj | undefined)?.Address !== "0x00000000";

  const log = (Array.isArray(items.OPLogQuery) ? (items.OPLogQuery as Obj[]) : [])
    .slice(-15)
    .reverse()
    .map((e) => ({ time: String(e.Time), type: LOG_TYPES[String(e.Type)] ?? String(e.Type), user: String(e.User ?? ""), data: String(e.Data ?? "") }));

  return {
    device,
    network,
    remote,
    video,
    image,
    motion,
    record, storage,
    alarmsToIntegra,
    upnpEnabled: upnp ? !!upnp.Enable : null,
    cloudEnabled: nat ? !!nat.NatEnable : null,
    onvifPasswordEnabled: onvifPwd ? !!onvifPwd.Enable : null,
    log,
  };
}
