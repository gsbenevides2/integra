import { afterAll, beforeAll, expect, mock, test } from "bun:test";

import { installTestAuthz } from "../../../helpers/auth";

let app: { handle: (r: Request) => Promise<Response> };
let restoreAuthz: () => void;
let realNetwork: any;

beforeAll(async () => {
  realNetwork = { ...(await import("@server/modules/cameras/service/network")) };
  mock.module("@server/modules/cameras/service/network", () => ({
    ...realNetwork,
    scanCameras: async () => [{ hostName: "camera_1dd2" }],
  }));
  restoreAuthz = await installTestAuthz();
  ({ camerasRoutes: app } = (await import("@server/modules/cameras/index")) as any);
});
afterAll(() => {
  restoreAuthz?.();
  mock.module("@server/modules/cameras/service/network", () => realNetwork);
});

test("GET /api/cameras/discovery returns the scan", async () => {
  const res = await app.handle(new Request("http://localhost/api/cameras/discovery"));
  expect(await res.json()).toEqual([{ hostName: "camera_1dd2" }]);
});
