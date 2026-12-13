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

test("ipToHex is the inverse of hexToIp", () => {
  expect(A.ipToHex("192.168.0.3")).toBe("0x0300A8C0");
  expect(A.ipToHex("10.0.0.255")).toBe("0xFF00000A");
});

test("extractMessages reads DVRIP frames, bare JSON and keeps partial frames", () => {
  const frame = encodeFrame(0, 0, 1573, { Event: "NetAbort" });
  const { messages, rest } = A.extractMessages(Buffer.concat([frame, frame.subarray(0, 25)]));
  expect(messages).toEqual([{ Event: "NetAbort" }]);
  expect(rest).toHaveLength(25);
  expect(A.extractMessages(frame.subarray(0, 10)).rest).toHaveLength(10);
  expect(A.extractMessages(Buffer.from('{"Event":"X"}\n')).messages).toEqual([{ Event: "X" }]);
  expect(A.extractMessages(Buffer.from("garbage")).messages).toEqual([]);
});

test("handleAlarm forwards network events with the camera name and drops the rest", async () => {
  fake.queue([{ name: "frente" }]);
  await A.handleAlarm({ Event: "NetAbort", Status: "Start", Address: "0x0A00A8C0" }, "::ffff:192.168.0.13");
  expect(sent).toEqual(["📷 frente: a rede caiu (início)."]);
  fake.queue([]);
  await A.handleAlarm({ Event: "NetAbort", Status: "Stop", Address: "0x0A00A8C0" }, "::ffff:192.168.0.13");
  expect(sent[1]).toBe("📷 192.168.0.10: a rede caiu (fim).");

  fake.queue([]);
  await A.handleAlarm({ Event: "Alarm.NetIpConflict" }, "::ffff:192.168.0.11");
  expect(sent[2]).toBe("📷 192.168.0.11: conflito de IP.");

  await A.handleAlarm({ Event: "MotionDetect", Status: "Start" }, "1.1.1.1");
  await A.handleAlarm({}, "1.1.1.1");
  expect(sent).toHaveLength(3);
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
  await push([encodeFrame(0, 0, 1573, { Event: "NetAbort" })]); // logged, not thrown
  await Bun.sleep(30);

  const other = A.startCameraAlarmServer(port); // port in use: logged, not thrown
  await Bun.sleep(30);
  other.close();
  server.close();
});

test("default port", () => {
  expect(A.ALARM_SERVER_PORT).toBe(15002);
});
