import { EventEmitter } from "node:events";

import { ACTIONS } from "@server/modules/server/model";

import { afterAll, beforeEach, describe, expect, mock, test } from "bun:test";

import { installTestAuthz } from "../../../helpers/auth";

const sshPath = "@server/shared/ssh";
const realSsh = { ...(await import(sshPath)) };

interface Call {
  command: string;
  options?: { stdin?: string; redact?: boolean };
}
const calls: Call[] = [];
let reply: (command: string) => string = () => "{}";

class Channel extends EventEmitter {
  written: string[] = [];
  window: number[] = [];
  ended = false;
  write(data: string) {
    this.written.push(data);
  }
  setWindow(rows: number, cols: number) {
    this.window = [rows, cols];
  }
  end() {
    this.ended = true;
  }
}
let channel = new Channel();
let disposed = 0;

mock.module(sshPath, () => ({
  ...realSsh,
  runSshCommand: async (command: string, _attributes: unknown, options?: Call["options"]) => {
    calls.push({ command, options });
    return { stdout: reply(command), stderr: "" };
  },
  openSsh: async () => ({
    requestShell: async () => (channel = new Channel()),
    dispose: () => disposed++,
  }),
}));

const restoreAuthz = installTestAuthz();
const { serverRoutes } = await import("@server/modules/server/index");
const { openTerminal, terminalOf, terminalStream } = await import("@server/modules/server/service/terminal");

afterAll(() => {
  restoreAuthz();
  mock.module(sshPath, () => realSsh);
});
beforeEach(() => {
  calls.length = 0;
  reply = () => "{}";
});

