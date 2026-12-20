import { describeCamera, hexToIp } from "@public/dashboards/tuya/component/CameraPage/device/describe";

import { expect, test } from "bun:test";

const days = (first: string, rest = "0 00:00:00-24:00:00") => Array.from({ length: 7 }, () => [first, rest]);
const masks = (bits: string) => Array.from({ length: 7 }, () => [bits, "0x00000000"]);

// trimmed from a real X2-WQ-BL read
export const ITEMS = {
  SystemInfo: { DeviceModel: "X2-WQ-BL", SoftWareVersion: "V5.00", HardWare: "XM530", SerialNo: "0146", BuildTime: "2023-12-15 13:28:13" },
  "NetWork.NetDHCP": [{ Enable: true, Interface: "eth0" }],
  "NetWork.NetCommon": { HostIP: "0x0A00A8C0", GateWay: "0x0100A8C0", MAC: "00:12:43:a3:92:16" },
  "NetWork.Wifi": { Enable: true, SSID: "Casa", HostIP: "0x0D00A8C0" },
  "NetWork.Upnp": { Enable: false },
  "NetWork.NetNTP": { Enable: true, Server: { Name: "time.windows.com" }, UpdatePeriod: 10 },
  "NetWork.Nat": { NatEnable: true, Addr: "secu100.net" },
  "NetWork.TUTKIOTC": { error: "NetWork.TUTKIOTC: Ret 607" },
  "AVEnc.Encode": [
    {
      MainFormat: [{ Video: { Resolution: "1080P", Compression: "H.265", FPS: 12, BitRate: 1280 } }],
      ExtraFormat: [{ Video: { Resolution: "D1", Compression: "H.265", FPS: 12, BitRate: 512 } }],
    },
  ],
  "NetWork.AlarmServer": [{ Enable: false, Server: { Address: "0x00000000" } }],
  "Camera.Param": [{ DayNightColor: "0x00000003", PictureFlip: "0x00000001", PictureMirror: "0x00000000" }],
  "AVEnc.VideoColor": [[{ VideoColorParam: { Brightness: 40, Contrast: 55, Saturation: 60 } }]],
  "Detect.MotionDetect": [{ Enable: true, Level: 3 }],
  Record: [{ RecordMode: "ConfigRecord", TimeSection: days("1 00:00:00-24:00:00"), Mask: masks("0x00000007") }],
  StorageInfo: [
    {
      PlysicalNo: 1,
      Partition: [
        { DirverType: 0, Status: 0, TotalSpace: "0x00007000", RemainSpace: "0x00000400", OldStartTime: "2026-12-10 20:17:20", NewEndTime: "2026-12-13 13:36:30" },
        { DirverType: 4, Status: 0, TotalSpace: "0x00000400", RemainSpace: "0x0" },
      ],
    },
  ],
  OPLogQuery: [
    { Time: "2026-12-13 10:00:00", Type: "LogIn", User: "admin", Data: "a" },
    { Time: "2026-12-13 10:05:00", Type: "Mystery", Data: "b" },
  ],
};

test("hexToIp reads the little-endian address", () => {
  expect(hexToIp("0x0A00A8C0")).toBe("192.168.0.10");
  expect(hexToIp("0xFF00000A")).toBe("10.0.0.255");
});

test("describes a full read in pt-BR", () => {
  const d = describeCamera(ITEMS, "192.168.0.10");
  expect(d.device[0]).toEqual(["Modelo", "X2-WQ-BL"]);
  expect(d.network).toEqual([
    ["Conectada agora por", "Cabo (192.168.0.10)"],
    ["Cabo", "192.168.0.10 · MAC 00:12:43:A3:92:16 · DHCP"],
    ["Gateway", "192.168.0.1"],
    ["Wi-Fi", 'rede "Casa" · 192.168.0.13'],
  ]);
  expect(d.remote).toEqual([
    ["Nuvem/P2P (app iCSee)", "Ligada (secu100.net)"],
    ["UPnP", "Desligado"],
    ["Horário (NTP)", "time.windows.com, a cada 10 min"],
  ]);
  expect(d.video).toEqual([
    ["Stream principal", "1080P · H.265 · 12 fps · 1280 kbps"],
    ["Stream secundário", "D1 · H.265 · 12 fps · 512 kbps"],
  ]);
  expect(d.image).toEqual({ dayNight: null, label: "Modo 3 (definido pelo app)", flip: true, mirror: false, brightness: 40, contrast: 55, saturation: 60 });
  expect(d.motion).toEqual({ enabled: true, level: 3 });
  expect(d.record).toEqual({ mode: "always", label: "Sempre" });
  expect(d.storage).toEqual([
    ["Cartão", "29.0 GB · OK"],
    ["Livre", "1.0 GB (cheio sobrescreve o mais antigo)"],
    ["Gravações de", "2026-12-10 20:17:20 até 2026-12-13 13:36:30"],
  ]);
  expect(d.alarmsToIntegra).toBe(false);
  expect(d.upnpEnabled).toBe(false);
  expect(d.cloudEnabled).toBe(true);
  expect(d.log).toEqual([
    { time: "2026-12-13 10:05:00", type: "Mystery", user: "", data: "b" },
    { time: "2026-12-13 10:00:00", type: "Entrou", user: "admin", data: "a" },
  ]);
});

