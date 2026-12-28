import { authentikAdmin, AuthentikError, isAuthentikConfigured } from "@server/modules/sso-users/authentik";

import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { afterAll, beforeAll, beforeEach, expect, spyOn, test } from "bun:test";

if (GlobalRegistrator.isRegistered) await GlobalRegistrator.unregister();

const saved = { u: process.env.AUTHENTIK_URL, t: process.env.AUTHENTIK_API_TOKEN };
let fetchSpy: ReturnType<typeof spyOn>;
beforeAll(() => {
  process.env.AUTHENTIK_URL = "https://sso.example";
  process.env.AUTHENTIK_API_TOKEN = "tok";
  fetchSpy = spyOn(globalThis, "fetch");
});
beforeEach(() => fetchSpy.mockReset());
afterAll(() => {
  fetchSpy.mockRestore();
  for (const [key, value] of [["AUTHENTIK_URL", saved.u], ["AUTHENTIK_API_TOKEN", saved.t]] as const) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

const reply = (body: unknown, status = 200) =>
  fetchSpy.mockResolvedValueOnce(new Response(body === "" ? null : JSON.stringify(body), { status }) as never);
const sent = (n = 0) => {
  const [url, init] = fetchSpy.mock.calls[n] as [URL, RequestInit & { skipInstrumentation: boolean }];
  return { url: url.href, ...init };
};

test("knows whether it is configured", () => {
  expect(isAuthentikConfigured()).toBe(true);
});

test("lists every page with the token, outside the traces", async () => {
  reply({ results: [{ pk: 1 }], pagination: { next: 2 } });
  reply({ results: [{ pk: 2 }], pagination: { next: 0 } });
  expect((await authentikAdmin.listUsers()).map((u) => u.pk)).toEqual([1, 2]);
  expect(sent().url).toStartWith("https://sso.example/api/v3/core/users/?include_groups=true");
  expect(sent(1).url).toEndWith("page=2");
  expect(sent()).toMatchObject({ method: "GET", skipInstrumentation: true });
});

test("a missing user is null, other failures are thrown", async () => {
  reply({ pk: 3 });
  expect(await authentikAdmin.getUser(3)).toMatchObject({ pk: 3 });
  reply({ detail: "Not found." }, 404);
  expect(await authentikAdmin.getUser(4)).toBeNull();
  reply({}, 500);
  await expect(authentikAdmin.getUser(5)).rejects.toThrow(AuthentikError);
});

test("creates, sets the password and changes membership", async () => {
  reply({ pk: 9 });
  expect(await authentikAdmin.createUser({ username: "a", name: "A", email: "" })).toBe(9);
  expect(JSON.parse(sent().body as string)).toMatchObject({ username: "a", type: "internal" });

  reply("", 204);
  await authentikAdmin.setPassword(9, "secret");
  expect(sent(1).url).toEndWith("/users/9/set_password/");

  reply({ results: [{ pk: "g1" }] });
  reply("", 204);
  await authentikAdmin.setMembership("cf-integra", 9, true);
  expect(sent(3).url).toEndWith("/groups/g1/add_user/");
  reply({ results: [{ pk: "g1" }] });
  reply("", 204);
  await authentikAdmin.setMembership("cf-integra", 9, false);
  expect(sent(5).url).toEndWith("/groups/g1/remove_user/");

  reply({ results: [] });
  await expect(authentikAdmin.setMembership("nope", 9, true)).rejects.toThrow("group not found");
});
