import net from "node:net";

import { afterAll, beforeAll, beforeEach, expect, mock, test } from "bun:test";

import { createFakeDb } from "../../../../helpers/tplink-db";

const fake = createFakeDb();
const sent: string[] = [];
let failSend = false;
let A: typeof import("@server/modules/cameras/service/alarms");
let realGotify: any, encodeFrame: typeof import("@server/modules/cameras/service/dvrip").encodeFrame;

beforeAll(async () => {
  realGotify = { ...(await import("@server/shared/gotify")) };
  ({ encodeFrame } = await import("@server/modules/cameras/service/dvrip"));
  mock.module("@server/db", () => ({ db: fake.db }));
  mock.module("@server/shared/gotify", () => ({
    ...realGotify,
    sendGotifyMessage: async (m: string) => {
      if (failSend) throw new Error("gotify down");
      sent.push(m);
    },
  }));
  A = await import("@server/modules/cameras/service/alarms");
});
afterAll(() => {
  mock.restore();
  mock.module("@server/shared/gotify", () => realGotify);
});
beforeEach(() => {
  fake.reset();
  sent.length = 0;
  failSend = false;
});

test("ipToHex is the inverse of hexToIp and rejects anything but IPv4", () => {
  expect(A.ipToHex("192.168.0.3")).toBe("0x0300A8C0");
  expect(A.ipToHex("10.0.0.255")).toBe("0xFF00000A");
  for (const bad of ["integra.local", "1.2.3", "1.2.3.256", "::1"]) expect(() => A.ipToHex(bad)).toThrow("IPv4 inválido");
});

test("extractMessages reads DVRIP frames, bare JSON and keeps partial frames", () => {
  const frame = encodeFrame(0, 0, 1573, { Event: "NetAbort" });
  const { messages, rest } = A.extractMessages(Buffer.concat([frame, frame.subarray(0, 25)]));
  expect(messages).toEqual([{ Event: "NetAbort" }]);
  expect(rest).toHaveLength(25);
  expect(A.extractMessages(frame.subarray(0, 10)).rest).toHaveLength(10);
  expect(A.extractMessages(Buffer.from('{"Event":"X"}\n')).messages).toEqual([{ Event: "X" }]);
  // bare JSON split across TCP segments is kept until it parses
  const partial = A.extractMessages(Buffer.from('{"Event":'));
  expect(partial).toEqual({ messages: [], rest: Buffer.from('{"Event":') });
  expect(A.extractMessages(Buffer.concat([partial.rest, Buffer.from('"Y"}')])).messages).toEqual([{ Event: "Y" }]);
  // a framed body that is not JSON is logged and skipped
  const bad = encodeFrame(0, 0, 1573, {});
  bad.writeUInt32LE(3, 16);
  expect(A.extractMessages(Buffer.concat([bad.subarray(0, 20), Buffer.from("bad")])).messages).toEqual([]);
});

test("handleAlarm forwards network events from registered IPs only, ignoring the message Address", async () => {
  fake.queue([{ name: "Câmera Frente" }]);
  await A.handleAlarm({ Event: "NetAbort", Status: "Start", Address: "0x0B00A8C0" }, "::ffff:192.168.0.13");
  expect(sent).toEqual(["📷 Câmera Frente: a rede caiu (início)."]);

  fake.queue([{ name: "Câmera Trás" }]);
  await A.handleAlarm({ Event: "Alarm.NetIpConflict" }, "192.168.0.16");
  expect(sent[1]).toBe("📷 Câmera Trás: conflito de IP.");

  fake.queue([]); // spoofed from an unknown host: dropped
  await A.handleAlarm({ Event: "NetAbort", Status: "Stop" }, "::ffff:10.9.9.9");
  await A.handleAlarm({ Event: "MotionDetect", Status: "Start" }, "1.1.1.1");
  await A.handleAlarm({}, "1.1.1.1");
  expect(sent).toHaveLength(2);
});


test("the TCP listener forwards pushed alarms and survives bad input", async () => {
  const server = A.startCameraAlarmServer(0);
  await new Promise((r) => server.once("listening", r));
  const { port } = server.address() as net.AddressInfo;
  const push = async (data: Buffer[]) => {
    const socket = net.createConnection({ host: "127.0.0.1", port });
    await new Promise((r) => socket.once("connect", r));
    for (const d of data) {
      socket.write(d);
      await Bun.sleep(10);
    }
    socket.end();
  };
  const frame = encodeFrame(0, 0, 1573, { Event: "LoginFailed", Status: "Stop" });
  fake.queue([{ name: "tras" }]);
  await push([frame.subarray(0, 15), frame.subarray(15)]);
  await Bun.sleep(30);
  expect(sent).toEqual(["📷 tras: falha de login (fim)."]);

  failSend = true;
  fake.queue([{ name: "tras" }]);
  await push([encodeFrame(0, 0, 1573, { Event: "NetAbort" })]); // logged, not thrown
  await Bun.sleep(30);

  // a connection that keeps sending an endless frame is cut at MAX_BUFFER
  const hog = net.createConnection({ host: "127.0.0.1", port });
  await new Promise((r) => hog.once("connect", r));
  const header = encodeFrame(0, 0, 1573, {}).subarray(0, 20);
  header.writeUInt32LE(0xffffffff, 16);
  hog.write(Buffer.concat([header, Buffer.alloc(A.MAX_BUFFER)]));
  await new Promise((r) => hog.once("close", r));

  const other = A.startCameraAlarmServer(port); // port in use: logged, not thrown
  await Bun.sleep(30);
  other.close();
  server.close();
});

test("default port", () => {
  expect(A.ALARM_SERVER_PORT).toBe(15002);
});
