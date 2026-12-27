import "@public/components/GlobalDrawerContext"; // load order: avoids dashboard <-> drawer import cycle

import React from "react";

import { cleanup, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, test } from "bun:test";

import { fail, malformed, useApi } from "../../../helpers/dash-api";
import { renderWithProviders } from "../../../helpers/public-render";

const { documentsDashboard } = await import("@public/dashboards/documents/index");
const { contentUrl, errorMessage, uploadDocument } = await import("@public/dashboards/documents/client");
const { flattenTree } = await import("@public/dashboards/documents/tree");
const Dashboard = documentsDashboard.content;
// the PDF preview is an iframe: don't let happy-dom try to load it
(window as any).happyDOM.settings.disableIframePageLoading = true;

const collections = [
  { id: "c1", name: "Casa", parentId: null },
  { id: "c2", name: "Impostos", parentId: "c1" },
];
const folder = {
  id: "e1",
  collectionId: "c2",
  kind: "folder",
  path: "/srv/docs",
  name: "Declarações",
  description: "IRPF",
  tags: ["fiscal"],
  metadata: { titular: "Ana" },
};
const file = {
  id: "e2",
  collectionId: null,
  kind: "file",
  path: "/srv/rg.pdf",
  name: "RG",
  description: "",
  tags: [],
  metadata: {},
};
const listing = [
  { name: "antigos", path: "/srv/docs/antigos", kind: "folder" },
  { name: "nota.txt", path: "/srv/docs/nota.txt", kind: "file", size: 3 },
];

type Name = "list" | "write" | "files" | "browse" | "search" | "upload";
let replies: Partial<Record<Name, unknown>> = {};
let entries: unknown[] = [folder, file];
let text: unknown = "conteudo";
const reply = (name: Name, fallback: unknown) => () => replies[name] ?? fallback;
const write = reply("write", { id: "x" });
const calls = useApi({
  "GET /api/documents/collections": () => collections,
  "GET /api/documents/entries": () => replies.list ?? entries,
  "POST /api/documents/collections": write,
  "PUT /api/documents/collections/:id": write,
  "DELETE /api/documents/collections/:id": write,
  "POST /api/documents/entries": write,
  "PUT /api/documents/entries/:id": write,
  "DELETE /api/documents/entries/:id": write,
  "GET /api/documents/entries/:id/files": reply("files", listing),
  "GET /api/documents/entries/:id/content": () => text,
  "PUT /api/documents/entries/:id/content": reply("upload", { name: "x" }),
  "GET /api/documents/browse": ({ query }) =>
    replies.browse ??
    (query.path === "/srv/vazia"
      ? []
      : query.path
        ? [{ name: "vazia", path: "/srv/vazia", kind: "folder" }, { name: "cpf.pdf", path: "/srv/cpf.pdf", kind: "file" }]
        : [{ name: "/srv", path: "/srv", kind: "folder" }]),
  "GET /api/documents/search": reply("search", {
    entries: [folder],
    files: [{ entryId: "e1", entryName: "Declarações", name: "recibo.png", path: "sub/recibo.png" }],
    filesError: null,
  }),
});

afterEach(() => {
  cleanup();
  replies = {};
  entries = [folder, file];
  text = "conteudo";
});

const click = (label: string) => fireEvent.click(screen.getByText(label));
const cancel = (title: string) =>
  fireEvent.click(within(screen.getByRole("dialog", { name: title })).getByText("Cancelar"));
const button = (name: string) => screen.getByRole("button", { name });
const type = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const submit = (inside: string) => fireEvent.submit(screen.getByLabelText(inside).closest("form")!);
const confirmWith = async (label: string) => {
  const dialog = await screen.findByRole("alertdialog", { name: "Confirmar ação" });
  fireEvent.click(within(dialog).getByRole("button", { name: label }));
};
const sent = (method: string, path: string) => calls.filter((c) => c.method === method && c.path === path);
const send = (name: string) =>
  fireEvent.change(screen.getByLabelText("Arquivo para enviar"), {
    target: { files: [new File(["1"], name)] },
  });

async function open() {
  renderWithProviders(<Dashboard />);
  await screen.findByText("Declarações");
}

const expand = (name: string) => fireEvent.click(button(`Expandir ${name}`));

