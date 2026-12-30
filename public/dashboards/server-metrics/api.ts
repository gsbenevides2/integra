import { useCallback, useEffect, useRef, useState } from "react";

type Query = Record<string, string | undefined>;

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, init);
  const body = (await response.json().catch(() => null)) as { error?: string } | null;
  if (response.ok) return body as T;
  if (response.status === 403) throw new Error("Sem permissão para isso (veja Permissões)");
  throw new Error(body?.error ?? `Falha na requisição (${response.status})`);
}

export function get<T>(path: string, query: Query = {}): Promise<T> {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) if (value) params.set(key, value);
  const suffix = params.size ? `?${params}` : "";
  return request<T>(`/api/server${path}${suffix}`);
}

export function post<T>(path: string, body: unknown = {}, prefix = "/api/server"): Promise<T> {
  return request<T>(`${prefix}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

export function put<T>(path: string, body: unknown): Promise<T> {
  return request<T>(path, {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

export function list<T>(path: string): Promise<T> {
  return request<T>(path);
}

/** A host view, re-read every `intervalMs` while the tab is on screen. */
export function useHost<T>(path: string, query: Query = {}, intervalMs = 0) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [at, setAt] = useState(0);
  const key = JSON.stringify(query);
  const latest = useRef(0);

  const reload = useCallback(async () => {
    // a slow answer for old filters must not overwrite a newer one
    const turn = ++latest.current;
    try {
      const next = await get<T>(path, JSON.parse(key) as Query);
      if (turn !== latest.current) return;
      setData(next);
      setError(null);
      setAt(Date.now());
    } catch (failure) {
      if (turn === latest.current) setError((failure as Error).message);
    }
  }, [path, key]);

  useEffect(() => {
    reload();
    if (!intervalMs) return;
    const timer = setInterval(() => document.hidden || reload(), intervalMs);
    return () => clearInterval(timer);
  }, [reload, intervalMs]);

  return { data, error, at, reload };
}
