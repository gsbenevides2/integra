import { DEVICE_ICONS, iconFor } from "@public/dashboards/tplink/component/Topology/icons";

import {
  ComputerDesktopIcon,
  DevicePhoneMobileIcon,
  GlobeAltIcon,
  LightBulbIcon,
  PrinterIcon,
  QuestionMarkCircleIcon,
  ServerIcon,
  VideoCameraIcon,
  WifiIcon,
} from "@heroicons/react/24/outline";
import { expect, test } from "bun:test";

const client = (label: string, tuya = false) => ({ kind: "client" as const, label, tuya });

test("kinds that are always the same", () => {
  expect(iconFor({ kind: "internet", label: "Internet" })).toBe(GlobeAltIcon);
  expect(iconFor({ kind: "router", label: "Roteador Sala" })).toBe(WifiIcon);
});

test("clients are told apart by the name people gave them", () => {
  expect(iconFor(client("Câmera Frente"))).toBe(VideoCameraIcon);
  expect(iconFor(client("GWIPC-4346141491"))).toBe(VideoCameraIcon); // an IP camera by its hostname
  expect(iconFor(client("Lampada Gui"))).toBe(LightBulbIcon);
  expect(iconFor(client("Impressora HP"))).toBe(PrinterIcon);
  expect(iconFor(client("Servidor Lenovo"))).toBe(ServerIcon);
  expect(iconFor(client("Celular Gui"))).toBe(DevicePhoneMobileIcon);
  expect(iconFor(client("moto-g55-5G"))).toBe(DevicePhoneMobileIcon);
  expect(iconFor(client("PC"))).toBe(ComputerDesktopIcon);
  expect(iconFor(client("Mac"))).toBe(ComputerDesktopIcon);
});

test("an unrecognised name is a lamp when Tuya knows the MAC, else a question mark", () => {
  expect(iconFor(client("Quarto do Gui", true))).toBe(LightBulbIcon);
  expect(iconFor(client("Quarto do Gui"))).toBe(QuestionMarkCircleIcon);
});

test("a picked icon wins over the name; an unknown key is ignored", () => {
  expect(iconFor({ kind: "client", label: "Câmera Frente", icon: "printer" })).toBe(PrinterIcon);
  expect(iconFor({ kind: "client", label: "Câmera Frente", icon: "nonexistent" })).toBe(VideoCameraIcon);
  expect(iconFor({ kind: "internet", label: "x", icon: "printer" })).toBe(GlobeAltIcon);
  expect(DEVICE_ICONS.map((i) => i.key)).toContain("other");
});
