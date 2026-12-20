import { authz } from "@server/shared/authz";

import Elysia from "elysia";
import { z } from "zod";

import { TrainStatusService } from "./service/checks";

export const trainStatusRoutes = new Elysia({
  prefix: "/api/train-status",
  detail: {
    tags: ["TrainStatus"],
  },
})
  .use(authz)
  .get("/lines", () => TrainStatusService.listLatest(), {
    detail: {
      summary: "List Train Lines",
      description: "Latest status check for every tracked train line.",
    },
  })
  .post("/refresh", async () => {
    await TrainStatusService.checkAll();
    return { ok: true };
  }, {
    detail: {
      summary: "Refresh Train Lines",
      description: "Fetches the train line status immediately.",
    },
  })
  .get(
    "/history/summary",
    ({ query }) => TrainStatusService.failureSummary(query.days),
    {
      query: z.object({
        days: z.coerce.number().pipe(z.union([z.literal(7), z.literal(30)])).default(7).meta({
          title: "Days",
          description: "Period, in days: 7 or 30.",
          example: 7,
        }),
      }),
      detail: {
        summary: "Failure Summary",
        description:
          "Share of status checks with an incident per line, per day and per hour of day, over the last 7 or 30 days.",
      },
    },
  )
  .get(
    "/:code/history",
    ({ params, query }) => {
      const before = query.before ? new Date(query.before) : new Date();
      return TrainStatusService.getHistory(Number(params.code), before);
    },
    {
      params: z.object({
        code: z.string().meta({
          title: "Line Code",
          description: "The train line's numeric code.",
          example: "1",
        }),
      }),
      query: z.object({
        before: z.string().optional().meta({
          title: "Before",
          description: "ISO timestamp cursor; returns checks before it.",
        }),
      }),
      detail: {
        summary: "Train Line History",
        description: "Paginated status history and segments for a line.",
      },
    },
  );
