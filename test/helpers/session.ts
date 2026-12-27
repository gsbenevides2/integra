import { spyOn } from "bun:test";

/**
 * The test DOM drops `cookie` and `origin` from constructed requests, as a
 * browser would; this puts them back, as the server receives them.
 */
export function withHeaders(
  request: Request,
  extra: Record<string, string>,
): Request {
  const get = request.headers.get.bind(request.headers);
  request.headers.get = (name: string) => extra[name.toLowerCase()] ?? get(name);
  return request;
}

/** An in-memory stand-in for the Redis commands the sessions use. */
export function fakeRedis() {
  const store = new Map<string, string>();
  const spies = [
    spyOn(Bun.redis, "get").mockImplementation((async (key: string) =>
      store.get(key) ?? null) as never),
    spyOn(Bun.redis, "set").mockImplementation((async (
      key: string,
      value: string,
    ) => {
      store.set(key, value);
      return "OK";
    }) as never),
    spyOn(Bun.redis, "del").mockImplementation((async (key: string) =>
      Number(store.delete(key))) as never),
  ];
  return { store, restore: () => spies.forEach((spy) => spy.mockRestore()) };
}
