import dgram from "node:dgram";

import { SpanKind, trace } from "@opentelemetry/api";

import { withSpan } from "../../../instrumentation/withSpan";

const tracer = trace.getTracer("cameras");

export const DISCOVERY_PORT = 34569;
const HEADER_SIZE = 20;
// DVRIP header for msgId 1530 (0x05FA, "IPSEARCH"), no session, empty body.
const PROBE = Buffer.from("ff00000000000000000000000000fa0500000000", "hex");

export interface DiscoveredInterface {
  mac: string;
  ip: string;
  gateway: string;
  submask: string;
}

export interface DiscoveredCamera {
  hostName: string;
  serial: string;
  version: string;
  buildDate: string;
  interfaces: DiscoveredInterface[];
}

/** "0x0A00A8C0" (little-endian) → "192.168.0.10". */
export function hexToIp(hex: string): string {
  const n = Number.parseInt(hex, 16) >>> 0;
  return [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, n >>> 24].join(".");
}

/**
 * One reply is the 20-byte DVRIP header followed by a JSON body holding
 * `NetWork.NetCommon`. Our own probe echoes back with no body: that, and
 * anything else that does not parse, is ignored.
 */
export function parseReply(msg: Buffer): (DiscoveredInterface & Omit<DiscoveredCamera, "interfaces">) | null {
  if (msg.length <= HEADER_SIZE) return null;
  try {
    const body = JSON.parse(msg.subarray(HEADER_SIZE).toString("utf8").replace(/[\0\n]+$/, ""));
    const net = body["NetWork.NetCommon"];
    if (!net?.HostName || !net.MAC || !net.HostIP || !net.GateWay || !net.Submask) return null;
    return {
      hostName: net.HostName,
      serial: net.SN ?? "",
      version: net.Version ?? "",
      buildDate: net.BuildDate ?? "",
      mac: String(net.MAC).toUpperCase(),
      ip: hexToIp(net.HostIP),
      gateway: hexToIp(net.GateWay),
      submask: hexToIp(net.Submask),
    };
  } catch {
    return null;
  }
}

/**
 * Broadcasts the Xiongmai/iCSee search probe and collects the replies, grouped
 * by HostName (each network interface of a camera answers on its own, several
 * times). Needs no password. Replies are broadcast to port 34569, so this only
 * sees cameras when the process is on the cameras' LAN (see docs/cameras.md).
 */
export function discoverCameras(timeoutMs = 4000): Promise<DiscoveredCamera[]> {
  return withSpan(tracer, "cameras.discover", { kind: SpanKind.CLIENT }, async (span) => {
    const cameras = new Map<string, DiscoveredCamera>();
    const socket = dgram.createSocket({ type: "udp4", reuseAddr: true });
    socket.on("message", (msg) => {
      const reply = parseReply(msg);
      if (!reply) return;
      const { mac, ip, gateway, submask, ...camera } = reply;
      const entry = cameras.get(camera.hostName) ?? { ...camera, interfaces: [] };
      cameras.set(camera.hostName, entry);
      if (!entry.interfaces.some((i) => i.mac === mac)) entry.interfaces.push({ mac, ip, gateway, submask });
    });
    try {
      await new Promise<void>((resolve, reject) => {
        socket.on("error", reject); // later errors land on a settled promise: ignored
        socket.bind(DISCOVERY_PORT, () => resolve());
      });
      socket.setBroadcast(true);
      await new Promise<void>((resolve, reject) =>
        socket.send(PROBE, DISCOVERY_PORT, "255.255.255.255", (error) => (error ? reject(error) : resolve())),
      );
      await Bun.sleep(timeoutMs);
    } finally {
      socket.close();
    }
    span.setAttribute("cameras.count", cameras.size);
    return [...cameras.values()];
  });
}
