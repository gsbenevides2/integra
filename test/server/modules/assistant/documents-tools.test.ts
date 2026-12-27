import * as catalog from "@server/modules/documents/service/catalog";
import * as openrouter from "@server/modules/google/service/openrouter";
import * as authz from "@server/shared/authz";

import { afterAll, afterEach, beforeEach, describe, expect, mock, spyOn, test } from "bun:test";

import { fakeRemote, sampleTree } from "../../../helpers/documents-sftp";
import { makeContext, runTool } from "./helpers";

let remote = fakeRemote(sampleTree());
mock.module("@server/shared/ssh", () => ({ openSsh: async () => remote.ssh }));

const { documentTools } = await import("@server/modules/assistant/tools/documents");
const { GoogleAccountService } = await import("@server/modules/google/service/accounts");
const { GmailService } = await import("@server/modules/google/service/gmail");

const spies: { mockRestore: () => void }[] = [];
const spy = (obj: object, key: string): any => {
  const s = spyOn(obj as never, key as never);
  spies.push(s);
  return s;
};

const entry = (over: Record<string, unknown>) => ({
  id: "e1",
  collectionId: "c2",
  kind: "file",
  path: "/srv/docs/a.txt",
  name: "a.txt",
  description: "Recibo",
  tags: [],
  metadata: { Ano: "2026" },
  ...over,
});
let entries = [entry({})];
let created: any;
let read: ReturnType<typeof spyOn>;
let chat: ReturnType<typeof spyOn>;
const savedRoots = process.env.DOCUMENTS_ROOTS;

beforeEach(() => {
  remote = fakeRemote(sampleTree());
  process.env.DOCUMENTS_ROOTS = "/srv";
  entries = [entry({})];
  created = undefined;
  spy(authz, "hasRouteGrant").mockResolvedValue(true);
  spy(GoogleAccountService, "listAccounts").mockResolvedValue(["a@x"]);
  spy(GoogleAccountService, "hasScopeGroup").mockResolvedValue(true);
  spy(GmailService, "listAttachments").mockResolvedValue({
    subject: "Recibo",
    date: "2026-12-21",
    attachments: [
      { attachmentId: "p", filename: "1.PDF", size: 4 },
      { attachmentId: "k", filename: "key", size: 1 },
    ],
  });
  read = spy(GmailService, "getAttachment").mockResolvedValue(Buffer.from("%PDF new"));
  chat = spy(openrouter, "chatJson").mockResolvedValue({ resumo: "Recibo de 12/2026" });
  spy(catalog, "listEntries").mockImplementation(async () => entries);
  spy(catalog, "listCollections").mockResolvedValue([
    { id: "c1", name: "Casa", parentId: null },
    { id: "c2", name: "Recibos", parentId: "c1" },
  ]);
  spy(catalog, "createEntry").mockImplementation(async (body: unknown) => (created = body));
});
afterEach(() => spies.splice(0).forEach((s) => s.mockRestore()));
afterAll(() => {
  if (savedRoots === undefined) delete process.env.DOCUMENTS_ROOTS;
  else process.env.DOCUMENTS_ROOTS = savedRoots;
});

const run = (name: string, input: unknown) => runTool(documentTools(makeContext()), name, input);
const save = (over: Record<string, unknown> = {}) =>
  run("salvar_anexo_nos_documentos", {
    id: "m",
    anexo: 0,
    pasta: "/srv/docs",
    nome: "2026-12.pdf",
    descricao: "Recibo 12/2026",
    ...over,
  });
const file = (path: string) => remote.fs.get(path)?.data?.toString();

