import { z } from "zod";

export const PLATFORMS = [
  "incident",
  "instatus",
  "atlassian",
  "generic",
  "wake",
  "shopify",
  "cloudflare",
] as const;
export type Platform = (typeof PLATFORMS)[number];

/** Platforms whose fetcher always requests a fixed public URL, so "ignore SSL" has no effect. */
const FIXED_URL_PLATFORMS: readonly Platform[] = ["shopify", "cloudflare"];

export function supportsIgnoreSsl(type: Platform): boolean {
  return !FIXED_URL_PLATFORMS.includes(type);
}

export const platformBody = z.object({
  name: z.string().meta({
    title: "Name",
    description: "Display name for the platform",
    example: "Shopify",
  }),
  url: z.string().meta({
    title: "URL",
    description: "Status page or endpoint URL to check",
    example: "https://www.shopifystatus.com",
  }),
  type: z.enum(PLATFORMS).meta({
    title: "Type",
    description: "Which fetcher to use when checking this platform",
    example: "shopify",
  }),
  ignoreSsl: z.boolean().default(false).meta({
    title: "Ignore SSL",
    description:
      "Skip SSL/TLS certificate validation when checking this platform",
    example: false,
  }),
});
export type PlatformBody = z.infer<typeof platformBody>;

export const historyQuery = z.object({
  before: z.string().optional().meta({
    title: "Before",
    description: "ISO timestamp cursor; returns history entries older than this",
    example: "2026-09-26T12:00:00.000Z",
  }),
});
