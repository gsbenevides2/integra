import { db } from "@server/db";
import { authSessions, authUsers } from "@server/db/schema";

import { and, desc, eq, gt, isNull, or } from "drizzle-orm";

export type SessionEndReason = "logout" | "revoked";

export type NewSession = typeof authSessions.$inferInsert;

/** A session row with the user it belongs to. */
export type StoredSession = typeof authSessions.$inferSelect & {
  uid: string;
  username: string;
};

/** How much history the sessions page shows per user. */
const HISTORY_LIMIT = 100;

/** The database side of the sessions, kept apart so the rules stay testable. */
export const sessionStore = {
  async insert(session: NewSession): Promise<void> {
    await db.insert(authSessions).values(session);
  },

  async find(tokenHash: string): Promise<StoredSession | null> {
    const [row] = await db
      .select({
        session: authSessions,
        uid: authUsers.uid,
        username: authUsers.username,
      })
      .from(authSessions)
      .innerJoin(authUsers, eq(authUsers.id, authSessions.userId))
      .where(eq(authSessions.tokenHash, tokenHash))
      .limit(1);
    return row
      ? { ...row.session, uid: row.uid, username: row.username }
      : null;
  },

  async touch(id: string): Promise<void> {
    await db
      .update(authSessions)
      .set({ lastSeenAt: new Date() })
      .where(eq(authSessions.id, id));
  },

  /** Ends a live session of that user; false when there is none to end. */
  async end(
    id: string,
    userId: string,
    reason: SessionEndReason,
  ): Promise<boolean> {
    const ended = await db
      .update(authSessions)
      .set({ endedAt: new Date(), endReason: reason })
      .where(
        and(
          eq(authSessions.id, id),
          eq(authSessions.userId, userId),
          isNull(authSessions.endedAt),
          or(
            isNull(authSessions.expiresAt),
            gt(authSessions.expiresAt, new Date()),
          ),
        ),
      )
      .returning({ id: authSessions.id });
    return ended.length > 0;
  },

  async list(userId: string): Promise<(typeof authSessions.$inferSelect)[]> {
    return db
      .select()
      .from(authSessions)
      .where(eq(authSessions.userId, userId))
      .orderBy(desc(authSessions.createdAt))
      .limit(HISTORY_LIMIT);
  },
};
