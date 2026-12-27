import { GoogleAccountService } from "@server/modules/google/service/accounts";
import { GmailService } from "@server/modules/google/service/gmail";
import { SCOPE_GROUPS } from "@server/modules/google/service/scopes";

import { z } from "zod";

import { guardedTool, type ToolContext, type ToolError } from "./guard";

const SEARCH_MESSAGES = "GET /api/google/gmail/messages";
const READ_MESSAGE = "GET /api/google/gmail/messages/:id";
const MODIFY_MESSAGE = "PATCH /api/google/gmail/messages/:id";
const TRASH_MESSAGE = "DELETE /api/google/gmail/messages/:id";
const SEND_MESSAGE = "POST /api/google/gmail/send";
const LIST_LABELS = "GET /api/google/gmail/labels";

const NO_ACCOUNT: ToolError = { error: "Nenhuma conta Google conectada." };

/** Where a new message is sent from when nothing says otherwise: the first account. */
async function defaultAccount(email?: string): Promise<string | ToolError> {
  if (email) return email;
  const [first] = await GoogleAccountService.listAccounts();
  return first ?? NO_ACCOUNT;
}

/** The account holding a message: the one given, or whichever of them has it. */
export async function messageAccount(messageId: string, email?: string): Promise<string | ToolError> {
  if (email) return email;
  const accounts = await GoogleAccountService.listAccounts();
  if (accounts.length <= 1) return accounts[0] ?? NO_ACCOUNT;
  const failures: string[] = [];
  for (const account of accounts) {
    try {
      await GmailService.getFull(account, messageId);
      return account;
    } catch (error) {
      failures.push(`${account}: ${(error as Error).message}`);
    }
  }
  return { error: `Nenhuma conta abriu a mensagem ${messageId}. ${failures.join(" ")}` };
}

/** Refuses a Gmail action when the account never granted its scope. */
async function requireScope(
  email: string,
  group: keyof typeof SCOPE_GROUPS,
  what: string,
): Promise<ToolError | null> {
  if (await GoogleAccountService.hasScopeGroup(email, group)) return null;
  return {
    error: `A conta ${email} não autorizou ${what}. Reconecte a conta concedendo essa permissão.`,
  };
}

