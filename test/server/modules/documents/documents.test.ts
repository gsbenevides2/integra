import { afterAll, beforeEach, describe, expect, mock, test } from "bun:test";

import { installTestAuthz } from "../../../helpers/auth";
import { fakeRemote, sampleTree } from "../../../helpers/documents-sftp";
import { makeFakeDb } from "../../../helpers/modules-db";

let remote = fakeRemote(sampleTree());
mock.module("@server/shared/ssh", () => ({ openSsh: async () => remote.ssh }));
let fake = makeFakeDb();
mock.module("@server/db", () => ({ db: new Proxy({}, { get: (_t, p) => (fake.db as never)[p] }) }));

const restoreAuthz = installTestAuthz();
const { documentsRoutes } = await import("@server/modules/documents/index");
const { findCommand, matchesEntry } = await import("@server/modules/documents/service/search");

const savedRoots = process.env.DOCUMENTS_ROOTS;
beforeEach(() => {
  remote = fakeRemote(sampleTree());
  fake = makeFakeDb();
  process.env.DOCUMENTS_ROOTS = "/srv";
});
afterAll(() => {
  restoreAuthz();
  if (savedRoots === undefined) delete process.env.DOCUMENTS_ROOTS;
  else process.env.DOCUMENTS_ROOTS = savedRoots;
});

async function call(method: string, path: string, body?: unknown, headers: Record<string, string> = {}) {
  const raw = typeof body === "string";
  const response = await documentsRoutes.handle(
    new Request(`http://localhost/api/documents${path}`, {
      method,
      headers: { ...(body === undefined || raw ? {} : { "content-type": "application/json" }), ...headers },
      body: body === undefined ? undefined : raw ? body : JSON.stringify(body),
    }),
  );
  const text = await response.text();
  let json: any = text;
  try {
    json = JSON.parse(text);
  } catch {
    // not JSON: a file
  }
  return { status: response.status, body: json };
}

const row = (over: Record<string, unknown> = {}) => ({
  id: "e1",
  collectionId: null,
  kind: "folder",
  path: "/srv/docs",
  name: "Impostos",
  description: "Declaração",
  tags: ["fiscal"],
  metadata: { titular: "Ana" },
  ...over,
});
const body = {
  path: "/srv/docs",
  name: "Docs",
  description: "",
  collectionId: null,
  tags: [],
  metadata: {},
};

describe("collections", () => {
  test("list, create, update and delete", async () => {
    fake.push([{ id: "a" }], [{ id: "b" }], [{ id: "a", parentId: null }], [{ id: "a" }], [{ id: "a" }]);
    expect((await call("GET", "/collections")).body).toEqual([{ id: "a" }]);
    expect((await call("POST", "/collections", { name: "X", parentId: null })).body).toEqual({ id: "b" });
    expect((await call("PUT", "/collections/a", { name: "Y", parentId: null })).body).toEqual({ id: "a" });
    expect((await call("DELETE", "/collections/a")).body).toEqual({ id: "a" });
  });

  test("rejects a cycle and unknown ids", async () => {
    fake.push([
      { id: "a", parentId: null },
      { id: "b", parentId: "a" },
    ]);
    expect((await call("PUT", "/collections/a", { name: "A", parentId: "b" })).status).toBe(400);
    fake.push([], [], []);
    expect((await call("PUT", "/collections/z", { name: "A", parentId: null })).status).toBe(404);
    expect((await call("DELETE", "/collections/z")).status).toBe(404);
  });

  test("an unknown parent or collection is a 404, not a database error", async () => {
    fake.push([]);
    expect((await call("PUT", "/collections/a", { name: "A", parentId: "gone" })).status).toBe(404);
    fake.push([]);
    expect((await call("POST", "/collections", { name: "A", parentId: "gone" })).status).toBe(404);
    fake.push([{ id: "p" }], [row()]);
    expect((await call("POST", "/collections", { name: "A", parentId: "p" })).status).toBe(200);
    fake.push([], []);
    expect((await call("POST", "/entries", { ...body, collectionId: "gone" })).status).toBe(404);
  });
});

