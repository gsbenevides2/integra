import { sessionStore, type StoredSession } from "@server/shared/sessionStore";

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

/** An in-memory stand-in for the sessions table. Rows are keyed by token hash. */
export function fakeSessions() {
  const rows = new Map<string, StoredSession>();
  const byId = (id: string) => [...rows.values()].find((row) => row.id === id);
  const spies = [
    spyOn(sessionStore, "insert").mockImplementation(async (session) => {
      rows.set(session.tokenHash, {
        id: `s${rows.size + 1}`,
        name: null,
        ip: null,
        userAgent: null,
        persistent: false,
        createdAt: new Date(),
        lastSeenAt: new Date(),
        expiresAt: null,
        endedAt: null,
        endReason: null,
        uid: "uid-1",
        username: "alice",
        ...session,
      } as StoredSession);
    }),
    spyOn(sessionStore, "find").mockImplementation(
      async (hash) => rows.get(hash) ?? null,
    ),
    spyOn(sessionStore, "touch").mockImplementation(async (id) => {
      byId(id)!.lastSeenAt = new Date();
    }),
    spyOn(sessionStore, "end").mockImplementation(
      async (id, userId, reason) => {
        const row = byId(id);
        if (!row || row.userId !== userId || row.endedAt) return false;
        Object.assign(row, { endedAt: new Date(), endReason: reason });
        return true;
      },
    ),
    spyOn(sessionStore, "list").mockImplementation(async (userId) =>
      [...rows.values()].filter((row) => row.userId === userId),
    ),
  ];
  return { rows, restore: () => spies.forEach((spy) => spy.mockRestore()) };
}
