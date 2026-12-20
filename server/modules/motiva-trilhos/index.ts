import { authz } from "@server/shared/authz";

import Elysia from "elysia";
import { z } from "zod";

import { CCR_LINE_IDS } from "./model";
import { commuteStatus, generalAlert, lineDepartures, motivaLines } from "./service/motiva";

export const motivaTrilhosRoutes = new Elysia({
  prefix: "/api/motiva-trilhos",
  detail: {
    tags: ["MotivaTrilhos"],
  },
})
  .use(authz)
  .get(
    "/",
    async () => ({ legs: await commuteStatus() }),
    {
      detail: {
        summary: "Commute Next Trains",
        description:
          "Next-train ETA for the fixed Luz↔Pinheiros↔Morumbi commute (lines 4-Amarela and 9-Esmeralda), both directions.",
      },
    },
  )
  .get(
    "/alert",
    async () => ({ alert: await generalAlert() }),
    {
      detail: {
        summary: "General Alert",
        description: "Notice published on the Motiva app's home screen (strike, outage), or null.",
      },
    },
  )
  .get(
    "/lines",
    async () => ({ lines: await motivaLines() }),
    {
      detail: {
        summary: "Lines and Stations",
        description: "Lines 4, 5, 8 and 9 with their stations, connections, size/travel time and fare.",
      },
    },
  )
  .get(
    "/lines/:lineId/departures",
    ({ params }) => lineDepartures(params.lineId),
    {
      params: z.object({
        lineId: z.enum(CCR_LINE_IDS).meta({
          title: "Line ID",
          description: "A line id, as returned by /lines.",
          example: "CCRVM8e9-L9",
        }),
      }),
      detail: {
        summary: "Line Next Trains",
        description:
          "Next train at every station of line 4, 5, 8 or 9, towards each end. Line 5 has no forecast in the Motiva app.",
      },
    },
  );
