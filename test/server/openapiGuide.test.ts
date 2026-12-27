import { m2mGuide } from "@server/openapiGuide";

import { expect, test } from "bun:test";

test("the guide carries the real token URL, client id and app address", () => {
  const guide = m2mGuide({
    OIDC_ISSUER: "https://sso.example/application/o/integra",
    OIDC_CLIENT_ID: "abc",
    APP_URL: "https://integra.example/",
  });
  expect(guide).toContain("https://sso.example/application/o/token/");
  expect(guide).toContain("client_id=abc");
  expect(guide).toContain("https://integra.example/api/me");
});

test("placeholders stand in for what is not configured", () => {
  expect(m2mGuide({})).toContain("<client_id>");
});
