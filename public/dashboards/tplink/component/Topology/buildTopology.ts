export interface TopologyDevice {
  id: string;
  name: string;
  type: "router" | "client";
  isController: boolean;
  /** Icon the user picked (key of DEVICE_ICONS), if any. */
  icon?: string | null;
  interfaces: { mac: string }[];
}

export interface TopologyOnlineDevice {
  mac: string;
  ip: string;
  name: string;
  routerInterface: string;
  /** MAC of the mesh node this device hangs from ("" when unknown). */
  parentMac?: string | null;
  link?: string | null;
}

export interface TopologyTuyaDevice {
  /** Id of the device on the Tuya dashboard. */
  id: string;
  name: string;
  mac: string;
}

const hexOnly = (mac: string) => mac.toLowerCase().replace(/[^0-9a-f]/g, "");

/** The Tuya device that owns one of these MACs, whatever format either side writes them in. */
export function findTuyaDevice(
  macs: (string | undefined)[],
  tuyaDevices: TopologyTuyaDevice[],
): TopologyTuyaDevice | undefined {
  const wanted = new Set(macs.filter(Boolean).map((m) => hexOnly(m!)));
  return tuyaDevices.find((d) => wanted.has(hexOnly(d.mac)));
}

export type TopologyKind = "internet" | "router" | "client";

/** One node per device (never per network interface). */
export interface TopologyNode {
  id: string;
  kind: TopologyKind;
  label: string;
  ip?: string;
  /** How it reaches the network: the connection and its quality, or "Desconectado". */
  via?: string;
  online: boolean;
  /** The device's own MAC (the active interface when it has several). */
  mac?: string;
  /** Recognised as a Tuya device by its MAC. */
  tuya?: boolean;
  /** Icon picked for the registered device (key of DEVICE_ICONS). */
  icon?: string;
  /** The registered device this node stands for, when there is one (opens its card). */
  deviceId?: string;
}

/** Edges come parent first, in display order. */
export interface TopologyEdge {
  from: string;
  to: string;
  online: boolean;
}

export interface Topology {
  nodes: TopologyNode[];
  edges: TopologyEdge[];
}

const join = (...parts: (string | undefined | null)[]) => parts.filter(Boolean).join(" · ") || undefined;
const OFFLINE = "Desconectado";
/** "Wifi 5 GHz no Canal 36" -> "Wifi 5 GHz": the channel is detail the card shows, not the map. */
const shortConnection = (via: string) => via.replace(/ no Canal \d+$/, "").replace(/GHz GHz/, "GHz");

/**
 * Builds the network graph from data the TP-Link dashboard already loads:
 * internet → controller → agents (by their backhaul) → clients (by the node
 * they are associated to). A parent the router did not report, or one that is
 * not a registered router, falls back to the controller.
 */
