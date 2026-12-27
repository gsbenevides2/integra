import { type gmail_v1, google } from "googleapis";

import { GoogleAccountService } from "./accounts";

export interface EmailSummary {
  id: string;
  from: string;
  subject: string;
  isUnread: boolean;
}

export interface EmailLabel {
  id: string;
  name: string;
}

export interface SendInput {
  to: string[];
  subject: string;
  body: string;
  cc?: string[];
  bcc?: string[];
  /** Send as a reply, threading it under this message id. */
  replyToMessageId?: string;
}

/** RFC 2047-encodes a header value so accents survive non-ASCII subjects. */
function encodeHeader(value: string): string {
  // eslint-disable-next-line no-control-regex
  return /^[\x00-\x7F]*$/.test(value)
    ? value
    : `=?UTF-8?B?${Buffer.from(value, "utf-8").toString("base64")}?=`;
}

/** Builds a raw MIME message for `users.messages.send`. */
function buildRawMessage(input: SendInput, inReplyTo?: string): string {
  const headers = [
    `To: ${input.to.join(", ")}`,
    ...(input.cc?.length ? [`Cc: ${input.cc.join(", ")}`] : []),
    ...(input.bcc?.length ? [`Bcc: ${input.bcc.join(", ")}`] : []),
    `Subject: ${encodeHeader(input.subject)}`,
    ...(inReplyTo ? [`In-Reply-To: ${inReplyTo}`, `References: ${inReplyTo}`] : []),
    "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"',
  ];
  return `${headers.join("\r\n")}\r\n\r\n${input.body}`;
}

export interface EmailContent extends EmailSummary {
  body: string;
}

function findHeader(message: gmail_v1.Schema$Message, name: string): string {
  return message.payload?.headers?.find((h) => h.name === name)?.value ?? "";
}

function summarize(message: gmail_v1.Schema$Message): EmailSummary {
  return {
    id: message.id ?? "",
    from: findHeader(message, "From"),
    subject: findHeader(message, "Subject"),
    isUnread: message.labelIds?.includes("UNREAD") ?? false,
  };
}

export abstract class GmailService {
  protected constructor() {}

  static async search(
    email: string,
    query: string,
    maxResults = 500,
  ): Promise<EmailSummary[]> {
    const { authClient } = await GoogleAccountService.getClient(email);
    const gmail = google.gmail({ version: "v1", auth: authClient });
    const list = await gmail.users.messages.list({
      userId: "me",
      q: query,
      maxResults,
      includeSpamTrash: true,
    });
    const messages = await Promise.all(
      (list.data.messages ?? []).map(async (message) => {
        if (!message.id) return null;
        const detail = await gmail.users.messages.get({
          userId: "me",
          id: message.id,
          format: "metadata",
          metadataHeaders: ["From", "Subject"],
        });
        return detail.data;
      }),
    );
    return messages
      .filter((message): message is gmail_v1.Schema$Message => message !== null)
      .map(summarize);
  }

  static async getFull(
    email: string,
    messageId: string,
  ): Promise<EmailContent> {
    const { authClient } = await GoogleAccountService.getClient(email);
    const gmail = google.gmail({ version: "v1", auth: authClient });
    const { data } = await gmail.users.messages.get({
      userId: "me",
      id: messageId,
      format: "full",
    });

    let body = "";
    if (data.payload?.body?.data) {
      body = Buffer.from(data.payload.body.data, "base64").toString("utf-8");
    } else if (data.payload?.parts) {
      const textPart = data.payload.parts.find(
        (part) =>
          part.mimeType === "text/plain" || part.mimeType === "text/html",
      );
      if (textPart?.body?.data) {
        body = Buffer.from(textPart.body.data, "base64").toString("utf-8");
      }
    }

    return { ...summarize(data), body };
  }

  /** Every label (system and user) on the mailbox, for the model to pick ids. */
  static async listLabels(email: string): Promise<EmailLabel[]> {
    const { authClient } = await GoogleAccountService.getClient(email);
    const gmail = google.gmail({ version: "v1", auth: authClient });
    const { data } = await gmail.users.labels.list({ userId: "me" });
    return (data.labels ?? [])
      .filter((label) => Boolean(label.id))
      .map((label) => ({ id: label.id!, name: label.name ?? label.id! }));
  }

  /** Adds and/or removes labels on one message. */
  static async modifyLabels(
    email: string,
    messageId: string,
    add: string[],
    remove: string[],
  ): Promise<void> {
    const { authClient } = await GoogleAccountService.getClient(email);
    const gmail = google.gmail({ version: "v1", auth: authClient });
    await gmail.users.messages.modify({
      userId: "me",
      id: messageId,
      requestBody: { addLabelIds: add, removeLabelIds: remove },
    });
  }

