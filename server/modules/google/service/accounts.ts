import { db } from "@server/db";
import { googleAccounts } from "@server/db/schema";
import safeEnvGet from "@server/safeEnvGet";

import { eq } from "drizzle-orm";
import { google } from "googleapis";

import {
  ALL_SCOPES,
  type GoogleScope,
  missingScopes,
  parseScopes,
  SCOPE_GROUPS,
  type ScopeGroup,
} from "./scopes";

const REDIRECT_PATHNAME = "/api/google/oauth/callback";

type AccountRow = typeof googleAccounts.$inferSelect;

export interface GoogleAccountClient {
  email: string;
  authClient: InstanceType<typeof google.auth.OAuth2>;
  /** Scopes this account actually granted, parsed from the stored column. */
  scopes: GoogleScope[];
}

/** One linked account with the scope coverage the UI needs to explain gaps. */
export interface GoogleAccountSummary {
  email: string;
  scopes: GoogleScope[];
  /** Capabilities the account is missing consent for; empty when fully granted. */
  missingGroups: ScopeGroup[];
}

function redirectUri(serverURL: string): string {
  const uri = new URL(REDIRECT_PATHNAME, serverURL);
  uri.protocol = uri.hostname === "localhost" ? "http" : "https";
  return uri.toString();
}

function oauthCredentials() {
  return {
    clientId: safeEnvGet("GCP_OAUTH_CLIENT_ID"),
    clientSecret: safeEnvGet("GCP_OAUTH_CLIENT_SECRET"),
  };
}

function clientFromRow(row: AccountRow): GoogleAccountClient {
  const authClient = new google.auth.OAuth2({ ...oauthCredentials() });
  authClient.setCredentials({
    refresh_token: row.refreshToken,
    access_token: row.accessToken,
    expiry_date: row.expiryDate ? row.expiryDate.getTime() : undefined,
    id_token: row.idToken,
    token_type: row.tokenType,
  });

  // Google rotates the access token (and sometimes the refresh token) behind the
  // scenes; persisting it here is what keeps a linked account usable after a restart.
  authClient.on("tokens", (tokens) => {
    void db
      .update(googleAccounts)
      .set({
        accessToken: tokens.access_token ?? row.accessToken,
        ...(tokens.refresh_token ? { refreshToken: tokens.refresh_token } : {}),
        expiryDate: tokens.expiry_date
          ? new Date(tokens.expiry_date)
          : row.expiryDate,
        idToken: tokens.id_token ?? row.idToken,
        tokenType: tokens.token_type ?? row.tokenType,
      })
      .where(eq(googleAccounts.email, row.email));
  });

  return { email: row.email, authClient, scopes: parseScopes(row.scopes) };
}

export abstract class GoogleAccountService {
  protected constructor() {}

  /**
   * Consent URL. With no `scopes` it asks for everything (a fresh link); with a
   * subset it asks only for those, which Google treats as incremental consent
   * and merges into the account instead of replacing the existing grants.
   */
  static getAuthUrl(serverURL: string, scopes: readonly GoogleScope[] = ALL_SCOPES): string {
    const oauth2Client = new google.auth.OAuth2({
      ...oauthCredentials(),
      redirectUri: redirectUri(serverURL),
    });
    return oauth2Client.generateAuthUrl({
      access_type: "offline",
      scope: [...scopes],
      // Incremental consent needs include_granted_scopes so Google keeps what
      // was already granted; `consent` forces the screen even when re-asking.
      include_granted_scopes: true,
      prompt: "consent",
    });
  }

  /** Consent URL asking for exactly the scopes a capability group needs. */
  static getScopeAuthUrl(serverURL: string, group: ScopeGroup): string {
    return GoogleAccountService.getAuthUrl(serverURL, SCOPE_GROUPS[group]);
  }

  /** The scopes an account is still missing for each capability group. */
  static missingGroupsFor(scopes: readonly string[]): ScopeGroup[] {
    return (Object.keys(SCOPE_GROUPS) as ScopeGroup[]).filter(
      (group) => missingScopes(scopes, SCOPE_GROUPS[group]).length > 0,
    );
  }

  /** True when the account holds every scope in `group`. */
  static async hasScopeGroup(email: string, group: ScopeGroup): Promise<boolean> {
    const [row] = await db
      .select({ scopes: googleAccounts.scopes })
      .from(googleAccounts)
      .where(eq(googleAccounts.email, email))
      .limit(1);
    if (!row) return false;
    return missingScopes(parseScopes(row.scopes), SCOPE_GROUPS[group]).length === 0;
  }

  static async processCode(code: string, serverURL: string): Promise<string> {
    const oauth2Client = new google.auth.OAuth2({
      ...oauthCredentials(),
      redirectUri: redirectUri(serverURL),
    });
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);

    const userinfo = await google
      .oauth2("v2")
      .userinfo.get({ auth: oauth2Client });
    const email = userinfo.data.email;
    if (!email) throw new Error("Email not found in Google userinfo response");

    // Google returns the full set of granted scopes in `tokens.scope` on an
    // incremental consent, but be defensive: union it with what the account
    // already held, so a partial response never silently drops a capability.
    const [existing] = await db
      .select({ scopes: googleAccounts.scopes })
      .from(googleAccounts)
      .where(eq(googleAccounts.email, email))
      .limit(1);
    const scopes = [
      ...new Set([...parseScopes(existing?.scopes), ...parseScopes(tokens.scope)]),
    ].join(" ");

    await db
      .insert(googleAccounts)
      .values({
        email,
        refreshToken: tokens.refresh_token,
        accessToken: tokens.access_token,
        expiryDate: tokens.expiry_date ? new Date(tokens.expiry_date) : null,
        idToken: tokens.id_token,
        tokenType: tokens.token_type,
        scopes,
      })
      .onConflictDoUpdate({
        target: googleAccounts.email,
        set: {
          ...(tokens.refresh_token
            ? { refreshToken: tokens.refresh_token }
            : {}),
          accessToken: tokens.access_token,
          expiryDate: tokens.expiry_date ? new Date(tokens.expiry_date) : null,
          idToken: tokens.id_token,
          tokenType: tokens.token_type,
          scopes,
        },
      });

    return email;
  }

  static async listAccounts(): Promise<string[]> {
    const rows = await db
      .select({ email: googleAccounts.email })
      .from(googleAccounts);
    return rows.map((row) => row.email);
  }

  /** Linked accounts with their granted scopes and the capabilities still missing. */
  static async listAccountsWithScopes(): Promise<GoogleAccountSummary[]> {
    const rows = await db
      .select({ email: googleAccounts.email, scopes: googleAccounts.scopes })
      .from(googleAccounts);
    return rows.map((row) => {
      const scopes = parseScopes(row.scopes);
      return {
        email: row.email,
        scopes,
        missingGroups: GoogleAccountService.missingGroupsFor(scopes),
      };
    });
  }

  static async deleteAccount(email: string): Promise<boolean> {
    const deleted = await db
      .delete(googleAccounts)
      .where(eq(googleAccounts.email, email))
      .returning();
    return deleted.length > 0;
  }

  static async getClient(email: string): Promise<GoogleAccountClient> {
    const [row] = await db
      .select()
      .from(googleAccounts)
      .where(eq(googleAccounts.email, email))
      .limit(1);
    if (!row) throw new Error(`Google account not found: ${email}`);
    return clientFromRow(row);
  }

  static async getAllClients(): Promise<GoogleAccountClient[]> {
    const rows = await db.select().from(googleAccounts);
    return rows.map(clientFromRow);
  }
}
