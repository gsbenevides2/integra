import type { camerasRoutes } from "@server/modules/cameras";

import { treaty } from "@elysia/eden";

export function getCamerasEdenClient() {
  return treaty<typeof camerasRoutes>("", {
    keepDomain: true,
    // the cameras' times ("2026-12-13 08:00:00") must stay text: Eden turns the
    // 01h-12h ones into Dates, which broke the recordings list
    parseDate: false,
  });
}
