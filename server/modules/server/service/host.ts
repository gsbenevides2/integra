import { runSshCommand } from "@server/shared/ssh";

import { status } from "elysia";

// inlined by the bundler: the server image ships no source files to read
// @ts-expect-error bun needs the attribute, which `module: ES2022` does not accept
import READ_SCRIPT from "../host/read.py" with { type: "text" };
import { ACTIONS } from "../model";

export const ADMIN_PATH = "/usr/local/sbin/integra-admin";

/** A read-only view of the host (see host/read.py). */
export async function readHost<T = Record<string, unknown>>(
  view: string,
  args: Record<string, unknown> = {},
): Promise<T> {
  // base64 keeps the arguments a single inert shell word
  const encoded = Buffer.from(JSON.stringify(args)).toString("base64");
  const { stdout } = await runSshCommand(
    `python3 - ${view} ${encoded}`,
    { "server.view": view },
    // journal lines, keys and logins are not trace material
    { stdin: READ_SCRIPT, redact: true },
  );
  return JSON.parse(stdout) as T;
}

/** Runs one `integra-admin` subcommand as root; `args` travel on stdin only. */
export async function admin(action: string, args: Record<string, unknown>) {
  try {
    const { stdout } = await runSshCommand(
      `sudo -n ${ADMIN_PATH} ${action}`,
      { "server.action": action },
      { stdin: JSON.stringify(args), redact: true },
    );
    return stdout;
  } catch (error) {
    const message = (error as Error).message.replace(/^SSH command exited with code \d+: /, "");
    // only sudo itself says the helper is missing; the helper's own errors mention other files
    if (/^sudo: (a password|a terminal|.*integra-admin)/.test(message))
      throw status(503, { error: "integra-admin não está instalado no servidor (veja docs/server.md)" });
    throw status(422, { error: message.trim() });
  }
}

export async function runAction(
  action: string,
  args: Record<string, string | boolean>,
  confirm?: string,
): Promise<{ ok: true }> {
  const target = ACTIONS[action]?.confirm;
  if (target && (!confirm || confirm !== args[target]))
    throw status(400, { error: "Confirmação não confere" });
  await admin(action, args);
  return { ok: true };
}

const SYSTEMCTL_USER = 'XDG_RUNTIME_DIR="/run/user/$(id -u)" systemctl --user';

/** User units belong to the SSH account: no root involved. */
export async function userUnit(unit: string, verb: string): Promise<{ ok: true }> {
  // both are constrained by userUnitBody to shell-inert characters
  await runSshCommand(`${SYSTEMCTL_USER} ${verb} -- '${unit}'`);
  return { ok: true };
}

export async function authorizedKeys(username: string) {
  const out = await admin("list-keys", { username });
  return out.split("\n").filter((line) => line && !line.startsWith("#")).map((line) => {
    const [type = "", blob = "", ...comment] = line.trim().split(/\s+/);
    return { type, blob, comment: comment.join(" ") };
  });
}

export async function failedLogins() {
  const out = await admin("failed-logins", {});
  return out.split("\n").filter((line) => line && !line.startsWith("btmp"));
}
