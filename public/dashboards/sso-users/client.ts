import type { ssoUsersRoutes } from "@server/modules/sso-users";

import { treaty } from "@elysia/eden";

export function getSsoUsersEdenClient() {
  return treaty<typeof ssoUsersRoutes>("", {
    keepDomain: true,
  });
}
