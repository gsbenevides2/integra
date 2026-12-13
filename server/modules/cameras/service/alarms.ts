import net from "node:net";

import { db } from "@server/db";
import { cameraDevices } from "@server/db/schema";
import { sendGotifyMessage } from "@server/shared/gotify";

import { eq } from "drizzle-orm";

import { getLogger, logError, logInfo } from "../../../instrumentation/instrumentLogger";
import { hexToIp } from "./discovery";

const log = getLogger("cameras");

export const ALARM_SERVER_PORT = Number(process.env.CAMERA_ALARM_SERVER_PORT ?? "15002");

/** Camera alarm configs whose events are pushed to Integra (and forwarded to Gotify). */
export const ALARM_CONFIGS = ["Alarm.NetAbort", "Alarm.NetIPConflict", "Alarm.LoginFailed"] as const;

// Motion detection already has MessageEnable on, so the camera pushes motion
// events too once the alarm server is on: those are Frigate's job, dropped here.
const EVENT_LABELS: Record<string, string> = {
  netabort: "a rede caiu",
  netipconflict: "conflito de IP",
  loginfailed: "falha de login",
};
const STATUS_LABELS: Record<string, string> = { start: "início", stop: "fim" };

/** "1.2.3.4" → "0x04030201", the camera's little-endian hex address. */
export function ipToHex(ip: string): string {
  const [a, b, c, d] = ip.split(".").map(Number) as [number, number, number, number];
  return `0x${(((d << 24) | (c << 16) | (b << 8) | a) >>> 0).toString(16).toUpperCase().padStart(8, "0")}`;
}

/**
 * Splits the bytes a camera pushed into JSON messages: DVRIP frames (20-byte
 * header + JSON), or a bare JSON body. Returns the unconsumed tail.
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
      raw = rest.toString("utf8");
      rest = Buffer.alloc(0);
    }
    try {
      messages.push(JSON.parse(raw.replace(/[\0\n]+$/, "")));
    } catch {
      logInfo(log, "Unparsed camera alarm message", { "camera.alarm.raw": raw.slice(0, 500) });
    }
  }
  return { messages, rest };
}

/** Forwards a network-related alarm to Gotify, naming the camera by its registered host. */
export async function handleAlarm(message: Record<string, unknown>, remoteIp: string): Promise<void> {
  const event = String(message.Event ?? "").replace(/^Alarm\./, "");
  logInfo(log, "Camera alarm", { "camera.alarm.event": event, "camera.alarm.message": JSON.stringify(message) });
  const label = EVENT_LABELS[event.toLowerCase()];
  if (!label) return;

  const ip = typeof message.Address === "string" ? hexToIp(message.Address) : remoteIp.replace(/^::ffff:/, "");
  const [camera] = await db.select({ name: cameraDevices.name }).from(cameraDevices).where(eq(cameraDevices.host, ip));
  const status = STATUS_LABELS[String(message.Status ?? "").toLowerCase()];
  await sendGotifyMessage(`📷 ${camera?.name ?? ip}: ${label}${status ? ` (${status})` : ""}.`);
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
      for (const message of messages) {
        handleAlarm(message, socket.remoteAddress ?? "").catch((e) => logError(log, "Camera alarm forward failed", e));
      }
    });
  });
  server.on("error", (e) => logError(log, "Camera alarm server failed", e, { port }));
  server.listen(port);
  return server;
}
