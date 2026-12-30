import { z } from "zod";

/**
 * Every write the dashboard can ask for. Each one is its own route (so it is
 * granted on its own) and maps to one `integra-admin` subcommand, which is where
 * the arguments are validated. `confirm` names the argument the person has to
 * type again before a destructive action.
 */
export const ACTIONS: Record<string, { summary: string; confirm?: string }> = {
  power: { summary: "Reboot or power off the server", confirm: "mode" },
  "set-hostname": { summary: "Set hostname" },
  "set-time": { summary: "Set time, timezone and NTP" },
  unit: { summary: "Control a systemd unit" },
  "create-timer": { summary: "Create a systemd timer" },
  upgrade: { summary: "Apply software updates" },
  "create-group": { summary: "Create a Linux group" },
  "create-user": { summary: "Create a Linux account" },
  "edit-user": { summary: "Edit a Linux account" },
  "set-password": { summary: "Set a Linux account password" },
  expiry: { summary: "Set account and password expiry" },
  "add-key": { summary: "Authorize an SSH key" },
  "remove-key": { summary: "Remove an SSH key" },
  "terminate-user": { summary: "End a user's sessions", confirm: "username" },
  "delete-user": { summary: "Delete a Linux account", confirm: "username" },
  mount: { summary: "Mount a filesystem" },
  unmount: { summary: "Unmount a filesystem" },
  "mount-nfs": { summary: "Mount an NFS volume" },
  format: { summary: "Format a device", confirm: "device" },
  "delete-partition": { summary: "Delete a partition", confirm: "device" },
  "resize-partition": { summary: "Resize a partition", confirm: "device" },
  "create-raid": { summary: "Create an MD RAID", confirm: "name" },
  "net-toggle": { summary: "Bring an interface up or down" },
  "net-configure": { summary: "Configure an interface" },
  "net-add": { summary: "Add VPN, bond, team, bridge or VLAN" },
  "net-member": { summary: "Add an interface to a bridge or bond" },
  "net-delete": { summary: "Delete a network connection", confirm: "connection" },
  "net-confirm": { summary: "Keep a network change" },
};

const argument = z.union([z.string().max(2000), z.boolean()]);

export const actionBody = z.object({
  args: z.record(z.string(), argument),
  confirm: z.string().optional(),
});

/** Anything handed to `journalctl` or `systemctl`; they never reach a shell. */
const word = z.string().max(200).regex(/^[^\n\r]*$/);
export const unitName = z.string().regex(/^[A-Za-z0-9:_.@\\-]{1,200}\.(service|socket|timer|target|path)$/);
export const userName = z.string().regex(/^[a-z_][a-z0-9_-]{0,31}$/);
const scope = z.enum(["system", "user"]).optional();

export const logsQuery = z.object({
  since: word.optional(),
  priority: z.enum(["emerg", "alert", "crit", "err", "warning", "notice", "info", "debug"]).optional(),
  identifier: word.optional(),
  unit: word.optional(),
  search: word.optional(),
  cursor: word.optional(),
});

export const unitsQuery = z.object({
  type: z.enum(["service", "target", "socket", "timer", "path"]).optional(),
  scope,
});

export const unitQuery = z.object({ name: unitName, scope });
export const accountQuery = z.object({ name: userName });

export const userUnitBody = z.object({
  unit: unitName,
  verb: z.enum(["start", "stop", "restart", "enable", "disable", "mask", "unmask", "reset-failed"]),
});

export const terminalOpenBody = z.object({
  cols: z.number().int().min(20).max(400),
  rows: z.number().int().min(5).max(200),
});
export const terminalInputBody = z.object({ id: z.uuid(), data: z.string().max(10000) });
export const terminalResizeBody = terminalOpenBody.extend({ id: z.uuid() });
export const terminalQuery = z.object({ id: z.uuid() });
