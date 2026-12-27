import type { sessionsRoutes } from "@server/modules/sessions";

import { treaty } from "@elysia/eden";

export function getSessionsEdenClient() {
  return treaty<typeof sessionsRoutes>("", {
    keepDomain: true,
  });
}
