import { openSsh } from "@server/shared/ssh";

import { status } from "elysia";

/** A shell kept open between requests; output goes out as Server-Sent Events. */
interface Terminal {
  userId: string;
  write: (data: string) => void;
  resize: (cols: number, rows: number) => void;
  close: () => void;
  subscribe: (listener: (chunk: string | null) => void) => () => void;
}

const IDLE_MS = 15 * 60 * 1000;
const MAX_PER_USER = 3;
/** Output kept for a stream that connects late or reconnects. */
const BACKLOG_LIMIT = 100_000;

const terminals = new Map<string, Terminal>();

export async function openTerminal(userId: string, cols: number, rows: number): Promise<string> {
  if ([...terminals.values()].filter((t) => t.userId === userId).length >= MAX_PER_USER)
    throw status(429, { error: "Muitos terminais abertos" });
  const ssh = await openSsh();
  const channel = await ssh.requestShell({ term: "xterm-256color", cols, rows });
  const id = crypto.randomUUID();
  const listeners = new Set<(chunk: string | null) => void>();
  let backlog = "";
  let idle: ReturnType<typeof setTimeout>;

  const close = () => {
    if (!terminals.delete(id)) return;
    clearTimeout(idle);
    for (const listener of listeners) listener(null);
    listeners.clear();
    channel.end();
    ssh.dispose();
  };
  const touch = () => {
    clearTimeout(idle);
    idle = setTimeout(close, IDLE_MS);
  };
  const push = (data: Buffer) => {
    const chunk = data.toString("base64");
    if (listeners.size === 0 && backlog.length < BACKLOG_LIMIT) backlog += `${chunk}\n`;
    // output someone is watching (tail -f, top) is use; a closed tab still times out
    if (listeners.size > 0) touch();
    for (const listener of listeners) listener(chunk);
  };

  channel.on("data", push);
  channel.on("close", close);
  touch();
  terminals.set(id, {
    userId,
    close,
    write: (data) => {
      touch();
      channel.write(data);
    },
    resize: (c, r) => channel.setWindow(r, c, 0, 0),
    subscribe: (listener) => {
      listeners.add(listener);
      for (const chunk of backlog.split("\n").filter(Boolean)) listener(chunk);
      backlog = "";
      return () => listeners.delete(listener);
    },
  });
  return id;
}

/** Only the account that opened a shell can see or drive it. */
export function terminalOf(userId: string, id: string): Terminal {
  const terminal = terminals.get(id);
  if (!terminal || terminal.userId !== userId) throw status(404, { error: "Terminal encerrado" });
  return terminal;
}

export function terminalStream(userId: string, id: string): Response {
  const terminal = terminalOf(userId, id);
  let unsubscribe = () => {};
  let heartbeat: ReturnType<typeof setInterval>;
  const stop = () => {
    clearInterval(heartbeat);
    unsubscribe();
  };
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      const send = (text: string) => controller.enqueue(encoder.encode(text));
      // proxies drop a silent response
      heartbeat = setInterval(() => send(": ping\n\n"), 20_000);
      unsubscribe = terminal.subscribe((chunk) => {
        if (chunk !== null) return send(`data: ${chunk}\n\n`);
        send("event: end\ndata: \n\n");
        stop();
        controller.close();
      });
    },
    cancel: stop,
  });
  return new Response(body, {
    headers: { "content-type": "text/event-stream", "cache-control": "no-cache", "x-accel-buffering": "no" },
  });
}
