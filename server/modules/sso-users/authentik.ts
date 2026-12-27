import safeEnvGet from "@server/safeEnvGet";

import { SpanKind, trace } from "@opentelemetry/api";

import { withSpan } from "../../instrumentation/withSpan";

const tracer = trace.getTracer("authentik-admin");
const PAGE_SIZE = 100;

export interface AuthentikUser {
  pk: number;
  uid: string;
  username: string;
  name: string;
  email: string;
  is_active: boolean;
  last_login: string | null;
  groups_obj: { name: string }[] | null;
}

export class AuthentikError extends Error {
  constructor(
    readonly status: number,
    readonly body: string,
  ) {
    super(`Authentik answered HTTP ${status}`);
  }
}

export function isAuthentikConfigured(): boolean {
  return Boolean(process.env.AUTHENTIK_URL && process.env.AUTHENTIK_API_TOKEN);
}

/**
 * These calls skip the fetch instrumentation, which would record the API token
 * and new passwords in the trace.
 */
async function api(path: string, body?: unknown): Promise<unknown> {
  const url = new URL(`/api/v3/core/${path}`, safeEnvGet("AUTHENTIK_URL"));
  const method = body === undefined ? "GET" : "POST";
  return withSpan(
    tracer,
    "authentik.api",
    {
      kind: SpanKind.CLIENT,
      attributes: { "url.full": url.href, "http.request.method": method },
    },
    async () => {
      const response = await fetch(url, {
        method,
        headers: {
          authorization: `Bearer ${safeEnvGet("AUTHENTIK_API_TOKEN")}`,
          ...(body === undefined ? {} : { "content-type": "application/json" }),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
        skipInstrumentation: true,
      } as RequestInit);
      const text = await response.text();
      if (!response.ok) throw new AuthentikError(response.status, text);
      return text ? JSON.parse(text) : null;
    },
  );
}

export const authentikAdmin = {
  async listUsers(): Promise<AuthentikUser[]> {
    const users: AuthentikUser[] = [];
    for (let page = 1; page; ) {
      const data = (await api(
        `users/?include_groups=true&type=internal&type=external&ordering=username&page_size=${PAGE_SIZE}&page=${page}`,
      )) as { results: AuthentikUser[]; pagination: { next: number } };
      users.push(...data.results);
      page = data.pagination.next;
    }
    return users;
  },

  async getUser(pk: number): Promise<AuthentikUser | null> {
    try {
      return (await api(`users/${pk}/`)) as AuthentikUser;
    } catch (error) {
      if (error instanceof AuthentikError && error.status === 404) return null;
      throw error;
    }
  },

  async createUser(input: {
    username: string;
    name: string;
    email: string;
  }): Promise<number> {
    const user = (await api("users/", {
      ...input,
      type: "internal",
      path: "users",
      is_active: true,
    })) as { pk: number };
    return user.pk;
  },

  async setPassword(pk: number, password: string): Promise<void> {
    await api(`users/${pk}/set_password/`, { password });
  },

  async setMembership(
    groupName: string,
    userPk: number,
    member: boolean,
  ): Promise<void> {
    const groups = (await api(
      `groups/?include_users=false&name=${encodeURIComponent(groupName)}`,
    )) as { results: { pk: string }[] };
    const group = groups.results[0];
    if (!group) throw new Error(`Authentik group not found: ${groupName}`);
    await api(`groups/${group.pk}/${member ? "add_user" : "remove_user"}/`, {
      pk: userPk,
    });
  },
};