async function call(method: string, path: string, body?: unknown) {
  const response = await serverRoutes.handle(
    new Request(`http://localhost/api/server${path}`, {
      method,
      ...(body ? { headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : {}),
    }),
  );
  const text = await response.text();
  return { status: response.status, body: text.startsWith("{") || text.startsWith("[") ? JSON.parse(text) : text };
}

describe("reads", () => {
  test("every view pipes the reader script and keeps its output out of traces", async () => {
    for (const path of ["/overview", "/hardware", "/storage", "/network", "/accounts", "/updates", "/logs?priority=err", "/units?type=timer", "/unit?name=ssh.service", "/account?name=bia"])
      expect((await call("GET", path)).status).toBe(200);
    expect(calls.every((c) => c.options?.redact && c.options.stdin?.includes("VIEWS"))).toBe(true);
    const args = calls[6]!.command.split(" ").at(-1)!;
    expect(JSON.parse(Buffer.from(args, "base64").toString())).toEqual({ priority: "err" });
  });

  test("rejects names that could break out of a command", async () => {
    expect((await call("GET", "/unit?name=a;rm%20-rf.service")).status).toBe(422);
    expect((await call("GET", "/account?name=../etc")).status).toBe(422);
  });

  test("keys and failed logins come from the root helper", async () => {
    reply = () => "# note\nssh-ed25519 AAAA me@host\nssh-rsa BBBB\n";
    expect((await call("GET", "/keys?name=bia")).body).toEqual([
      { type: "ssh-ed25519", blob: "AAAA", comment: "me@host" },
      { type: "ssh-rsa", blob: "BBBB", comment: "" },
    ]);
    reply = () => "root ssh\n\nbtmp begins today\n";
    expect((await call("GET", "/failed-logins")).body).toEqual(["root ssh"]);
  });
});

describe("actions", () => {
  test("each action has its own route and sends the arguments on stdin only", async () => {
    for (const [name, action] of Object.entries(ACTIONS)) {
      const args = action.confirm ? { [action.confirm]: "alvo", password: "s3cretpass" } : { password: "s3cretpass" };
      expect((await call("POST", `/actions/${name}`, { args, confirm: "alvo" })).body).toEqual({ ok: true });
      const last = calls.at(-1)!;
      expect(last.command).toBe(`sudo -n /usr/local/sbin/integra-admin ${name}`);
      expect(JSON.parse(last.options!.stdin!)).toEqual(args);
    }
  });

  test("destructive actions need the target typed again", async () => {
    expect((await call("POST", "/actions/format", { args: { device: "/dev/sdb1" } })).status).toBe(400);
    expect((await call("POST", "/actions/format", { args: { device: "/dev/sdb1" }, confirm: "/dev/sdb2" })).status).toBe(400);
    expect(calls.length).toBe(0);
  });

  test("a missing helper and a refusal are told apart", async () => {
    reply = () => {
      throw new Error("SSH command exited with code 1: sudo: a password is required");
    };
    expect((await call("POST", "/actions/upgrade", { args: {} })).status).toBe(503);
    reply = () => {
      throw new Error("SSH command exited with code 1: dispositivo do sistema\n");
    };
    const refused = await call("POST", "/actions/upgrade", { args: {} });
    expect(refused.status).toBe(422);
    expect(JSON.stringify(refused.body)).toContain("dispositivo do sistema");
    // a package the action needs is missing: not the helper
    reply = () => {
      throw new Error("SSH command exited with code 1: [Errno 2] No such file or directory: 'mkfs.xfs'");
    };
    expect((await call("POST", "/actions/upgrade", { args: {} })).status).toBe(422);
  });

  test("user units need no root", async () => {
    expect((await call("POST", "/user-unit", { unit: "sync.service", verb: "start" })).status).toBe(200);
    expect(calls[0]!.command).toEndWith("systemctl --user start -- 'sync.service'");
    expect((await call("POST", "/user-unit", { unit: "x'.service", verb: "start" })).status).toBe(422);
  });
});

describe("terminal", () => {
  test("open, type, resize and close through the routes", async () => {
    const { body } = await call("POST", "/terminal", { cols: 80, rows: 24 });
    const id = body.id as string;
    expect((await call("POST", "/terminal/input", { id, data: "ls\n" })).status).toBe(200);
    expect((await call("POST", "/terminal/resize", { id, cols: 100, rows: 30 })).status).toBe(200);
    expect(channel.written).toEqual(["ls\n"]);
    expect(channel.window).toEqual([30, 100]);
    expect((await call("POST", `/terminal/close?id=${id}`)).status).toBe(200);
    expect(channel.ended).toBe(true);
    expect((await call("GET", `/terminal/stream?id=${id}`)).status).toBe(404);
  });

  test("output is buffered, streamed and ends when the shell closes", async () => {
    const id = await openTerminal("me", 80, 24);
    channel.emit("data", Buffer.from("hello"));
    const realInterval = globalThis.setInterval;
    let beat = () => {};
    globalThis.setInterval = ((fn: () => void) => ((beat = fn), 1)) as never;
    const response = terminalStream("me", id);
    globalThis.setInterval = realInterval;
    beat();
    channel.emit("data", Buffer.from("world"));
    channel.emit("close");
    const text = await response.text();
    expect(text).toContain(`data: ${Buffer.from("hello").toString("base64")}`);
    expect(text).toContain(`data: ${Buffer.from("world").toString("base64")}`);
    expect(text).toContain(": ping");
    expect(text).toContain("event: end");
    // closing twice is harmless
    channel.emit("close");
  });

  test("a dropped stream stops listening, and only the owner can reach a shell", async () => {
    const id = await openTerminal("me", 80, 24);
    await terminalStream("me", id).body!.cancel();
    expect(() => terminalOf("someone-else", id)).toThrow();
    terminalOf("me", id).close();
  });

  test("only watched output keeps a shell from idling out", async () => {
    const realTimeout = globalThis.setTimeout;
    let armed = 0;
    globalThis.setTimeout = (() => ++armed) as never;
    const id = await openTerminal("me", 80, 24);
    channel.emit("data", Buffer.from("nobody"));
    expect(armed).toBe(1);
    const stop = terminalOf("me", id).subscribe(() => {});
    channel.emit("data", Buffer.from("watched"));
    expect(armed).toBe(2);
    stop();
    globalThis.setTimeout = realTimeout;
    terminalOf("me", id).close();
  });

  test("caps open shells and closes idle ones", async () => {
    const realTimeout = globalThis.setTimeout;
    const idle: (() => void)[] = [];
    globalThis.setTimeout = ((fn: () => void) => (idle.push(fn), 1)) as never;
    const before = disposed;
    for (let i = 0; i < 3; i++) await openTerminal("busy", 80, 24);
    await expect(openTerminal("busy", 80, 24)).rejects.toBeDefined();
    for (const close of idle) close();
    globalThis.setTimeout = realTimeout;
    expect(disposed).toBe(before + 3);
  });
});
