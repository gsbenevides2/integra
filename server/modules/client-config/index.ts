import { version } from "@server/utils/getProjectInfo";

import { Elysia } from "elysia";

/** What the frontend needs before it knows the user. */
export interface ClientConfig {
  version: string;
  /** OpenObserve RUM. Null when the server has no RUM configured. */
  rum: {
    clientToken: string;
    site: string;
    organization: string;
    env: string;
  } | null;
}

export function getClientConfig(env: NodeJS.ProcessEnv = process.env): ClientConfig {
  const clientToken = env.PUBLIC_RUM_TOKEN;
  const site = env.PUBLIC_RUM_SITE;
  const organization = env.PUBLIC_OTEL_ORGANIZATION;
  return {
    version,
    rum:
      clientToken && site && organization
        ? {
          clientToken,
          site,
          organization,
          env: env.NODE_ENV === "production" ? "production" : "development",
        }
        : null,
  };
}

/**
 * Public (outside `/api/`, so outside the authz guard): the web app reads it to
 * start RUM, including on the login screen. It only carries the RUM client
 * token, which is meant for browsers.
 */
export const clientConfigRoutes = new Elysia({
  detail: { tags: ["Client"] },
}).get("/client-config", () => getClientConfig(), {
  detail: {
    summary: "Client configuration",
    description:
      "Public frontend settings: the app version and the OpenObserve RUM client token, site and organization.",
  },
});