describe("references", () => {
  test("list and create with the real path and kind", async () => {
    fake.push([row()], [], [row()]);
    expect((await call("GET", "/entries")).body).toHaveLength(1);
    expect((await call("POST", "/entries", body)).status).toBe(200);
  });

  test("create refuses duplicates and paths outside the roots", async () => {
    fake.push([{ id: "other" }]);
    expect((await call("POST", "/entries", body)).status).toBe(409);
    expect((await call("POST", "/entries", { ...body, path: "/etc" })).status).toBe(403);
  });

  test("update keeps an unchanged path unchecked, resolves a new one", async () => {
    fake.push([row({ path: "/srv/gone" })], [row()]);
    expect((await call("PUT", "/entries/e1", { ...body, path: "/srv/gone" })).status).toBe(200);
    fake.push([row()], [{ id: "e1" }], [row()]);
    expect((await call("PUT", "/entries/e1", { ...body, path: "/srv/docs/a.txt" })).status).toBe(200);
    fake.push([]);
    expect((await call("PUT", "/entries/none", body)).status).toBe(404);
  });

  test("delete", async () => {
    fake.push([row()], []);
    expect((await call("DELETE", "/entries/e1")).status).toBe(200);
    expect((await call("DELETE", "/entries/e1")).status).toBe(404);
    expect(remote.state.disposed).toBe(0);
  });
});

describe("files", () => {
  test("browse, list, read and upload", async () => {
    expect((await call("GET", "/browse")).body).toEqual([{ name: "/srv", path: "/srv", kind: "folder" }]);
    fake.push([row()]);
    expect((await call("GET", "/entries/e1/files")).body).toHaveLength(4);
    fake.push([row()]);
    expect((await call("GET", "/entries/e1/content?path=a.txt", undefined, { range: "bytes=0-4" })).body).toBe("hello");
    fake.push([row()]);
    expect((await call("PUT", "/entries/e1/content?name=up.txt", "abc")).body).toEqual({ name: "up.txt", size: 3 });
    fake.push([row()]);
    expect((await call("PUT", "/entries/e1/content?name=up.txt&overwrite=true", "xyz")).status).toBe(200);
    expect(remote.fs.get("/srv/docs/up.txt")!.data!.toString()).toBe("xyz");
  });

  test("oversized uploads are refused before reading; SSH failures are 503", async () => {
    // `new Request` drops content-length, so it is set on the built request
    const request = new Request("http://localhost/api/documents/entries/e1/content", { method: "PUT", body: "a" });
    request.headers.set("content-length", String(60 * 1024 * 1024));
    expect((await documentsRoutes.handle(request)).status).toBe(413);
    remote.state.fail.add("sftp");
    const down = await call("GET", "/browse?path=/srv");
    expect(down.status).toBe(503);
    expect(down.body).toEqual({ error: "Falha ao acessar os documentos" });
  });
});

describe("search", () => {
  const filter = (q?: string, tag?: string, meta?: string) => matchesEntry(row() as never, { q, tag, meta });

  test("matches text without accents, tags and metadata", () => {
    expect(filter("declaracao")).toBe(true);
    expect(filter("titular:ana")).toBe(true);
    expect(filter("nada")).toBe(false);
    expect(filter(undefined, "fiscal", "titular:Ana")).toBe(true);
    expect(filter(undefined, "outra")).toBe(false);
    expect(filter(undefined, undefined, "titular:Bia")).toBe(false);
  });

  test("findCommand quotes folders and escapes the pattern", () => {
    const command = findCommand(["/srv/it's"], "a*'; rm");
    expect(command).toContain(`'/srv/it'\\''s'`);
    expect(command).toContain(`-iname '*a\\*'\\''; rm*'`);
  });

  test("returns references and the files inside the deepest folder", async () => {
    remote.state.stdout = "/srv/docs/sub/deep.pdf\n/srv/docs/a.txt\n/elsewhere/x\n";
    fake.push([
      row(),
      row({ id: "e2", name: "Sub", path: "/srv/docs/sub" }),
      row({ id: "e3", kind: "file", path: "/srv/docs/a.txt" }),
      row({ id: "e4", path: "/etc" }),
    ]);
    const result = await call("GET", "/search?q=deep");
    expect(result.body.files).toEqual([
      { entryId: "e2", entryName: "Sub", name: "deep.pdf", path: "deep.pdf" },
      { entryId: "e1", entryName: "Impostos", name: "a.txt", path: "a.txt" },
    ]);
    expect(remote.state.commands[0]).not.toContain("'/etc'");
  });

  test("filters without text, no folders, and an unreachable server", async () => {
    fake.push([row()]);
    expect((await call("GET", "/search?tag=fiscal")).body).toMatchObject({ files: [], filesError: null });
    fake.push([row({ kind: "file" })]);
    expect((await call("GET", "/search?q=impostos")).body.entries).toHaveLength(1);
    expect(remote.state.commands).toEqual([]);
    remote.state.fail.add("exec");
    fake.push([row()]);
    expect((await call("GET", "/search?q=impostos")).body).toMatchObject({ filesError: "exec failed" });
  });
});
