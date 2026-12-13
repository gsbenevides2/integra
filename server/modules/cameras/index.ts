import { authz } from "@server/shared/authz";

import Elysia from "elysia";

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
  });
