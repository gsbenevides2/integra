import { EventEmitter } from "node:events";

import { afterAll, beforeAll, expect, mock, test } from "bun:test";

let D: typeof import("@server/modules/cameras/service/discovery");
let realDgram: any;
let bindError: Error | null = null;
let sendError: Error | null = null;
const sent: unknown[][] = [];
let closed = 0;

const reply = (net: Record<string, unknown>) =>
  Buffer.concat([Buffer.alloc(20), Buffer.from(JSON.stringify({ "NetWork.NetCommon": net }) + "\n\0")]);
const cam = (mac: string, hostIp: string) => ({
  HostName: "camera_1dd2",
  MAC: mac,
  HostIP: hostIp,
  GateWay: "0x0100A8C0",
  Submask: "0x00FFFFFF",
  SN: "sn1",
  Version: "V5",
  BuildDate: "2023-12-15",
});

class FakeSocket extends EventEmitter {
  bind(_port: number, cb: () => void) {
    if (bindError) queueMicrotask(() => this.emit("error", bindError));
    else cb();
  }
  setBroadcast() {}
  send(...args: unknown[]) {
    sent.push(args);
    const done = args.at(-1) as (e: Error | null) => void;
    if (sendError) return done(sendError);
    for (const msg of [
      Buffer.alloc(20), // our own probe echoing back
      reply(cam("00:12:43:a3:92:16", "0x0A00A8C0")),
      reply(cam("00:12:43:a3:92:16", "0x0A00A8C0")), // cameras answer more than once
      reply(cam("48:9a:5b:57:1d:d2", "0x0D00A8C0")),
      reply({ ...cam("a0:ac:78:64:fd:26", "0x1000A8C0"), HostName: "camera_fd26", SN: undefined, Version: undefined, BuildDate: undefined }),
    ])
      this.emit("message", msg);
    done(null);
  }
  close() {
    closed++;
  }
}

beforeAll(async () => {
  realDgram = { ...(await import("node:dgram")) };
  mock.module("node:dgram", () => ({ default: { createSocket: () => new FakeSocket() } }));
  D = await import("@server/modules/cameras/service/discovery");
});
afterAll(() => mock.module("node:dgram", () => realDgram));

test("hexToIp decodes little-endian hex", () => {
  expect(D.hexToIp("0x0A00A8C0")).toBe("192.168.0.10");
  expect(D.hexToIp("0x00FFFFFF")).toBe("255.255.255.0");
});

test("parseReply ignores echoes, junk and bodies without NetCommon", () => {
  expect(D.parseReply(Buffer.alloc(20))).toBeNull();
  expect(D.parseReply(Buffer.concat([Buffer.alloc(20), Buffer.from("not json")]))).toBeNull();
  expect(D.parseReply(Buffer.concat([Buffer.alloc(20), Buffer.from("{}")]))).toBeNull();
  expect(D.parseReply(reply({ HostName: "x" }))).toBeNull();
  // address fields missing: not turned into a fake 0.0.0.0
  expect(D.parseReply(reply({ ...cam("00:12:43:a3:92:16", "0x0A00A8C0"), HostIP: undefined }))).toBeNull();
});

test("discoverCameras groups replies by HostName and dedupes interfaces", async () => {
  const cameras = await D.discoverCameras(1);
  expect(sent[0]![1]).toBe(34569);
  expect(sent[0]![2]).toBe("255.255.255.255");
  expect((sent[0]![0] as Buffer).toString("hex")).toBe("ff00000000000000000000000000fa0500000000");
  expect(cameras).toEqual([
    {
      hostName: "camera_1dd2",
      serial: "sn1",
      version: "V5",
      buildDate: "2023-12-15",
      interfaces: [
        { mac: "00:12:43:A3:92:16", ip: "192.168.0.10", gateway: "192.168.0.1", submask: "255.255.255.0" },
        { mac: "48:9A:5B:57:1D:D2", ip: "192.168.0.13", gateway: "192.168.0.1", submask: "255.255.255.0" },
      ],
    },
    {
      hostName: "camera_fd26",
      serial: "",
      version: "",
      buildDate: "",
      interfaces: [{ mac: "A0:AC:78:64:FD:26", ip: "192.168.0.16", gateway: "192.168.0.1", submask: "255.255.255.0" }],
    },
  ]);
  expect(closed).toBe(1);
});

test("a probe that cannot be sent rejects instead of reporting no cameras", async () => {
  sendError = new Error("ENETUNREACH");
  const before = closed;
  await expect(D.discoverCameras(1)).rejects.toThrow("ENETUNREACH");
  expect(closed).toBe(before + 1);
  sendError = null;
});

test("a bind failure rejects and still closes the socket", async () => {
  bindError = new Error("EADDRINUSE");
  await expect(D.discoverCameras(1)).rejects.toThrow("EADDRINUSE");
  expect(closed).toBe(3);
  bindError = null;
});
