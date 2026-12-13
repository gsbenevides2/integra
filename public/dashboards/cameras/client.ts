import type { camerasRoutes } from "@server/modules/cameras";

import { treaty } from "@elysia/eden";

export function getCamerasEdenClient() {
  return treaty<typeof camerasRoutes>("", {
    keepDomain: true,
  });
}
