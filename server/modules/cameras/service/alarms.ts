import net from "node:net";

import { db } from "@server/db";
import { tplinkDevices, tplinkInterfaces } from "@server/db/schema";
import { sendGotifyMessage } from "@server/shared/gotify";

import { SpanKind, trace } from "@opentelemetry/api";
import { eq } from "drizzle-orm";

import { getLogger, logError, logInfo } from "../../../instrumentation/instrumentLogger";
import { cameraAlarms } from "../../../instrumentation/metrics";
import { withSpan } from "../../../instrumentation/withSpan";

const log = getLogger("cameras");
const tracer = trace.getTracer("cameras");

export const ALARM_SERVER_PORT = Number(process.env.CAMERA_ALARM_SERVER_PORT ?? "15002");
/** Bytes buffered per connection before it is dropped (a real alarm is < 1 KiB). */
export const MAX_BUFFER = 64 * 1024;

/** Camera alarm configs whose events are pushed to Integra (and forwarded to Gotify). */
export const ALARM_CONFIGS = ["Alarm.NetAbort", "Alarm.NetIPConflict", "Alarm.LoginFailed"] as const;

// Motion detection already has MessageEnable on, so the camera pushes motion
// events too once the alarm server is on: those are the recorder's job, dropped here.
const EVENT_LABELS: Record<string, string> = {
  netabort: "a rede caiu",
  netipconflict: "conflito de IP",
  loginfailed: "falha de login",
};
const STATUS_LABELS: Record<string, string> = { start: "início", stop: "fim" };

/** "1.2.3.4" → "0x04030201", the camera's little-endian hex address. */
export function ipToHex(ip: string): string {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    throw new Error(`IPv4 inválido: ${ip}`);
  }
  const [a, b, c, d] = parts as [number, number, number, number];
  return `0x${(((d << 24) | (c << 16) | (b << 8) | a) >>> 0).toString(16).toUpperCase().padStart(8, "0")}`;
}

/**
 * Splits the bytes a camera pushed into JSON messages: DVRIP frames (20-byte
 * header + JSON), or a bare JSON body. Returns the unconsumed tail: a partial
 * frame, or bare JSON that does not parse yet (it may still be arriving).
 */
export function extractMessages(buffer: Buffer): { messages: Record<string, unknown>[]; rest: Buffer } {
  const messages: Record<string, unknown>[] = [];
  let rest = buffer;
  while (rest.length > 0) {
    let raw: string;
    if (rest[0] === 0xff) {
      if (rest.length < 20 || rest.length < 20 + rest.readUInt32LE(16)) break;
      raw = rest.subarray(20, 20 + rest.readUInt32LE(16)).toString("utf8");
      rest = rest.subarray(20 + rest.readUInt32LE(16));
    } else {
      try {
        messages.push(JSON.parse(rest.toString("utf8").replace(/[\0\n]+$/, "")));
        rest = Buffer.alloc(0);
      } catch {
        // incomplete: wait for more bytes (the listener caps the buffer)
      }
      break;
    }
    try {
      messages.push(JSON.parse(raw.replace(/[\0\n]+$/, "")));
    } catch {
      logInfo(log, "Unparsed camera alarm message", { "camera.alarm.raw": raw.slice(0, 500) });
    }
  }
  return { messages, rest };
}

/**
 * Forwards a network-related alarm to Gotify. The listener is unauthenticated
 * (the protocol has nothing for it), so only connections from an IP registered
 * in the TP-Link registry count; the device name labels the message. The
 * `Address` inside the message is not trusted.
 */
export function handleAlarm(message: Record<string, unknown>, remoteIp: string): Promise<void> {
  const event = String(message.Event ?? "").replace(/^Alarm\./, "");
  const ip = remoteIp.replace(/^::ffff:/, "");
  // a push from the camera: its own trace
  return withSpan(tracer, "cameras.alarm", { kind: SpanKind.SERVER, attributes: { "camera.alarm.event": event, "client.address": ip } }, () =>
    forwardAlarm(message, event, ip),
  );
}

async function forwardAlarm(message: Record<string, unknown>, event: string, ip: string): Promise<void> {
  logInfo(log, "Camera alarm", { "camera.alarm.event": event, "client.address": ip, "camera.alarm.message": JSON.stringify(message) });
  const label = EVENT_LABELS[event.toLowerCase()];
  if (!label) return;

  const [device] = await db
    .select({ name: tplinkDevices.name })
    .from(tplinkInterfaces)
    .innerJoin(tplinkDevices, eq(tplinkDevices.id, tplinkInterfaces.deviceId))
    .where(eq(tplinkInterfaces.ip, ip));
  if (!device) return logInfo(log, "Camera alarm from unregistered IP dropped", { "client.address": ip });
  cameraAlarms.add(1, { "camera.alarm.event": event, "device.name": device.name });
  const status = STATUS_LABELS[String(message.Status ?? "").toLowerCase()];
  await sendGotifyMessage(`📷 ${device.name}: ${label}${status ? ` (${status})` : ""}.`);
}

/**
 * TCP listener for the cameras' "GENERAL" alarm-server protocol
 * (NetWork.AlarmServer). Cameras connect and push JSON alarm messages.
 */
export function startCameraAlarmServer(port = ALARM_SERVER_PORT): net.Server {
  const server = net.createServer((socket) => {
    let buffer: Buffer = Buffer.alloc(0);
    // idle or broken connections are just dropped (listeners run with this = socket)
    socket.setTimeout(60_000);
    socket.on("timeout", socket.destroy);
    socket.on("error", socket.destroy);
    socket.on("data", (chunk: Buffer) => {
      const { messages, rest } = extractMessages(Buffer.concat([buffer, chunk]));
      buffer = rest;
      if (buffer.length > MAX_BUFFER) return void socket.destroy();
      for (const message of messages) {
        handleAlarm(message, socket.remoteAddress ?? "").catch((e) => logError(log, "Camera alarm forward failed", e));
      }
    });
  });
  server.on("error", (e) => logError(log, "Camera alarm server failed", e, { port }));
  // with MAX_BUFFER this caps the listener at ~1 MiB, whoever on the LAN connects
  server.maxConnections = 16;
  server.listen(port);
  return server;
}