test("variants: Wi-Fi link, things switched off, other modes", () => {
  const d = describeCamera(
    {
      ...ITEMS,
      "NetWork.NetDHCP": [{ Enable: false }],
      "NetWork.Wifi": { Enable: false, HostIP: "0x0D00A8C0" },
      "NetWork.NetNTP": { Enable: false },
      "NetWork.Nat": { NatEnable: false },
      "Camera.Param": [{ DayNightColor: "0x00000002", PictureFlip: "0x0", PictureMirror: "0x1" }],
      "AVEnc.VideoColor": { error: "x" },
      "Detect.MotionDetect": [{ Enable: false }],
      Record: [{ RecordMode: "ConfigRecord", TimeSection: days("1 00:00:00-24:00:00"), Mask: masks("0x00000006") }],
      StorageInfo: [{ Partition: [{ DirverType: 4, Status: 2, TotalSpace: "0x400", RemainSpace: "0x0" }] }],
      "NetWork.AlarmServer": [{ Enable: true, Server: { Address: "0x0300A8C0" } }],
      OPLogQuery: { error: "x" },
    },
    "192.168.0.13",
  );
  expect(d.network[0]).toEqual(["Conectada agora por", "Wi-Fi (192.168.0.13)"]);
  expect(d.network[1]![1]).toContain("IP fixo");
  expect(d.network.at(-1)).toEqual(["Wi-Fi", "Desligado"]);
  expect(d.remote).toContainEqual(["Nuvem/P2P (app iCSee)", "Desligada"]);
  expect(d.remote).toContainEqual(["Horário (NTP)", "Desligado"]);
  expect(d.image).toMatchObject({ dayNight: "bw", label: "Preto e branco", flip: false, mirror: true, brightness: 50 });
  expect(d.motion).toEqual({ enabled: false, level: 3 });
  expect(d.record!.mode).toBe("motion");
  expect(d.storage![0]).toEqual(["Cartão", "1.0 GB · com problema (2)"]);
  expect(d.alarmsToIntegra).toBe(true);
  expect(d.cloudEnabled).toBe(false);
  expect(describeCamera({}, "h").upnpEnabled).toBeNull(); // firmware does not report it
  expect(d.log).toEqual([]);

  const off = (record: object) => describeCamera({ ...ITEMS, Record: [record] }, "x").record;
  expect(off({ RecordMode: "ClosedRecord" })).toEqual({ mode: "off", label: "Desligada" });
  expect(off({ RecordMode: "ConfigRecord" })!.mode).toBeNull(); // no schedule fields: not a crash
  expect(off({ RecordMode: "ManualRecord" })!.label).toBe("Agenda personalizada (definida pelo app)");
  expect(off({ RecordMode: "ConfigRecord", TimeSection: days("1 08:00:00-18:00:00"), Mask: masks("0x00000007") })!.mode).toBeNull();
  expect(off({ RecordMode: "ConfigRecord", TimeSection: days("1 00:00:00-24:00:00", "1 01:00:00-02:00:00"), Mask: masks("0x7") })!.mode).toBeNull();
  expect(off({ RecordMode: "ConfigRecord", TimeSection: days("1 00:00:00-24:00:00"), Mask: [...masks("0x7").slice(1), ["0x6"]] })!.mode).toBeNull();
  expect(off({ RecordMode: "ConfigRecord", TimeSection: days("1 00:00:00-24:00:00"), Mask: masks("0x1") })!.mode).toBeNull();
  expect(describeCamera({ ...ITEMS, StorageInfo: [{ PlysicalNo: 1 }] }, "x").storage).toEqual([["Cartão", "Sem cartão SD"]]);
});

test("an empty or unsupported read leaves sections out", () => {
  const d = describeCamera({}, "10.0.0.1");
  expect(d.device.every(([, v]) => v === "?")).toBe(true);
  expect(d.network).toEqual([["Conectada agora por", "? (10.0.0.1)"]]);
  expect(d.remote).toEqual([]);
  expect(d.video).toEqual([]);
  expect([d.image, d.motion, d.record, d.storage]).toEqual([null, null, null, null]);
  expect(describeCamera({ "AVEnc.Encode": [{}] }, "x").video).toEqual([]);
});
