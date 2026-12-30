import "@xterm/xterm/css/xterm.css";

import React, { useEffect, useRef, useState } from "react";

import { Button } from "@public/components/Button";
import { Select } from "@public/components/Select";

import { FitAddon } from "@xterm/addon-fit";
import { Terminal } from "@xterm/xterm";

import { post } from "../api";
import { Card } from "../component/ui";

const THEMES = {
  black: { background: "#000000", foreground: "#d1d5db" },
  slate: { background: "#1f2937", foreground: "#f3f4f6" },
  white: { background: "#ffffff", foreground: "#111827", cursor: "#111827" },
};

type Theme = keyof typeof THEMES;

const decode = (chunk: string) => Uint8Array.from(atob(chunk), (c) => c.charCodeAt(0));

export function TerminalTab() {
  const host = useRef<HTMLDivElement>(null);
  const terminal = useRef<Terminal | null>(null);
  const fit = useRef<FitAddon | null>(null);
  const [fontSize, setFontSize] = useState(14);
  const [theme, setTheme] = useState<Theme>("black");
  const [session, setSession] = useState(0);
  const [status, setStatus] = useState("Conectando...");

  useEffect(() => {
    const term = new Terminal({ fontSize, theme: THEMES[theme], cursorBlink: true });
    const addon = new FitAddon();
    term.loadAddon(addon);
    term.open(host.current!);
    addon.fit();
    terminal.current = term;
    fit.current = addon;
    setStatus("Conectando...");

    let id: string | null = null;
    let source: EventSource | null = null;
    let closed = false;
    let queue = Promise.resolve();
    const close = (which: string) => post(`/terminal/close?id=${which}`).catch(() => {});
    // one request at a time, or keystrokes could arrive out of order
    const send = (path: string, body: object) => {
      queue = queue.then(() => post(path, { id, ...body })).then(() => {}, (failure: Error) => setStatus(failure.message));
    };

    post<{ id: string }>("/terminal", { cols: term.cols, rows: term.rows }).then(
      (opened) => {
        if (closed) return void close(opened.id);
        id = opened.id;
        source = new EventSource(`/api/server/terminal/stream?id=${id}`);
        source.onmessage = (event) => term.write(decode(event.data));
        source.addEventListener("end", () => {
          setStatus("Sessão encerrada");
          source!.close();
        });
        setStatus("Conectado");
      },
      (failure: Error) => setStatus(failure.message),
    );

    term.onData((data) => id && send("/terminal/input", { data }));
    term.onResize(({ cols, rows }) => id && send("/terminal/resize", { cols, rows }));
    const resize = () => addon.fit();
    window.addEventListener("resize", resize);

    return () => {
      closed = true;
      window.removeEventListener("resize", resize);
      source?.close();
      if (id) close(id);
      term.dispose();
    };
  }, [session]);

  useEffect(() => {
    terminal.current!.options.fontSize = fontSize;
    terminal.current!.options.theme = THEMES[theme];
    fit.current!.fit();
  }, [fontSize, theme]);

  return (
    <Card
      title="Terminal"
      actions={<>
        <Button type="button" variant="secondary" aria-label="Diminuir fonte" onClick={() => setFontSize((s) => Math.max(8, s - 1))}>−</Button>
        <span className="self-center text-sm">{fontSize}</span>
        <Button type="button" variant="secondary" aria-label="Aumentar fonte" onClick={() => setFontSize((s) => Math.min(28, s + 1))}>+</Button>
        <Select
          aria-label="Aparência"
          value={theme}
          onChange={(value) => setTheme(value as Theme)}
          options={[{ value: "black", label: "Preto" }, { value: "slate", label: "Escuro" }, { value: "white", label: "Claro" }]}
        />
        <Button type="button" variant="secondary" onClick={() => setSession((n) => n + 1)}>Redefinir</Button>
      </>}
    >
      <p className="text-xs text-mist-400">{status}</p>
      {/* nothing typed or printed here may reach the session replay */}
      <div ref={host} data-o2-privacy="hidden" className="
        h-[60dvh] overflow-hidden
      " />
    </Card>
  );
}