  /** Marks one message read or unread. */
  static async setRead(
    email: string,
    messageId: string,
    read: boolean,
  ): Promise<void> {
    await GmailService.modifyLabels(
      email,
      messageId,
      read ? [] : ["UNREAD"],
      read ? ["UNREAD"] : [],
    );
  }

  /** Moves a message back to the inbox (undoing an archive). */
  static async moveToInbox(email: string, messageId: string): Promise<void> {
    await GmailService.modifyLabels(email, messageId, ["INBOX"], []);
  }

  /** Sends a message (or a threaded reply) and returns the new message id. */
  static async send(email: string, input: SendInput): Promise<string> {
    const { authClient } = await GoogleAccountService.getClient(email);
    const gmail = google.gmail({ version: "v1", auth: authClient });
    let threadId: string | undefined;
    let inReplyTo: string | undefined;
    if (input.replyToMessageId) {
      const { data } = await gmail.users.messages.get({
        userId: "me",
        id: input.replyToMessageId,
        format: "metadata",
        metadataHeaders: ["Message-ID"],
      });
      threadId = data.threadId ?? undefined;
      inReplyTo = findHeader(data, "Message-ID") || undefined;
    }
    const raw = buildRawMessage(input, inReplyTo);
    const { data } = await gmail.users.messages.send({
      userId: "me",
      requestBody: {
        raw: Buffer.from(raw, "utf-8").toString("base64url"),
        ...(threadId ? { threadId } : {}),
      },
    });
    return data.id ?? "";
  }

  static async findLabelId(
    email: string,
    name: string,
  ): Promise<string | null> {
    const { authClient } = await GoogleAccountService.getClient(email);
    const gmail = google.gmail({ version: "v1", auth: authClient });
    const { data } = await gmail.users.labels.list({ userId: "me" });
    return data.labels?.find((label) => label.name === name)?.id ?? null;
  }

  static async addLabel(
    email: string,
    messageId: string,
    labelId: string,
  ): Promise<void> {
    const { authClient } = await GoogleAccountService.getClient(email);
    const gmail = google.gmail({ version: "v1", auth: authClient });
    await gmail.users.messages.modify({
      userId: "me",
      id: messageId,
      requestBody: { addLabelIds: [labelId] },
    });
  }

  static async listPdfAttachments(
    email: string,
    messageId: string,
  ): Promise<{ subject: string; attachmentIds: string[] }> {
    const { authClient } = await GoogleAccountService.getClient(email);
    const gmail = google.gmail({ version: "v1", auth: authClient });
    const { data } = await gmail.users.messages.get({
      userId: "me",
      id: messageId,
    });
    const subject = findHeader(data, "Subject") || "Sem Assunto";
    const attachmentIds = (data.payload?.parts ?? [])
      .filter((part) => part.mimeType === "application/pdf")
      .map((part) => part.body?.attachmentId)
      .filter((id): id is string => Boolean(id));
    return { subject, attachmentIds };
  }

  /** Every file attached to a message, however deeply the MIME tree nests it. */
  static async listAttachments(email: string, messageId: string) {
    const { authClient } = await GoogleAccountService.getClient(email);
    const gmail = google.gmail({ version: "v1", auth: authClient });
    const { data } = await gmail.users.messages.get({ userId: "me", id: messageId });
    const attachments: { attachmentId: string; filename: string; size: number }[] = [];
    const walk = (part?: gmail_v1.Schema$MessagePart) => {
      if (part?.filename && part.body?.attachmentId) {
        attachments.push({ attachmentId: part.body.attachmentId, filename: part.filename, size: part.body.size ?? 0 });
      }
      part?.parts?.forEach(walk);
    };
    walk(data.payload);
    return {
      subject: findHeader(data, "Subject") || "Sem Assunto",
      date: data.internalDate ? new Date(Number(data.internalDate)).toISOString().slice(0, 10) : "",
      attachments,
    };
  }

  static async trash(email: string, messageId: string): Promise<void> {
    const { authClient } = await GoogleAccountService.getClient(email);
    const gmail = google.gmail({ version: "v1", auth: authClient });
    await gmail.users.messages.trash({
      userId: "me",
      id: messageId,
    });
  }

  static async batchDelete(email: string, messageIds: string[]): Promise<void> {
    const { authClient } = await GoogleAccountService.getClient(email);
    const gmail = google.gmail({ version: "v1", auth: authClient });
    await gmail.users.messages.batchDelete({
      userId: "me",
      requestBody: { ids: messageIds },
    });
  }

  static async getAttachment(
    email: string,
    messageId: string,
    attachmentId: string,
  ): Promise<Buffer> {
    const { authClient } = await GoogleAccountService.getClient(email);
    const gmail = google.gmail({ version: "v1", auth: authClient });
    const { data } = await gmail.users.messages.attachments.get({
      userId: "me",
      messageId,
      id: attachmentId,
    });
    if (!data.data) throw new Error("Attachment has no data");
    return Buffer.from(data.data, "base64url");
  }
}
