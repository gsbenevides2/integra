// The root helper is the security boundary of the server dashboard: every case
// runs it in dry-run mode, where it prints the commands instead of running them.
import { userInfo } from "node:os";

import { describe, expect, test } from "bun:test";

const SCRIPT = `${import.meta.dir}/../../scripts/server/integra-admin`;

function admin(action: string, args: unknown = {}, caller = "integra-caller") {
  const run = Bun.spawnSync(["python3", SCRIPT, action], {
    stdin: Buffer.from(JSON.stringify(args)),
    env: { PATH: process.env.PATH, INTEGRA_ADMIN_DRY_RUN: "1", INTEGRA_ADMIN_CALLER: caller },
  });
  const commands = run.stdout.toString().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
  return { ok: run.exitCode === 0, commands, error: run.stderr.toString().trim() };
}

const allowed: [string, Record<string, unknown>, string][] = [
  ["power", { mode: "reboot" }, "systemctl reboot"],
  ["set-hostname", { hostname: "casa" }, "hostnamectl set-hostname casa"],
  ["set-time", { timezone: "America/Sao_Paulo" }, "timedatectl set-timezone America/Sao_Paulo"],
  ["unit", { unit: "nginx.service", verb: "stop" }, "systemctl stop -- nginx.service"],
  ["upgrade", {}, "systemd-run"],
  ["failed-logins", {}, "lastb"],
  ["create-group", { group: "midia" }, "groupadd -- midia"],
  ["create-user", { username: "bia", password: "s3nhasegura", shell: "/bin/sh" }, "useradd"],
  ["mount", { mountpoint: "/mnt/disco1" }, "mount -- /mnt/disco1"],
  ["mount-nfs", { server: "nas", export: "/dados", mountpoint: "/mnt/nas" }, "mkdir"],
  ["format", { device: "/dev/sdz1", fstype: "ext4" }, "mkfs.ext4 -F /dev/sdz1"],
  ["delete-partition", { device: "/dev/sdz2" }, "sfdisk --delete /dev/sdz 2"],
  ["resize-partition", { device: "/dev/sdz2" }, "growpart /dev/sdz 2"],
  ["create-raid", { name: "md0", level: "1", devices: "/dev/sdy,/dev/sdz" }, "mdadm"],
  ["net-add", { type: "vlan", name: "casa10", parent: "eth9", vlanId: "10" }, "write"],
  ["net-confirm", {}, "systemctl stop integra-net-revert.timer"],
];

const refused: [string, Record<string, unknown>][] = [
  ["nope", {}],
  ["unit", { unit: "rescue.target", verb: "start" }],
  ["net-configure", { interface: "eth9", connection: "outra", mtu: "1500" }],
  ["net-delete", { interface: "eth9", connection: "outra" }],
  ["power", { mode: "halt; rm -rf /" }],
  ["set-hostname", { hostname: "a b" }],
  ["unit", { unit: "ssh.service", verb: "stop" }],
  ["unit", { unit: "docker.service", verb: "mask" }],
  ["unit", { unit: "--now.service", verb: "bogus" }],
  ["mount", { mountpoint: "/etc" }],
  ["mount", { mountpoint: "/mnt/../etc" }],
  ["create-user", { username: "bia", password: "curta", shell: "/bin/sh" }],
  ["create-user", { username: "bia", password: "s3nhasegura\nroot:x", shell: "/bin/sh" }],
  ["create-user", { username: "bia", password: "s3nhasegura", shell: "/bin/sh", groups: "sudo" }],
  ["create-user", { username: "bia", password: "s3nhasegura", shell: "/bin/sh", uid: "999" }],
  ["set-password", { username: "root", password: "s3nhasegura" }],
  ["delete-user", { username: "daemon" }],
  ["add-key", { username: "root", key: "ssh-ed25519 AAAA" }],
  ["format", { device: "/dev/sdz1; reboot", fstype: "ext4" }],
  ["format", { device: "/dev/sdz1", fstype: "ntfs" }],
  ["delete-partition", { device: "/dev/sdz" }],
  ["resize-partition", { device: "/dev/sdz1", sizeGb: "10", fstype: "xfs" }],
  ["create-raid", { name: "md0", level: "1", devices: "/dev/sdz" }],
  ["net-add", { type: "bridge", name: "docker0" }],
  ["net-toggle", { interface: "br-8d9de0f72d3d", state: "down" }],
];

describe("integra-admin", () => {
  test.each(allowed)("%s runs the expected command", (action, args, expected) => {
    const result = admin(action, args);
    expect(result.error).toBe("");
    expect(result.commands[0]!.join(" ")).toStartWith(expected);
  });

  test.each(refused)("refuses %s %o", (action, args) => {
    const result = admin(action, args);
    expect(result.ok).toBe(false);
    expect(result.commands).toEqual([]);
  });

  test("never touches the account the Integra logs in with", () => {
    const me = userInfo().username;
    expect(admin("delete-user", { username: me }, me).ok).toBe(false);
    expect(admin("set-password", { username: me, password: "s3nhasegura" }, me).ok).toBe(false);
  });

  test("passwords reach chpasswd on stdin, never on a command line", () => {
    const { commands } = admin("create-user", { username: "bia", password: "s3nhasegura", shell: "/bin/sh" });
    expect(JSON.stringify(commands)).not.toContain("s3nhasegura");
  });

  test("a new timer runs as the caller, with systemd expansion escaped", () => {
    const { commands } = admin("create-timer", { name: "bkp", command: 'echo "$HOME" %h', trigger: "calendar", calendar: "daily" });
    const service = commands[0]![2]!;
    expect(service).toContain("User=integra-caller");
    expect(service).toContain('ExecStart=/bin/sh -c "echo \\"$$HOME\\" %%h"');
    expect(admin("create-timer", { name: "bkp", command: "x", trigger: "boot", delay: "1min" }, "root").ok).toBe(false);
  });

  test("an ext filesystem is checked and grown with its partition", () => {
    const { commands } = admin("resize-partition", { device: "/dev/sdz2", fstype: "ext4" });
    expect(commands.map((c) => c[0])).toEqual(["growpart", "e2fsck", "resize2fs"]);
    // nothing is touched when the filesystem cannot follow
    expect(admin("resize-partition", { device: "/dev/sdz2", fstype: "xfs" })).toMatchObject({ ok: false, commands: [] });
  });

  test("a failed schedule leaves no pending change behind", () => {
    const code = `
import importlib.machinery, os, sys, tempfile
admin = importlib.machinery.SourceFileLoader("admin", sys.argv[1]).load_module()
admin.STATE_DIR = tempfile.mkdtemp()
admin.REVERT_FILE = admin.STATE_DIR + "/revert.json"
def fail(argv, stdin=None):
    admin.refuse("systemd-run falhou")
admin.run = fail
try:
    admin.guarded([["true"]], [["true"]])
except admin.Refused:
    print(os.path.exists(admin.REVERT_FILE))
os.rmdir(admin.STATE_DIR)
`;
    const run = Bun.spawnSync(["python3", "-B", "-c", code, SCRIPT], { env: { PATH: process.env.PATH } });
    expect(run.stdout.toString().trim()).toBe("False");
  });

  test("a network change schedules its own undo before applying", () => {
    const { commands } = admin("net-toggle", { interface: "eth9", state: "down" });
    expect(commands.map((c) => c[0])).toEqual(["write", "systemd-run", "nmcli"]);
    expect(JSON.parse(commands[0]![2]!)).toEqual([["nmcli", "device", "connect", "eth9"]]);
  });
});
