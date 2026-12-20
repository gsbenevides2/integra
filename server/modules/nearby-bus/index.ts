import { authz } from "@server/shared/authz";

import Elysia from "elysia";
import { z } from "zod";

import { LINE_CODE } from "./model";
import { fetchLineCatalog } from "./service/emtu";
import { nearbyStopsAt } from "./service/eta";
import { linesOverview } from "./service/lines";

export const nearbyBusRoutes = new Elysia({
  prefix: "/api/nearby-bus",
  detail: {
    tags: ["NearbyBus"],
  },
})
  .use(authz)
  .get(
    "/map-config",
    () => ({ apiKey: process.env.GOOGLE_MAPS_API_KEY || null }),
    {
      detail: {
        summary: "Map Config",
        description:
          "Google Maps JavaScript API key for the map (null when not configured). A browser key: restrict it by HTTP referrer in Google Cloud.",
      },
    },
  )
  .get(
    "/catalog",
    async () => ({ lines: await fetchLineCatalog() }),
    {
      detail: {
        summary: "Line Catalog",
        description:
          "Every EMTU line with its origin and destination, for search suggestions. Cached for a day.",
      },
    },
  )
  .get(
    "/lines",
    async ({ query }) => ({ lines: await linesOverview(query.codes) }),
    {
      query: z.object({
        // Elysia already splits "a,b" into an array; a single code stays a string.
        codes: z
          .preprocess(
            (v) => (typeof v === "string" ? v.split(",") : v),
            z.array(z.string().regex(LINE_CODE)).min(1).max(10),
          )
          .optional()
          .meta({
            title: "Line Codes",
            description: "Comma-separated EMTU line codes, up to 10. Defaults to 381 and 215.",
            example: "381,287",
          }),
      }),
      detail: {
        summary: "Lines Overview",
        description:
          "Fare, operator, full timetable (weekday, Saturday, Sunday/holiday) and fleet health (active, off route, silent) of EMTU lines. Unknown codes are left out.",
      },
    },
  )
  .get(
    "/",
    async ({ query }) => ({
      stops: await nearbyStopsAt([query.lat, query.lng]),
    }),
    {
      query: z.object({
        lat: z.coerce.number().min(-90).max(90).meta({
          title: "Latitude",
          example: -23.54,
        }),
        lng: z.coerce.number().min(-180).max(180).meta({
          title: "Longitude",
          example: -46.31,
        }),
      }),
      detail: {
        summary: "Nearby Buses",
        description:
          "EMTU lines 381 and 215 stops within ~600 m of the position, with live or scheduled arrivals.",
      },
    },
  );
