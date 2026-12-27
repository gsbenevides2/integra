import * as authz from "@server/shared/authz";

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  spyOn,
  test,
} from "bun:test";

import { makeContext, runTool } from "./helpers";

const { gmailTools } = await import("@server/modules/assistant/tools/gmail");
const { GoogleAccountService } = await import(
  "@server/modules/google/service/accounts"
);
const { GmailService } = await import(
  "@server/modules/google/service/gmail"
);

const spies: { mockRestore: () => void }[] = [];
const spy = (obj: object, key: string): any => {
  const s = spyOn(obj as never, key as never);
  spies.push(s);
  return s;
};

beforeEach(() => spy(authz, "hasRouteGrant").mockResolvedValue(true));
afterEach(() => spies.splice(0).forEach((s) => s.mockRestore()));

describe("gmail tools", () => {
  test("buscar_emails searches every account and says which has each message", async () => {
    spy(GoogleAccountService, "listAccounts").mockResolvedValue(["a@x", "b@x"]);
    spy(GoogleAccountService, "hasScopeGroup").mockResolvedValue(true);
    const search = spy(GmailService, "search").mockResolvedValue([
      { id: "1", from: "f", subject: "s", isUnread: true },
    ]);
    const ctx = makeContext();
    expect(await runTool(gmailTools(ctx), "buscar_emails", { consulta: "is:unread" })).toEqual({
      emails: [
        { id: "1", conta: "a@x", de: "f", assunto: "s", naoLido: true },
        { id: "1", conta: "b@x", de: "f", assunto: "s", naoLido: true },
      ],
    });
    expect(search).toHaveBeenCalledWith("a@x", "is:unread", 20);
    expect(search).toHaveBeenCalledWith("b@x", "is:unread", 20);
    expect(ctx.actions[0]?.summary).toBe("Buscou e-mails (2 encontrados)");

    search.mockImplementation(async (email: string) => {
      if (email === "a@x") throw new Error("token revogado");
      return [];
    });
    expect(await runTool(gmailTools(ctx), "buscar_emails", { consulta: "x" })).toEqual({
      emails: [],
      falhas: ["a@x: token revogado"],
    });
    search.mockClear();
    await runTool(gmailTools(ctx), "buscar_emails", { consulta: "x", conta: "b@x" });
    expect(search.mock.calls).toEqual([["b@x", "x", 20]]);
  });

  test("a message is read from whichever account has it", async () => {
    spy(GoogleAccountService, "listAccounts").mockResolvedValue(["a@x", "b@x"]);
    spy(GoogleAccountService, "hasScopeGroup").mockResolvedValue(true);
    spy(GmailService, "getFull").mockImplementation(async (email: string, id: string) => {
      if (email === "a@x" || id === "nenhuma") throw new Error("not found");
      return { id, from: "f", subject: "s", isUnread: false, body: "de b" };
    });
    const trash = spy(GmailService, "trash").mockResolvedValue(undefined);
    const send = spy(GmailService, "send").mockResolvedValue("sent");
    const tools = gmailTools(makeContext());
    expect(await runTool(tools, "ler_email", { id: "1" })).toMatchObject({ corpo: "de b" });
    await runTool(tools, "remover_email", { id: "1" });
    expect(trash).toHaveBeenCalledWith("b@x", "1");
    await runTool(tools, "enviar_email", { para: ["c@x"], assunto: "s", corpo: "c", responderA: "1" });
    expect(send.mock.calls[0][0]).toBe("b@x");
    // a new message, with no account named, goes out from the first one
    await runTool(tools, "enviar_email", { para: ["c@x"], assunto: "s", corpo: "c" });
    expect(send.mock.calls[1][0]).toBe("a@x");
    // the real reason of each account is kept, not just "not found"
    expect((await runTool(tools, "ler_email", { id: "nenhuma" }) as { error: string }).error).toContain("a@x: not found");
  });

  test("buscar_emails errors when no account or scope is missing", async () => {
    spy(GoogleAccountService, "listAccounts").mockResolvedValue([]);
    const ctx = makeContext();
    const tools = gmailTools(ctx);
    expect(await runTool(tools, "buscar_emails", { consulta: "x" })).toHaveProperty("error");

    spy(GoogleAccountService, "listAccounts").mockResolvedValue(["a@x"]);
    spy(GoogleAccountService, "hasScopeGroup").mockResolvedValue(false);
    expect(await runTool(tools, "buscar_emails", { consulta: "x" })).toHaveProperty("error");
  });

  test("ler_email returns the body", async () => {
    spy(GoogleAccountService, "hasScopeGroup").mockResolvedValue(true);
    spy(GmailService, "getFull").mockResolvedValue({
      id: "1", from: "f", subject: "s", isUnread: false, body: "corpo",
    });
    const ctx = makeContext();
    expect(await runTool(gmailTools(ctx), "ler_email", { id: "1", conta: "a@x" })).toEqual({
      id: "1", de: "f", assunto: "s", naoLido: false, corpo: "corpo",
    });
    expect(ctx.actions[0]?.summary).toBe('Leu o e-mail "s"');
  });

  test("marcar_email builds add/remove from flags and labels", async () => {
    spy(GoogleAccountService, "hasScopeGroup").mockResolvedValue(true);
    spy(GmailService, "findLabelId").mockImplementation(
      async (_e: string, name: string) => `id:${name}`,
    );
    const modify = spy(GmailService, "modifyLabels").mockResolvedValue(undefined);
    const ctx = makeContext();
    expect(
      await runTool(gmailTools(ctx), "marcar_email", {
        id: "1", conta: "a@x", lido: false, arquivar: true,
        adicionarRotulos: ["Trabalho"], removerRotulos: ["Lixo"],
      }),
    ).toEqual({ id: "1", ok: true });
    expect(modify).toHaveBeenCalledWith("a@x", "1", ["UNREAD", "id:Trabalho"], ["INBOX", "id:Lixo"]);
    expect(ctx.actions[0]?.summary).toBe("Atualizou o e-mail 1");

    modify.mockClear();
    await runTool(gmailTools(ctx), "marcar_email", { id: "1", conta: "a@x", lido: true, arquivar: false });
    expect(modify).toHaveBeenCalledWith("a@x", "1", ["INBOX"], ["UNREAD"]);
  });

  test("remover_email and enviar_email guard the scope", async () => {
    spy(GoogleAccountService, "hasScopeGroup").mockResolvedValue(true);
    const trash = spy(GmailService, "trash").mockResolvedValue(undefined);
    const send = spy(GmailService, "send").mockResolvedValue("new");
    const ctx = makeContext();
    const tools = gmailTools(ctx);
    expect(await runTool(tools, "remover_email", { id: "1", conta: "a@x" })).toEqual({ removido: "1" });
    expect(trash).toHaveBeenCalledWith("a@x", "1");
    expect(await runTool(tools, "enviar_email", { para: ["x@y"], assunto: "s", corpo: "b", conta: "a@x" })).toEqual({
      enviado: "new", para: ["x@y"],
    });
    expect(send).toHaveBeenCalledWith("a@x", {
      to: ["x@y"], subject: "s", body: "b", cc: undefined, bcc: undefined, replyToMessageId: undefined,
    });
    expect(ctx.actions.map((a) => a.summary)).toEqual([
      "Moveu o e-mail 1 para a lixeira",
      "Enviou e-mail para x@y",
    ]);

    spy(GoogleAccountService, "hasScopeGroup").mockResolvedValue(false);
    expect(await runTool(tools, "remover_email", { id: "1", conta: "a@x" })).toHaveProperty("error");
    expect(await runTool(tools, "enviar_email", { para: ["x@y"], assunto: "s", corpo: "b", conta: "a@x" })).toHaveProperty("error");
  });
});
