import {
  ComputerDesktopIcon,
  CpuChipIcon,
  DevicePhoneMobileIcon,
  DeviceTabletIcon,
  GlobeAltIcon,
  HomeIcon,
  LightBulbIcon,
  PrinterIcon,
  QuestionMarkCircleIcon,
  ServerIcon,
  SpeakerWaveIcon,
  TvIcon,
  VideoCameraIcon,
  WifiIcon,
} from "@heroicons/react/24/outline";
import type { ComponentType, SVGProps } from "react";

import type { TopologyNode } from "./buildTopology";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/** Icons a device can be given; the key is what gets saved. */
export const DEVICE_ICONS: { key: string; label: string; Icon: Icon }[] = [
  { key: "router", label: "Roteador", Icon: WifiIcon },
  { key: "computer", label: "Computador", Icon: ComputerDesktopIcon },
  { key: "phone", label: "Celular", Icon: DevicePhoneMobileIcon },
  { key: "tablet", label: "Tablet", Icon: DeviceTabletIcon },
  { key: "camera", label: "Câmera", Icon: VideoCameraIcon },
  { key: "lamp", label: "Lâmpada", Icon: LightBulbIcon },
  { key: "printer", label: "Impressora", Icon: PrinterIcon },
  { key: "server", label: "Servidor", Icon: ServerIcon },
  { key: "tv", label: "TV", Icon: TvIcon },
  { key: "speaker", label: "Caixa de som", Icon: SpeakerWaveIcon },
  { key: "iot", label: "Dispositivo IoT", Icon: CpuChipIcon },
  { key: "home", label: "Casa", Icon: HomeIcon },
  { key: "other", label: "Outro", Icon: QuestionMarkCircleIcon },
];
const BY_KEY = new Map(DEVICE_ICONS.map((i) => [i.key, i.Icon]));


// first match wins; the names are the ones people give their devices
const BY_NAME: [RegExp, Icon][] = [
  [/c[âa]mera|camera|ipc|\bcam\b/i, VideoCameraIcon],
  [/l[âa]mpada|lamp|luz|light/i, LightBulbIcon],
  [/impressora|printer|^hp$/i, PrinterIcon],
  [/servidor|server/i, ServerIcon],
  [/celular|phone|iphone|android|moto|redmi|galaxy|xiaomi/i, DevicePhoneMobileIcon],
  [/\bpc\b|^mac$|notebook|laptop|desktop/i, ComputerDesktopIcon],
];

/** A Tuya device that is not otherwise recognisable is almost always a lamp or a plug. */
export function iconFor(node: Pick<TopologyNode, "kind" | "label" | "tuya" | "icon">): Icon {
  if (node.kind === "internet") return GlobeAltIcon;
  const chosen = node.icon ? BY_KEY.get(node.icon) : undefined;
  if (chosen) return chosen;
  if (node.kind === "router") return WifiIcon;
  return BY_NAME.find(([re]) => re.test(node.label))?.[1] ?? (node.tuya ? LightBulbIcon : QuestionMarkCircleIcon);
}