describe("helpers", () => {
  test("urls, messages, tree and upload failures without a body", async () => {
    expect(contentUrl("a")).toBe("/api/documents/entries/a/content");
    expect(contentUrl("a", "x y")).toBe("/api/documents/entries/a/content?path=x+y");
    expect(errorMessage({ value: { error: "m" } }, "f")).toBe("m");
    expect(errorMessage({ value: null }, "f")).toBe("f");
    expect(flattenTree(collections).map((n) => n.depth)).toEqual([0, 1]);
    replies.upload = malformed();
    expect((await uploadDocument("e1", new Blob(["1"]), {})).ok).toBe(true);
    replies.upload = { __status: 500, raw: "{not json" };
    expect((await uploadDocument("e1", new Blob(["1"]), {})).error).toBe("Falha ao enviar arquivo");
  });
});

describe("DocumentsDashboard", () => {
  test("lists and filters by collection, including sub-collections", async () => {
    await open();
    expect(documentsDashboard.id).toBe("documents");
    fireEvent.click(screen.getByLabelText("Abrir menu"));
    const nav = within(screen.getByRole("navigation", { name: "Coleções" }));
    fireEvent.click(nav.getByText("Casa"));
    expect(screen.queryByText("RG")).toBeNull();
    screen.getByText("Declarações");
    fireEvent.click(nav.getByText("Sem coleção"));
    screen.getByText("RG");
    fireEvent.click(nav.getByText("Todas"));
    screen.getByText("Declarações");
  });

  test("load failure toasts; empty state", async () => {
    replies.list = fail();
    renderWithProviders(<Dashboard />);
    await screen.findByText("Falha ao buscar documentos");
    screen.getByText("Nenhuma referência aqui.");
  });

  test("search shows references and files, and opens a file", async () => {
    await open();
    type("Buscar", "recibo");
    screen.getByText("Buscando...");
    fireEvent.click(await screen.findByText("recibo.png"));
    expect(sent("GET", "/api/documents/search")[0]!.query.q).toBe("recibo");
    const image = (await screen.findByAltText("recibo.png")) as HTMLImageElement;
    expect(image.getAttribute("src")).toContain("path=sub%2Frecibo.png");
    click("Fechar arquivo");
    expect(screen.queryByAltText("recibo.png")).toBeNull();
  });

  test("search by tag and metadata, nothing found, file error and failure", async () => {
    await open();
    replies.search = { entries: [], files: [], filesError: "sem ssh" };
    fireEvent.click(screen.getByLabelText("Filtrar por tag"));
    fireEvent.click(screen.getByRole("option", { name: "fiscal" }));
    fireEvent.click(screen.getByLabelText("Filtrar por metadado"));
    fireEvent.click(screen.getByRole("option", { name: "titular:Ana" }));
    await screen.findByText("Nada encontrado.");
    screen.getByText(/sem ssh/);
    expect(sent("GET", "/api/documents/search").at(-1)!.query).toEqual({ tag: "fiscal", meta: "titular:Ana" });
    replies.search = fail();
    type("Buscar", "x");
    await screen.findByText("Falha na busca");
  });

  test("create a reference picking the path on the server", async () => {
    await open();
    fireEvent.click(button("Nova referência"));
    submit("Caminho");
    await screen.findByText("Informe um caminho absoluto");
    click("Procurar no servidor");
    fireEvent.click(await screen.findByText("/srv"));
    fireEvent.click(await screen.findByText("vazia"));
    await screen.findByText("Pasta vazia");
    click("Voltar");
    await screen.findByText("cpf.pdf");
    click("Usar esta pasta");
    expect((screen.getByLabelText("Nome") as HTMLInputElement).value).toBe("srv");
    click("Procurar no servidor");
    fireEvent.click(await screen.findByText("/srv"));
    fireEvent.click(await screen.findByText("cpf.pdf"));
    expect((screen.getByLabelText("Caminho") as HTMLInputElement).value).toBe("/srv/cpf.pdf");
    type("Caminho", "/srv/cpf.pdf");
    type("Nome", " ");
    submit("Caminho");
    await screen.findByText("Informe o nome");
    type("Nome", "CPF");
    type("Descrição", "doc");
    type("Tags (separadas por vírgula)", "a, b, a,");
    click("Adicionar metadado");
    click("Adicionar metadado");
    click("Adicionar metadado");
    type("Chave 1", "titular");
    type("Valor 1", "Bia");
    fireEvent.click(screen.getByLabelText("Remover metadado 3"));
    replies.write = fail(409, { error: "duplicado" });
    submit("Caminho");
    await screen.findByText("duplicado");
    replies.write = { id: "n" };
    submit("Caminho");
    await screen.findByText("Referência salva");
    expect(sent("POST", "/api/documents/entries").at(-1)!.body).toEqual({
      path: "/srv/cpf.pdf",
      name: "CPF",
      description: "doc",
      collectionId: null,
      tags: ["a", "b"],
      metadata: { titular: "Bia" },
    });
  });

  test("path picker failure", async () => {
    await open();
    fireEvent.click(button("Nova referência"));
    replies.browse = fail(503, { error: "sem acesso" });
    click("Procurar no servidor");
    await screen.findByText("sem acesso");
    cancel("Nova referência");
  });

  test("folder: metadata, preview, reference an item and edit", async () => {
    await open();
    click("Declarações");
    await screen.findByText("nota.txt");
    screen.getByText("IRPF");
    screen.getByText("titular");
    click("nota.txt");
    await screen.findByText(/conteudo/);
    fireEvent.click(screen.getByLabelText("Referenciar nota.txt"));
    expect((screen.getByLabelText("Caminho") as HTMLInputElement).value).toBe("/srv/docs/nota.txt");
    cancel("Nova referência");
    click("Editar");
    expect((screen.getByLabelText("Chave 1") as HTMLInputElement).value).toBe("titular");
    submit("Caminho");
    await screen.findByText("Referência salva");
    expect(sent("PUT", "/api/documents/entries/e1")).toHaveLength(1);
    fireEvent.click(within(screen.getByRole("dialog", { name: "Declarações" })).getByLabelText("Fechar"));
    expect(screen.queryByRole("dialog", { name: "Declarações" })).toBeNull();
    fireEvent.click(button("Nova coleção"));
    cancel("Nova coleção");
    expect(screen.queryByRole("dialog", { name: "Nova coleção" })).toBeNull();
  });

  test("folder upload asks before replacing", async () => {
    await open();
    click("Declarações");
    await screen.findByText("nota.txt");
    click("Enviar arquivo");
    send("novo.txt");
    await screen.findByText("Arquivo enviado");
    expect(sent("PUT", "/api/documents/entries/e1/content")[0]!.query).toEqual({ name: "novo.txt" });

    replies.upload = fail(409, { error: "existe" });
    send("nota.txt");
    await confirmWith("Cancelar");
    expect(sent("PUT", "/api/documents/entries/e1/content")).toHaveLength(2);
    send("nota.txt");
    await confirmWith("Substituir");
    await screen.findByText("existe");
    expect(sent("PUT", "/api/documents/entries/e1/content").at(-1)!.query).toEqual({ name: "nota.txt", overwrite: "true" });
    fireEvent.change(screen.getByLabelText("Arquivo para enviar"), { target: { files: [] } });
  });

  test("file: replace is confirmed, preview reloads, delete", async () => {
    await open();
    click("RG");
    const frame = await screen.findByTitle("rg.pdf");
    send("rg.pdf");
    await confirmWith("Cancelar");
    expect(sent("PUT", "/api/documents/entries/e2/content")).toHaveLength(0);
    send("rg.pdf");
    await confirmWith("Substituir");
    await screen.findByText("Arquivo enviado");
    await waitFor(() => expect(screen.getByTitle("rg.pdf").getAttribute("src")).toContain("v=1"));
    expect(frame).toBeTruthy();

    click("Excluir referência");
    await confirmWith("Cancelar");
    replies.write = fail(500, {});
    click("Excluir referência");
    await confirmWith("Excluir");
    await screen.findByText("Falha ao excluir referência");
    replies.write = { id: "e2" };
    click("Excluir referência");
    await confirmWith("Excluir");
    await screen.findByText("Referência excluída");
  });

  test("folder listing error and empty folder", async () => {
    replies.files = fail(503, { error: "ssh fora" });
    await open();
    click("Declarações");
    await screen.findByText("ssh fora");
    cleanup();
    replies.files = [];
    await open();
    click("Declarações");
    await screen.findByText("Pasta vazia");
  });

  test.each([
    ["a.mp4", "video"],
    ["a.mp3", "audio"],
    ["a.zip", null],
  ])("preview of %s", async (name, tag) => {
    entries = [{ ...file, path: `/srv/${name}` }, folder];
    await open();
    click("RG");
    if (tag) await waitFor(() => expect(document.querySelector(tag)).toBeTruthy());
    else await screen.findByText("Sem pré-visualização para este tipo de arquivo.");
  });

  test.each([
    [fail(416), ""],
    [fail(403), "Falha ao carregar o arquivo"],
  ])("text preview handles %o", async (response, expected) => {
    entries = [{ ...file, path: "/srv/a.txt" }, folder];
    text = response;
    await open();
    click("RG");
    await waitFor(() => expect(document.querySelector("pre")!.textContent).toBe(expected));
  });

  test("text preview survives a network failure", async () => {
    entries = [{ ...file, path: "/srv/a.txt" }, folder];
    text = Promise.reject(new Error("offline"));
    (text as Promise<unknown>).catch(() => {});
    await open();
    click("RG");
    await waitFor(() => expect(document.querySelector("pre")!.textContent).toBe("Falha ao carregar o arquivo"));
  });

  test("collections: create, rename and delete", async () => {
    await open();
    expand("Casa");
    fireEvent.click(button("Nova coleção"));
    submit("Nome da coleção");
    await screen.findByText("Informe o nome");
    type("Nome da coleção", "Carro");
    replies.write = fail(400, { error: "ciclo" });
    submit("Nome da coleção");
    await screen.findByText("ciclo");
    replies.write = { id: "n" };
    submit("Nome da coleção");
    await screen.findByText("Coleção salva");
    expect(sent("POST", "/api/documents/collections").at(-1)!.body).toEqual({ name: "Carro", parentId: null });

    const nav = within(screen.getByRole("navigation", { name: "Coleções" }));
    fireEvent.click(nav.getByText("Impostos"));
    click("Editar coleção");
    submit("Nome da coleção");
    await waitFor(() => expect(sent("PUT", "/api/documents/collections/c2")).toHaveLength(1));
    expect(sent("PUT", "/api/documents/collections/c2")[0]!.body).toEqual({ name: "Impostos", parentId: "c1" });

    fireEvent.click(nav.getByText("Impostos"));
    click("Editar coleção");
    fireEvent.click(within(screen.getByRole("dialog", { name: "Editar coleção" })).getByText("Excluir"));
    await confirmWith("Cancelar");
    replies.write = fail(500, {});
    fireEvent.click(within(screen.getByRole("dialog", { name: "Editar coleção" })).getByText("Excluir"));
    await confirmWith("Excluir");
    await screen.findByText("Falha ao excluir coleção");
    replies.write = { id: "c2" };
    fireEvent.click(within(screen.getByRole("dialog", { name: "Editar coleção" })).getByText("Excluir"));
    await confirmWith("Excluir");
    await screen.findByText("Coleção excluída");
  });

  test("collections: drag to move, refusing cycles and no-ops", async () => {
    await open();
    expand("Casa");
    const nav = within(screen.getByRole("navigation", { name: "Coleções" }));
    const row = (name: string) => nav.getByRole("button", { name });
    const drag = (from: string, to: string) => {
      fireEvent.dragStart(row(from));
      const allowed = !fireEvent.dragOver(row(to));
      fireEvent.drop(row(to));
      fireEvent.dragEnd(row(from));
      return allowed;
    };
    const moves = () => calls.filter((c) => c.method === "PUT" && c.path.includes("/collections/"));

    expect(drag("Casa", "Impostos")).toBe(false); // into its own child
    expect(drag("Casa", "Casa")).toBe(false);
    expect(drag("Impostos", "Casa")).toBe(false); // already there
    expect(drag("Casa", "Todas")).toBe(false); // already at the top
    expect(drag("Impostos", "Sem coleção")).toBe(false); // not a target
    expect(moves()).toHaveLength(0);

    expect(drag("Impostos", "Todas")).toBe(true);
    await screen.findByText("Coleção movida");
    expect(moves()[0]!.body).toEqual({ name: "Impostos", parentId: null });

    replies.write = fail(400, { error: "ciclo" });
    expect(drag("Impostos", "Todas")).toBe(true);
    await screen.findByText("ciclo");
  });

  test("branches start closed; collections collapse per branch and as a whole", async () => {
    await open();
    const nav = within(screen.getByRole("navigation", { name: "Coleções" }));
    expect(nav.queryByText("Impostos")).toBeNull();
    fireEvent.click(nav.getByRole("button", { name: "Expandir Casa" }));
    nav.getByText("Impostos");
    fireEvent.click(nav.getByRole("button", { name: "Recolher Casa" }));
    expect(nav.queryByText("Impostos")).toBeNull();
    fireEvent.click(nav.getByRole("button", { name: "Coleções" }));
    expect(nav.queryByText("Todas")).toBeNull();
    fireEvent.click(nav.getByRole("button", { name: "Coleções" }));
    nav.getByText("Todas");
  });
});