describe("e-mail attachments", () => {
  test("lists attachments by number", async () => {
    const result: any = await run("listar_anexos", { ids: ["m"] });
    expect(result.emails[0].anexos).toEqual([
      { anexo: 0, nome: "1.PDF", bytes: 4 },
      { anexo: 1, nome: "key", bytes: 1 },
    ]);
  });

  test("summarizes a PDF, refuses other types and unknown numbers", async () => {
    expect(await run("analisar_anexo", { id: "m", anexo: 0 })).toEqual({ nome: "1.PDF", resumo: "Recibo de 12/2026" });
    expect(chat.mock.calls).toHaveLength(1);
    expect(await run("analisar_anexo", { id: "m", anexo: 1 })).toHaveProperty("error");
    expect((await run("analisar_anexo", { id: "m", anexo: 7 })).error).toContain("anexo 7");
  });

  test("needs an account with the Gmail scope", async () => {
    spy(GoogleAccountService, "hasScopeGroup").mockResolvedValue(false);
    for (const [name, input] of [
      ["listar_anexos", { ids: ["m"] }],
      ["analisar_anexo", { id: "m", anexo: 0 }],
    ] as const) {
      expect((await run(name, input)).error).toContain("não autorizou");
    }
    expect((await save()).error).toContain("não autorizou");
    spy(GoogleAccountService, "listAccounts").mockResolvedValue([]);
    expect((await save()).error).toContain("Nenhuma conta");
    expect((await run("analisar_anexo", { id: "m", anexo: 0 })).error).toContain("Nenhuma conta");
    expect((await run("listar_anexos", { ids: ["m"] })).error).toContain("Nenhuma conta");
  });
});

describe("documents", () => {
  test("searches references with their collection path and folders", async () => {
    entries = [entry({}), entry({ kind: "folder", path: "/srv/other", name: "Pasta", collectionId: null })];
    const result: any = await run("consultar_documentos", {});
    expect(result.total).toBe(2);
    expect(result.documentos.map((d: any) => [d.tipo, d.colecao])).toEqual([
      ["arquivo", "Casa > Recibos"],
      ["pasta", ""],
    ]);
    expect(result.pastas).toEqual(["/srv/docs", "/srv/other"]);
    // a filter that matches nothing still says where saving is possible
    expect(((await run("consultar_documentos", { texto: "zzz" })) as any).pastas).toEqual(["/srv/docs", "/srv/other"]);
  });

  test("lists only folders that hold references", async () => {
    const result: any = await run("listar_pasta_documentos", { pasta: "/srv/docs" });
    expect(result.itens).toContainEqual({ nome: "empty.txt", tipo: "file", bytes: 0 });
    expect((await run("listar_pasta_documentos", { pasta: "/etc" })).error).toContain("referenciados");
  });

  test("saves an attachment and references it beside its neighbours", async () => {
    expect(await save({ tags: ["13º"], metadados: [{ chave: "Mes", valor: "12" }] })).toEqual({
      salvo: "/srv/docs/2026-12.pdf",
    });
    expect(file("/srv/docs/2026-12.pdf")).toBe("%PDF new");
    expect(created).toMatchObject({ collectionId: "c2", tags: ["13º"], metadata: { Mes: "12" } });
  });

  test("refills an empty file, keeping its reference, but never overwrites content", async () => {
    remote.fs.set("/srv/docs/void.pdf", { data: Buffer.alloc(0) });
    remote.fs.set("/srv/docs/full.pdf", { data: Buffer.from("keep") });
    entries = [entry({ path: "/srv/docs/void.pdf" })];
    expect(await save({ nome: "void.pdf" })).toHaveProperty("salvo");
    expect(file("/srv/docs/void.pdf")).toBe("%PDF new");
    expect(created).toBeUndefined();
    expect((await save({ nome: "full.pdf" })).error).toContain("Já existe");
    expect(file("/srv/docs/full.pdf")).toBe("keep");
  });

  test("a retry only adds the reference that failed the first time", async () => {
    remote.fs.set("/srv/docs/half.pdf", { data: Buffer.from("%PDF new") });
    expect(await save({ nome: "half.pdf" })).toEqual({ salvo: "/srv/docs/half.pdf" });
    expect(created).toMatchObject({ path: "/srv/docs/half.pdf" });
  });

  test("an e-mail cannot steer a write outside the document folders", async () => {
    expect((await save({ pasta: "/etc" })).error).toContain("referenciados");
    expect((await save({ pasta: "/srv/docs/sub" })).error).toContain("referenciados");
    expect((await save({ nome: ".hidden.pdf" })).error).toContain("extensão");
    expect((await save({ nome: "a.txt" })).error).toContain("extensão");
    expect((await save({ anexo: 1, nome: "authorized_keys" })).error).toContain("extensão");
    expect((await save({ nome: "../x.pdf" })).error).toContain("inválido");
    expect(read.mock.calls).toHaveLength(0);
    entries = [entry({ kind: "folder", path: "/srv/docs" })];
    await save({ nome: "n.pdf" });
    expect(created).toMatchObject({ collectionId: "c2", tags: [], metadata: {} });
  });
});
