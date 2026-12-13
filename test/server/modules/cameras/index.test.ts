import { afterAll, beforeAll, expect, mock, spyOn, test } from "bun:test";

import { installTestAuthz } from "../../../helpers/auth";

let app: { handle: (r: Request) => Promise<Response> };
let restoreAuthz: () => void;
let realNetwork: any;
let S: any;
const seen: string[] = [];

beforeAll(async () => {
  realNetwork = { ...(await import("@server/modules/cameras/service/network")) };
  mock.module("@server/modules/cameras/service/network", () => ({
    ...realNetwork,
    scanCameras: async () => [{ hostName: "camera_1dd2" }],
  }));
  restoreAuthz = await installTestAuthz();
  ({ camerasRoutes: app } = (await import("@server/modules/cameras/index")) as any);
  S = await import("@server/modules/cameras/service/devices");
  for (const m of ["list", "create", "update", "delete"] as const) {
    spyOn(S.CameraDeviceService, m).mockImplementation((async (...a: unknown[]) => {
      seen.push(m + ":" + JSON.stringify(a));
      return { ok: m };
    }) as any);
  }
});
afterAll(() => {
  restoreAuthz?.();
  mock.restore();
  mock.module("@server/modules/cameras/service/network", () => realNetwork);
});

const call = (method: string, path: string, body?: unknown) =>
  app.handle(
    new Request("http://localhost" + path, {
      method,
      headers: { "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    }),
  );

test("GET /api/cameras/discovery returns the scan", async () => {
  expect(await (await call("GET", "/api/cameras/discovery")).json()).toEqual([{ hostName: "camera_1dd2" }]);
});

test("device routes delegate to the service and validate the body", async () => {
  const body = { tplinkDeviceId: "d1", username: "admin", password: "x", passwordHashed: true };
  expect(await (await call("GET", "/api/cameras/devices")).json()).toEqual({ ok: "list" });
  await call("POST", "/api/cameras/devices", body);
  await call("PUT", "/api/cameras/devices/c1", { username: "root" });
  await call("DELETE", "/api/cameras/devices/c1");
  expect(seen).toContain("create:" + JSON.stringify([body]));
  expect(seen).toContain('update:["c1",{"username":"root"}]');
  expect(seen).toContain('delete:["c1"]');
  expect((await call("POST", "/api/cameras/devices", { tplinkDeviceId: "" })).status).toBe(422);
});

test("info maps not-found to 404 and camera failures to 503", async () => {
  const read = spyOn(S.CameraDeviceService, "readInfo");
  read.mockResolvedValueOnce({ name: "frente", host: "h", items: {} });
  expect((await (await call("GET", "/api/cameras/devices/c1/info")).json()).name).toBe("frente");
  read.mockResolvedValueOnce(null);
  expect((await call("GET", "/api/cameras/devices/x/info")).status).toBe(404);
  read.mockRejectedValueOnce(new Error("Usuário ou senha incorretos"));
  const res = await call("GET", "/api/cameras/devices/c1/info");
  expect(res.status).toBe(503);
  expect(await res.json()).toEqual({ error: "Usuário ou senha incorretos" });
});

test("alarms route: result, 404 and 503", async () => {
  const enable = spyOn(S.CameraDeviceService, "enableAlarms");
  enable.mockResolvedValueOnce({ enabled: ["Alarm.NetAbort"], skipped: [] });
  expect((await (await call("POST", "/api/cameras/devices/c1/alarms")).json()).enabled).toEqual(["Alarm.NetAbort"]);
  enable.mockResolvedValueOnce(null);
  expect((await call("POST", "/api/cameras/devices/x/alarms")).status).toBe(404);
  enable.mockRejectedValueOnce(new Error("Ret 205"));
  expect((await call("POST", "/api/cameras/devices/c1/alarms")).status).toBe(503);
});

test("network-settings route: validates, 404 and 503", async () => {
  const apply = spyOn(S.CameraDeviceService, "applyNetworkSettings");
  apply.mockResolvedValueOnce({ applied: ["NetWork.Upnp"], skipped: [] });
  expect((await (await call("POST", "/api/cameras/devices/c1/network-settings", { disableUpnp: true })).json()).applied).toEqual(["NetWork.Upnp"]);
  expect(apply.mock.calls[0]).toEqual(["c1", { disableUpnp: true }]);
  expect((await call("POST", "/api/cameras/devices/c1/network-settings", { ntpServer: "evil; rm" })).status).toBe(422);
  apply.mockResolvedValueOnce(null);
  expect((await call("POST", "/api/cameras/devices/x/network-settings", {})).status).toBe(404);
  apply.mockRejectedValueOnce(new Error("Ret 205"));
  expect((await call("POST", "/api/cameras/devices/c1/network-settings", {})).status).toBe(503);
});
