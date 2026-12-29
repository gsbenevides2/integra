import safeEnvGet from "@server/safeEnvGet";

import { getLogger, logError } from "../instrumentation/instrumentLogger";
import { notificationsSent } from "../instrumentation/metrics";

export async function sendGotifyMessage(message: string): Promise<void> {
  const url = new URL("/message", safeEnvGet("GOTIFY_URL"));
  const response = await fetch(url.toString(), {
    method: "POST",
    headers: {
      "X-Gotify-Key": safeEnvGet("GOTIFY_TOKEN"),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title: "Integra", message, priority: 5 }),
  });
  notificationsSent.add(1, { outcome: response.ok ? "success" : "error" });
  if (!response.ok) {
    throw new Error(
      `Gotify message failed: ${response.status} ${await response.text()}`,
    );
  }
}

/**
 * Sends a message and reports instead of throwing: false (logged) when Gotify
 * failed. For alert loops that must record only what was really delivered.
 */
export async function notifyGotify(message: string): Promise<boolean> {
  try {
    await sendGotifyMessage(message);
    return true;
  } catch (error) {
    logError(getLogger("gotify"), "Gotify message failed", error);
    return false;
  }
}
