import staticPlugin from "@elysia/static";
import { Elysia } from "elysia";

/**
 * Serves the prebuilt frontend's files from `assets` when there is one (production
 * images run `bun run build:web`); otherwise a no-op plugin, because dev bundles
 * public/index.html on the fly.
 */
export async function builtAssets(prebuilt: boolean, assets: string) {
  return prebuilt
    ? await staticPlugin({ assets, prefix: "/", detail: { hide: true } })
    : new Elysia();
}
