import { authz } from "@server/shared/authz";

import Elysia, { status } from "elysia";

import { cameraBody } from "./model";
import { CameraDeviceService } from "./service/devices";
import { scanCameras } from "./service/network";

export const camerasRoutes = new Elysia({
  prefix: "/api/cameras",
  detail: { tags: ["Cameras"] },
})
  .use(authz)
  .get("/discovery", () => scanCameras(), {
    detail: {
      summary: "Discover cameras",
      description:
        "Broadcasts the Xiongmai/iCSee search probe (UDP 34569, no password) for ~4 s and returns each camera with the interfaces that answered, matched against the TP-Link registry, plus the registered interfaces that stayed silent.",
    },
  })
  .get("/devices", () => CameraDeviceService.list(), {
    detail: { summary: "List cameras", description: "Lists the cameras registered for DVRIP access (passwords are never returned)." },
  })
  .post("/devices", ({ body }) => CameraDeviceService.create(body), {
    body: cameraBody,
    detail: { summary: "Register camera", description: "Registers a camera's DVRIP credentials; the password is stored encrypted." },
  })
  .put("/devices/:id", ({ params, body }) => CameraDeviceService.update(params.id, body), {
    body: cameraBody.partial(),
    detail: { summary: "Update camera", description: "Updates a camera's DVRIP credentials. Changing them lifts a wrong-password block." },
  })
  .delete("/devices/:id", ({ params }) => CameraDeviceService.delete(params.id), {
    detail: { summary: "Delete camera", description: "Removes a registered camera." },
  })
  .get(
    "/devices/:id/info",
    async ({ params }) => {
      const info = await CameraDeviceService.readInfo(params.id).catch((error: Error) => error);
      if (info instanceof Error) return status(503, { error: info.message });
      return info ?? status(404, { error: "Câmera não encontrada" });
    },
    {
      detail: {
        summary: "Read camera configuration",
        description:
          "Logs in over DVRIP (TCP 34567) and reads SystemInfo, network config (DHCP, NetCommon, Wi-Fi, UPnP, NTP), cloud/P2P flags, AVEnc.Encode and the internal log (OPLogQuery). Read-only; secrets are redacted.",
      },
    },
  );
