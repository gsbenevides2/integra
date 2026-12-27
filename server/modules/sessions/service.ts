import { currentSession, isActive } from "@server/shared/session";
import { sessionStore } from "@server/shared/sessionStore";

import { getUser, listUsers } from "../permissions/service";

export interface SessionView {
  id: string;
  ip: string | null;
  userAgent: string | null;
  createdAt: string;
  lastSeenAt: string;
  expiresAt: string | null;
  endedAt: string | null;
  status: "active" | "expired" | "logout" | "revoked";
  persistent: boolean;
  current: boolean;
}

export abstract class SessionsService {
  static async list(userId: string, headers: Headers): Promise<SessionView[]> {
    const [rows, current] = await Promise.all([
      sessionStore.list(userId),
      currentSession(headers),
    ]);
    return rows.map((row) => ({
      id: row.id,
      ip: row.ip,
      userAgent: row.userAgent,
      createdAt: row.createdAt.toISOString(),
      lastSeenAt: row.lastSeenAt.toISOString(),
      expiresAt: row.expiresAt?.toISOString() ?? null,
      endedAt: row.endedAt?.toISOString() ?? null,
      status: isActive(row)
        ? "active"
        : ((row.endReason as "logout" | "revoked" | null) ?? "expired"),
      persistent: row.persistent,
      current: row.id === current?.id,
    }));
  }

  static revoke(sessionId: string, userId: string): Promise<boolean> {
    return sessionStore.end(sessionId, userId, "revoked");
  }

  static async users(): Promise<{ id: string; username: string }[]> {
    return (await listUsers()).map(({ id, username }) => ({ id, username }));
  }

  static async userExists(id: string): Promise<boolean> {
    return Boolean(await getUser(id));
  }
}
