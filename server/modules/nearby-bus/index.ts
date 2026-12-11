import { authz, currentUser } from "@server/shared/authz";

import Elysia, { status } from "elysia";
import { z } from "zod";

import { nearbyStopsAt } from "./service/eta";
import { NearbyBusFavoritesService } from "./service/favorites";

const lineParam = z.object({
  line: z.string().min(1).max(10).meta({ title: "Linha", example: "381" }),
});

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
    "/",
    async (ctx) => {
      const stops = await nearbyStopsAt([ctx.query.lat, ctx.query.lng]);
      if (!ctx.query.favoritesOnly) return { stops };
      const favorites = new Set(
        await NearbyBusFavoritesService.list(currentUser(ctx).id),
      );
      return { stops: stops.filter((s) => favorites.has(s.line)) };
    },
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
        favoritesOnly: z.stringbool().optional().meta({
          title: "Somente favoritos",
          description: "Keep only the stops of the user's favorite lines.",
        }),
      }),
      detail: {
        summary: "Nearby Buses",
        description:
          "EMTU lines stops within ~600 m of the position, with live or scheduled arrivals. Pass favoritesOnly=true to keep only the user's favorite lines.",
      },
    },
  )
  .get(
    "/favorites",
    async (ctx) => ({
      lines: await NearbyBusFavoritesService.list(currentUser(ctx).id),
    }),
    {
      detail: {
        summary: "Favorite Bus Lines",
        description: "Bus lines the current user marked as favorites.",
      },
    },
  )
  .post(
    "/favorites/:line",
    async (ctx) => {
      const added = await NearbyBusFavoritesService.add(
        currentUser(ctx).id,
        ctx.params.line,
      );
      if (!added) return status(404, { error: "Linha desconhecida" });
      return { line: ctx.params.line, favorite: true };
    },
    {
      params: lineParam,
      detail: {
        summary: "Add Favorite Bus Line",
        description: "Marks a bus line as a favorite of the current user. Idempotent.",
      },
    },
  )
  .delete(
    "/favorites/:line",
    async (ctx) => {
      await NearbyBusFavoritesService.remove(currentUser(ctx).id, ctx.params.line);
      return { line: ctx.params.line, favorite: false };
    },
    {
      params: lineParam,
      detail: {
        summary: "Remove Favorite Bus Line",
        description: "Removes a bus line from the current user's favorites. Idempotent.",
      },
    },
  );
