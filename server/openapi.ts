import path from "node:path";

import { authz } from "@server/shared/authz";

import { openapi as elysiaOpenapi } from "@elysia/openapi";
import { Elysia } from "elysia";

import { m2mGuide } from "./openapiGuide";
import {
  author,
  description,
  license,
  repository,
  title,
  version,
} from "./utils/getProjectInfo";

const licenseUrl = new URL(repository.url);

licenseUrl.pathname = path.posix.join(
  licenseUrl.pathname,
  "/blob/main/LICENSE",
);

export const openapi = new Elysia()
  .use(authz)
  .use(
    elysiaOpenapi({
      documentation: {
        info: {
          title,
          version,
          contact: {
            email: author.email,
            name: author.name,
            url: author.url,
          },
          description: `${description}\n\n${m2mGuide()}`,
          license: {
            name: license,
            url: licenseUrl.toString(),
          },
        },
        components: {
          securitySchemes: {
            bearer: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
          },
        },
      },
      scalar: {
        withDefaultFonts: false,
        showDeveloperTools: "localhost",
        hideDarkModeToggle: true,
        forceDarkModeState: "dark",
      },
    }),
  );