export function gmailTools(ctx: ToolContext) {
  return [
    guardedTool(ctx, {
      name: "buscar_emails",
      description:
        "Busca e-mails no Gmail (from:, subject:, is:unread…) em todas as contas conectadas; cada resultado diz a conta.",
      routeKeys: [SEARCH_MESSAGES],
      inputSchema: z.object({
        consulta: z
          .string()
          .describe('Consulta do Gmail, ex.: "from:banco is:unread"'),
        conta: z.string().optional().describe("Restringe a uma conta Google (padrão: todas)"),
        limite: z
          .number()
          .int()
          .min(1)
          .max(500)
          .optional()
          .describe("Máximo de mensagens por conta (padrão 20)"),
      }),
      execute: async ({ consulta, conta, limite }) => {
        const accounts = conta ? [conta] : await GoogleAccountService.listAccounts();
        if (accounts.length === 0) return NO_ACCOUNT;
        const failures: string[] = [];
        const found = await Promise.all(
          accounts.map(async (email) => {
            try {
              const denied = await requireScope(email, "gmailRead", "leitura do Gmail");
              if (denied) {
                failures.push(denied.error);
                return [];
              }
              const messages = await GmailService.search(email, consulta, limite ?? 20);
              return messages.map((m) => ({
                id: m.id,
                conta: email,
                de: m.from,
                assunto: m.subject,
                naoLido: m.isUnread,
              }));
            } catch (error) {
              // one broken account (revoked token…) must not hide the others
              failures.push(`${email}: ${(error as Error).message}`);
              return [];
            }
          }),
        );
        if (failures.length === accounts.length) return { error: failures.join(" ") };
        return { emails: found.flat(), ...(failures.length > 0 && { falhas: failures }) };
      },
      summarize: (_input, output) =>
        `Buscou e-mails (${output.emails.length} encontrados)`,
    }),

    guardedTool(ctx, {
      name: "ler_email",
      description: "Lê o conteúdo completo de um e-mail pelo id.",
      routeKeys: [READ_MESSAGE],
      inputSchema: z.object({
        id: z.string().describe("Id da mensagem (use buscar_emails)"),
        conta: z.string().optional(),
      }),
      execute: async ({ id, conta }) => {
        const email = await messageAccount(id, conta);
        if (typeof email !== "string") return email;
        const denied = await requireScope(email, "gmailRead", "leitura do Gmail");
        if (denied) return denied;
        const message = await GmailService.getFull(email, id);
        return {
          id: message.id,
          de: message.from,
          assunto: message.subject,
          naoLido: message.isUnread,
          corpo: message.body,
        };
      },
      summarize: (_input, output) => `Leu o e-mail "${output.assunto}"`,
    }),

    guardedTool(ctx, {
      name: "marcar_email",
      description:
        "Marca um e-mail como lido/não lido, arquiva, devolve à caixa de entrada ou aplica/remove rótulos.",
      routeKeys: [MODIFY_MESSAGE, LIST_LABELS],
      write: true,
      inputSchema: z.object({
        id: z.string().describe("Id da mensagem"),
        conta: z.string().optional(),
        lido: z.boolean().optional().describe("Marcar como lido (true) ou não lido"),
        arquivar: z
          .boolean()
          .optional()
          .describe("true remove da caixa de entrada, false devolve a ela"),
        adicionarRotulos: z
          .array(z.string())
          .optional()
          .describe("Nomes dos rótulos a aplicar"),
        removerRotulos: z
          .array(z.string())
          .optional()
          .describe("Nomes dos rótulos a remover"),
      }),
      execute: async (input) => {
        const email = await messageAccount(input.id, input.conta);
        if (typeof email !== "string") return email;
        const denied = await requireScope(
          email,
          "gmailModify",
          "modificação de e-mails",
        );
        if (denied) return denied;
        const add: string[] = [];
        const remove: string[] = [];
        if (input.lido === true) remove.push("UNREAD");
        if (input.lido === false) add.push("UNREAD");
        if (input.arquivar === true) remove.push("INBOX");
        if (input.arquivar === false) add.push("INBOX");
        for (const name of input.adicionarRotulos ?? []) {
          const labelId = await resolveLabel(email, name);
          if (labelId) add.push(labelId);
        }
        for (const name of input.removerRotulos ?? []) {
          const labelId = await resolveLabel(email, name);
          if (labelId) remove.push(labelId);
        }
        await GmailService.modifyLabels(email, input.id, add, remove);
        return { id: input.id, ok: true };
      },
      summarize: (input) => `Atualizou o e-mail ${input.id}`,
    }),

    guardedTool(ctx, {
      name: "remover_email",
      description: "Move um e-mail para a lixeira do Gmail.",
      routeKeys: [TRASH_MESSAGE],
      write: true,
      inputSchema: z.object({
        id: z.string().describe("Id da mensagem"),
        conta: z.string().optional(),
      }),
      execute: async ({ id, conta }) => {
        const email = await messageAccount(id, conta);
        if (typeof email !== "string") return email;
        const denied = await requireScope(
          email,
          "gmailModify",
          "modificação de e-mails",
        );
        if (denied) return denied;
        await GmailService.trash(email, id);
        return { removido: id };
      },
      summarize: (input) => `Moveu o e-mail ${input.id} para a lixeira`,
    }),

    guardedTool(ctx, {
      name: "enviar_email",
      description: "Envia um e-mail pelo Gmail, opcionalmente respondendo a outro.",
      routeKeys: [SEND_MESSAGE],
      write: true,
      inputSchema: z.object({
        para: z.array(z.string()).min(1).describe("Destinatários"),
        assunto: z.string(),
        corpo: z.string().describe("Corpo em texto simples"),
        conta: z.string().optional(),
        cc: z.array(z.string()).optional(),
        bcc: z.array(z.string()).optional(),
        responderA: z
          .string()
          .optional()
          .describe("Id da mensagem a que se responde (mantém a conversa)"),
      }),
      execute: async (input) => {
        // a reply goes out from the account that received the message
        const email = input.responderA
          ? await messageAccount(input.responderA, input.conta)
          : await defaultAccount(input.conta);
        if (typeof email !== "string") return email;
        const denied = await requireScope(
          email,
          "gmailSend",
          "envio de e-mails",
        );
        if (denied) return denied;
        const id = await GmailService.send(email, {
          to: input.para,
          subject: input.assunto,
          body: input.corpo,
          cc: input.cc,
          bcc: input.bcc,
          replyToMessageId: input.responderA,
        });
        return { enviado: id, para: input.para };
      },
      summarize: (input) => `Enviou e-mail para ${input.para.join(", ")}`,
    }),
  ];
}

/** Finds a label id by name, or null when the label does not exist. */
async function resolveLabel(
  email: string,
  name: string,
): Promise<string | null> {
  return GmailService.findLabelId(email, name);
}
