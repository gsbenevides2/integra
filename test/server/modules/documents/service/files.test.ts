import { MAX_DOCUMENT_BYTES } from "@server/modules/documents/model";

import { afterAll, beforeEach, describe, expect, mock, test } from "bun:test";

import { fakeRemote, sampleTree } from "../../../../helpers/documents-sftp";

let remote = fakeRemote(sampleTree());
mock.module("@server/shared/ssh", () => ({ openSsh: async () => remote.ssh }));

const { browse, describePath, listEntry, serveDocument, writeDocument } = await import(
  "@server/modules/documents/service/files"
);

const folder = { path: "/srv/docs", kind: "folder" as const };
const file = { path: "/srv/docs/a.txt", kind: "file" as const };
const savedRoots = process.env.DOCUMENTS_ROOTS;
beforeEach(() => {
  remote = fakeRemote(sampleTree());
  process.env.DOCUMENTS_ROOTS = "/missing:/srv";
});
afterAll(() => {
  if (savedRoots === undefined) delete process.env.DOCUMENTS_ROOTS;
  else process.env.DOCUMENTS_ROOTS = savedRoots;
});

const text = (path: string) => remote.fs.get(path)?.data?.toString();
const temporaries = () => [...remote.fs.keys()].filter((k) => k.includes(".integra-upload-"));

describe("paths", () => {
  test("describePath resolves kind and refuses anything outside the roots", async () => {
    expect(await describePath("/srv/docs")).toEqual(folder);
    expect(await describePath("/srv/docs/alias")).toEqual(file);
    await expect(describePath("/etc/passwd")).rejects.toMatchObject({ status: 403 });
    await expect(describePath("/srv/docs/../../etc/passwd")).rejects.toMatchObject({ status: 403 });
    await expect(describePath("/srv/docs/escape")).rejects.toMatchObject({ status: 403 });
    await expect(describePath("/srv/nope")).rejects.toMatchObject({ status: 404 });
  });

  test("not configured fails before connecting; a failed sftp disposes", async () => {
    delete process.env.DOCUMENTS_ROOTS;
    await expect(describePath("/srv")).rejects.toMatchObject({ status: 503 });
    expect(remote.state.disposed).toBe(0);
    process.env.DOCUMENTS_ROOTS = "/srv";
    remote.state.fail.add("sftp");
    await expect(describePath("/srv")).rejects.toThrow("sftp failed");
    expect(remote.state.disposed).toBe(1);
  });

  test("listEntry and browse hide symlinks and temporaries, folders first", async () => {
    const items = await listEntry(folder);
    expect(items.map((i) => i.name)).toEqual(["sub", "a.txt", "empty.txt", "page.html"]);
    expect((await browse()).map((i) => i.path)).toEqual(["/missing", "/srv"]);
    expect((await browse("/srv")).map((i) => i.name)).toEqual(["docs"]);
    await expect(browse("/etc")).rejects.toMatchObject({ status: 403 });
  });
});

describe("serveDocument", () => {
  test("inline text, ranges and release of the session", async () => {
    const whole = await serveDocument(file, { range: null });
    expect(whole.status).toBe(200);
    expect(whole.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    expect(whole.headers.get("content-disposition")).toStartWith("inline");
    expect(whole.headers.get("x-content-type-options")).toBe("nosniff");
    expect(await whole.text()).toBe("hello world");

    const part = await serveDocument(folder, { relative: "a.txt", range: "bytes=6-" });
    expect(part.status).toBe(206);
    expect(part.headers.get("content-range")).toBe("bytes 6-10/11");
    expect(await part.text()).toBe("world");

    const empty = await serveDocument(folder, { relative: "empty.txt", range: null });
    expect(await empty.text()).toBe("");
    expect((await serveDocument(folder, { relative: "empty.txt", range: "bytes=0-" })).status).toBe(416);
    expect(remote.state.disposed).toBe(4);
  });

  test("HTML and explicit downloads are attachments", async () => {
    const html = await serveDocument(folder, { relative: "page.html", range: null });
    expect(html.headers.get("content-disposition")).toStartWith("attachment");
    expect(html.headers.get("content-type")).toBe("application/octet-stream");
    const download = await serveDocument(file, { download: true, range: null });
    expect(download.headers.get("content-disposition")).toStartWith("attachment");
    await html.body!.cancel();
    expect(remote.state.disposed).toBe(1);
  });

  test("never leaves the reference; errors dispose", async () => {
    const sub = { path: "/srv/docs/sub", kind: "folder" as const };
    await expect(serveDocument(sub, { relative: "../a.txt", range: null })).rejects.toMatchObject({ status: 403 });
    await expect(serveDocument(file, { relative: "../page.html", range: null })).rejects.toMatchObject({ status: 403 });
    await expect(serveDocument(folder, { range: null })).rejects.toMatchObject({ status: 400 });
    expect(remote.state.disposed).toBe(3);
    remote.state.fail.add("read");
    const broken = await serveDocument(file, { range: null });
    await expect(broken.text()).rejects.toThrow("read failed");
    expect(remote.state.disposed).toBe(4);
  });
});

describe("writeDocument", () => {
  const data = Buffer.from("new");

  test("validates before connecting", () => {
    expect(() => writeDocument(folder, Buffer.alloc(0), { name: "x", overwrite: false })).toThrow("vazio");
    expect(() => writeDocument(folder, Buffer.alloc(MAX_DOCUMENT_BYTES + 1), { name: "x", overwrite: false })).toThrow("50 MB");
    expect(() => writeDocument(folder, data, { name: "../x", overwrite: false })).toThrow("inválido");
    expect(() => writeDocument(folder, data, { overwrite: false })).toThrow("inválido");
  });

  test("creates in a folder and asks before replacing", async () => {
    expect(await writeDocument(folder, data, { name: "n.txt", overwrite: false })).toEqual({ name: "n.txt", size: 3 });
    expect(text("/srv/docs/n.txt")).toBe("new");
    await expect(writeDocument(folder, data, { name: "a.txt", overwrite: false })).rejects.toMatchObject({ status: 409 });
    await expect(writeDocument(folder, data, { name: "sub", overwrite: true })).rejects.toMatchObject({ status: 409 });
    expect(text("/srv/docs/a.txt")).toBe("hello world");
    expect(temporaries()).toEqual(["/srv/docs/.integra-upload-x"]);
  });

  test("replaces a referenced file keeping its mode", async () => {
    await writeDocument(file, data, { overwrite: true });
    expect(text("/srv/docs/a.txt")).toBe("new");
    expect(remote.fs.get("/srv/docs/a.txt")!.mode).toBe(0o600);
  });

  test("a symlink is followed only inside the reference", async () => {
    await expect(writeDocument(folder, data, { name: "escape", overwrite: true })).rejects.toMatchObject({ status: 403 });
    expect(text("/etc/passwd")).toBe("root");
    await writeDocument(folder, data, { name: "alias", overwrite: true });
    expect(text("/srv/docs/a.txt")).toBe("new");
  });

  test("a failed rename keeps the original and removes the temporary", async () => {
    remote.state.fail.add("ext_openssh_rename").add("unlink");
    await expect(writeDocument(file, data, { overwrite: true })).rejects.toThrow("ext_openssh_rename failed");
    expect(text("/srv/docs/a.txt")).toBe("hello world");
    remote.state.fail = new Set(["lstat"]);
    await expect(writeDocument(file, data, { overwrite: true })).rejects.toThrow("lstat failed");
  });
});
