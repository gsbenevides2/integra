import { authz } from "@server/shared/authz";

import Elysia from "elysia";

import { commuteStatus } from "./service/motiva";

export const motivaTrilhosRoutes = new Elysia({
  prefix: "/api/motiva-trilhos",
  detail: {
    tags: ["MotivaTrilhos"],
  },
}).use(authz).get(
  "/",
  async () => ({ legs: await commuteStatus() }),
  {
    detail: {
      summary: "Commute Next Trains",
      description:
        "Next-train ETA for the fixed Luz↔Pinheiros↔Morumbi commute (lines 4-Amarela and 9-Esmeralda), both directions.",
    },
  },
);