export function buildTopology(
  devices: TopologyDevice[],
  onlineDevices: TopologyOnlineDevice[],
  wan: { wanIp?: string; connectionStatus?: string } | null,
  tuyaDevices: TopologyTuyaDevice[] = [],
): Topology {
  // Tuya reports MACs in its own format; compare digits only
  const tuyaByMac = new Map(tuyaDevices.map((d) => [hexOnly(d.mac), d]));
  const onlineByMac = new Map(onlineDevices.map((d) => [d.mac.toUpperCase(), d]));
  const onlineEntry = (device: TopologyDevice) =>
    device.interfaces.map((i) => onlineByMac.get(i.mac.toUpperCase())).find(Boolean);
  const via = (entry: TopologyOnlineDevice | undefined) =>
    entry ? join(shortConnection(entry.routerInterface), entry.link) : OFFLINE;
  // the active interface's MAC, else the first one registered
  const macOf = (device: TopologyDevice, entry: TopologyOnlineDevice | undefined) => entry?.mac ?? device.interfaces[0]?.mac;
  const tuyaOf = (mac: string | undefined) => (mac ? tuyaByMac.get(hexOnly(mac)) : undefined);

  const wanOnline = wan?.connectionStatus === "Connected";
  const controller = devices.find((d) => d.type === "router" && d.isController);
  const routers = devices.filter((d) => d.type === "router" && !d.isController);
  const routerByMac = new Map<string, string>();
  for (const r of devices.filter((d) => d.type === "router")) {
    for (const i of r.interfaces) routerByMac.set(i.mac.toUpperCase(), r.isController ? "controller" : r.id);
  }
  const parentOf = (entry: TopologyOnlineDevice | undefined) =>
    routerByMac.get((entry?.parentMac ?? "").toUpperCase()) ?? "controller";

  // children of each router node, in display order
  const children = new Map<string, TopologyNode[]>();
  const attach = (parent: string, child: TopologyNode) => children.set(parent, [...(children.get(parent) ?? []), child]);

  const agentParent = new Map(routers.map((r) => [r.id, parentOf(onlineEntry(r))]));
  // bad data (an agent that is its own ancestor) hangs from the controller instead of vanishing
  const loops = (id: string): boolean => {
    for (let cur = id, hops = 0; cur !== "controller"; cur = agentParent.get(cur)!) {
      if (hops++ > routers.length) return true;
    }
    return false;
  };
  for (const agent of routers) {
    const entry = onlineEntry(agent);
    const parent = loops(agent.id) ? "controller" : agentParent.get(agent.id)!;
    attach(parent, {
      id: agent.id,
      kind: "router",
      label: agent.name,
      ip: entry?.ip,
      via: via(entry),
      online: !!entry,
      mac: macOf(agent, entry),
      icon: agent.icon ?? undefined,
      deviceId: agent.id,
    });
  }

  const registeredMacs = new Set(devices.flatMap((d) => d.interfaces.map((i) => i.mac.toUpperCase())));
  const clients = [
    ...devices.filter((d) => d.type === "client").map((d) => {
      const entry = onlineEntry(d);
      const mac = macOf(d, entry);
      return { entry, id: d.id, label: d.name, mac, tuya: tuyaOf(mac), icon: d.icon ?? undefined, deviceId: d.id };
    }),
    ...onlineDevices
      .filter((d) => !registeredMacs.has(d.mac.toUpperCase()))
      // a device the router only knows by hostname gets its Tuya name when the MAC matches
      .map((d) => ({
        entry: d,
        id: `mac:${d.mac}`,
        label: tuyaOf(d.mac)?.name ?? d.name,
        mac: d.mac,
        tuya: tuyaOf(d.mac),
        icon: undefined,
        deviceId: undefined,
      })),
  ].sort(
    // online first, then by how they connect, so clients of one kind sit together
    (a, b) =>
      Number(!!b.entry) - Number(!!a.entry) ||
      (a.entry?.routerInterface ?? "").localeCompare(b.entry?.routerInterface ?? "") ||
      a.label.localeCompare(b.label),
  );
  for (const c of clients) {
    attach(parentOf(c.entry), {
      id: c.id,
      kind: "client",
      label: c.label,
      ip: c.entry?.ip || undefined,
      via: via(c.entry),
      online: !!c.entry,
      mac: c.mac,
      tuya: !!c.tuya,
      icon: c.icon,
      deviceId: c.deviceId,
    });
  }

  const nodes: TopologyNode[] = [
    { id: "internet", kind: "internet", label: "Internet", ip: wan?.wanIp, online: wanOnline },
    {
      id: "controller",
      kind: "router",
      label: controller?.name ?? "Roteador",
      ip: controller && onlineEntry(controller)?.ip,
      online: true,
      mac: controller && macOf(controller, onlineEntry(controller)),
      icon: controller?.icon ?? undefined,
      deviceId: controller?.id,
    },
  ];
  const edges: TopologyEdge[] = [{ from: "internet", to: "controller", online: wanOnline }];
  const walk = (id: string) => {
    for (const kid of children.get(id) ?? []) {
      nodes.push(kid);
      edges.push({ from: id, to: kid.id, online: kid.online });
      walk(kid.id);
    }
  };
  walk("controller");
  return { nodes, edges };
}
