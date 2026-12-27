import { db } from "@server/db";
import { authUsers } from "@server/db/schema";
import { randomToken } from "@server/shared/session";
import { sessionStore } from "@server/shared/sessionStore";

import { eq } from "drizzle-orm";

import {
  authentikAdmin,
  AuthentikError,
  type AuthentikUser,
} from "./authentik";

/** The two groups bound to the "Integra SSO" application in Authentik. */
export const ACCESS_GROUP = "cf-integra";
export const ADMIN_GROUP = "authentik Admins";

export interface SsoUser {
  id: number;
  username: string;
  name: string;
  email: string;
  active: boolean;
  allowed: boolean;
  /** In the access group, even while the account is disabled. */
  member: boolean;
  /** Has access through the Authentik admins group, not managed here. */
  admin: boolean;
  lastLogin: string | null;
}

function toView(user: AuthentikUser): SsoUser {
  const groups = (user.groups_obj ?? []).map((group) => group.name);
  const admin = groups.includes(ADMIN_GROUP);
  const member = groups.includes(ACCESS_GROUP);
  return {
    id: user.pk,
    username: user.username,
    name: user.name,
    email: user.email,
    active: user.is_active,
    allowed: user.is_active && (admin || member),
    member,
    admin,
    lastLogin: user.last_login,
  };
}

/** Signs a user out of every session, after their access is removed. */
async function endSessions(uid: string): Promise<void> {
  const [user] = await db
    .select({ id: authUsers.id })
    .from(authUsers)
    .where(eq(authUsers.uid, uid))
    .limit(1);
  if (!user) return;
  for (const session of await sessionStore.list(user.id))
    await sessionStore.end(session.id, user.id, "revoked");
}

export type CreateResult =
  | { kind: "created"; id: number; password: string }
  | { kind: "exists" }
  /** The account exists but a later step failed. */
  | { kind: "incomplete"; id: number };

export type AccessResult = "ok" | "not_found" | "admin" | "self";

export abstract class SsoUsersService {
  static async list(): Promise<SsoUser[]> {
    return (await authentikAdmin.listUsers()).map(toView);
  }

  static async create(input: {
    username: string;
    name: string;
    email: string;
    allowed: boolean;
  }): Promise<CreateResult> {
    let id: number;
    try {
      id = await authentikAdmin.createUser({
        username: input.username,
        name: input.name,
        email: input.email,
      });
    } catch (error) {
      if (error instanceof AuthentikError && error.body.includes("username"))
        return { kind: "exists" };
      throw error;
    }
    // temporary: handed over once, changed by the person in Authentik
    const password = randomToken().slice(0, 16);
    try {
      await authentikAdmin.setPassword(id, password);
      if (input.allowed)
        await authentikAdmin.setMembership(ACCESS_GROUP, id, true);
    } catch {
      return { kind: "incomplete", id };
    }
    return { kind: "created", id, password };
  }

  static async setAccess(
    id: number,
    allowed: boolean,
    callerUid: string,
  ): Promise<AccessResult> {
    const user = await authentikAdmin.getUser(id);
    if (!user) return "not_found";
    if (toView(user).admin) return "admin";
    if (!allowed && user.uid === callerUid) return "self";
    await authentikAdmin.setMembership(ACCESS_GROUP, id, allowed);
    if (!allowed) await endSessions(user.uid);
    return "ok";
  }
}
