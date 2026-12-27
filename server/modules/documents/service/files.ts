import { posix } from "node:path";

import { SpanKind, trace } from "@opentelemetry/api";
import type { NodeSSH } from "node-ssh";

import { withSpan } from "../../../instrumentation/withSpan";
import { parseRange } from "../../../shared/range";
import { openSsh } from "../../../shared/ssh";
import { MAX_DOCUMENT_BYTES, previewType, UPLOAD_PREFIX } from "../model";
import { assertFileName, documentRoots, DocumentsError, isInside } from "./paths";

const tracer = trace.getTracer("documents");

/** SFTP status code of a missing file. */
const NO_SUCH_FILE = 2;
const CHUNK_BYTES = 256 * 1024;

export interface Entry {
  path: string;
  kind: "file" | "folder";
}

// ssh2 ships no types: only what this module calls
type Done<T = void> = (error: unknown, value: T) => void;
interface Stats {
  size: number;
  mode: number;
  mtime: number;
  isDirectory(): boolean;
  isSymbolicLink(): boolean;
}
export interface Sftp {
  realpath(path: string, done: Done<string>): void;
  stat(path: string, done: Done<Stats>): void;
  lstat(path: string, done: Done<Stats>): void;
  readdir(path: string, done: Done<{ filename: string; attrs: Stats }[]>): void;
  open(path: string, flags: "r", done: Done<Buffer>): void;
  read(handle: Buffer, buffer: Buffer, offset: number, length: number, position: number, done: Done<number>): void;
  writeFile(path: string, data: Buffer, done: Done): void;
  chmod(path: string, mode: number, done: Done): void;
  rename(from: string, to: string, done: Done): void;
  ext_openssh_rename(from: string, to: string, done: Done): void;
  unlink(path: string, done: Done): void;
}

export interface Listing {
  name: string;
  path: string;
  kind: Entry["kind"];
  size?: number;
  modifiedAt?: string;
}

export interface Remote {
  ssh: NodeSSH;
  sftp: Sftp;
}

function call<T = void>(run: (done: (error: unknown, value?: T) => void) => void): Promise<T> {
  return new Promise((resolve, reject) =>
    run((error, value) => {
      if (!error) return resolve(value as T);
      const missing = (error as { code?: unknown }).code === NO_SUCH_FILE;
      reject(missing ? new DocumentsError(404, "Arquivo não encontrado no servidor") : error);
    }),
  );
}

const realpath = ({ sftp }: Remote, path: string) => call<string>((done) => sftp.realpath(path, done));
const stat = ({ sftp }: Remote, path: string) => call<Stats>((done) => sftp.stat(path, done));

async function connect(): Promise<Remote> {
  documentRoots(); // fail before connecting when the module is not configured
  const ssh = await openSsh();
  try {
    return { ssh, sftp: (await ssh.requestSFTP()) as unknown as Sftp };
  } catch (error) {
    ssh.dispose();
    throw error;
  }
}

/** Runs `work` on one SFTP session, traced. */
export function withRemote<T>(operation: string, work: (remote: Remote) => Promise<T>): Promise<T> {
  return withSpan(tracer, `documents.${operation}`, { kind: SpanKind.CLIENT }, async () => {
    const remote = await connect();
    try {
      return await work(remote);
    } finally {
      remote.ssh.dispose();
    }
  });
}

/** The real path (symlinks and `..` resolved), refused outside the allowed roots. */
export async function resolveAllowed(remote: Remote, path: string): Promise<string> {
  const real = await realpath(remote, path);
  for (const root of documentRoots()) {
    // a root that does not exist allows nothing
    const realRoot = await realpath(remote, root).catch(() => null);
    if (realRoot && isInside(real, realRoot)) return real;
  }
  throw new DocumentsError(403, "Caminho fora das pastas permitidas");
}

/** `relative` inside a reference (empty: the reference itself), never outside it. */
export async function resolveInEntry(remote: Remote, entry: Entry, relative = ""): Promise<string> {
  const base = await resolveAllowed(remote, entry.path);
  if (!relative) return base;
  const real = await resolveAllowed(remote, posix.join(base, relative));
  if (entry.kind !== "folder" || !isInside(real, base)) {
    throw new DocumentsError(403, "Caminho fora da referência");
  }
  return real;
}

export async function describePath(path: string) {
  return withRemote("stat", async (remote) => {
    const real = await resolveAllowed(remote, path);
    const kind: Entry["kind"] = (await stat(remote, real)).isDirectory() ? "folder" : "file";
    return { path: real, kind };
  });
}

async function readFolder(remote: Remote, folder: string) {
  const items = await call<{ filename: string; attrs: Stats }[]>((done) => remote.sftp.readdir(folder, done));
  return items
    .filter(({ filename, attrs }) => !filename.startsWith(UPLOAD_PREFIX) && !attrs.isSymbolicLink())
    .map(({ filename, attrs }) => ({
      name: filename,
      path: posix.join(folder, filename),
      kind: (attrs.isDirectory() ? "folder" : "file") as Entry["kind"],
      size: attrs.size,
      modifiedAt: new Date(attrs.mtime * 1000).toISOString(),
    }))
    .sort((a, b) => (a.kind === b.kind ? a.name.localeCompare(b.name) : a.kind === "folder" ? -1 : 1));
}

/** First level of a referenced folder. */
export function listEntry(entry: Entry) {
  return withRemote("list", async (remote) => readFolder(remote, await resolveInEntry(remote, entry)));
}

/** Path picker: the allowed roots, or the content of a folder inside them. */
export async function browse(path?: string): Promise<Listing[]> {
  if (!path) return documentRoots().map((root) => ({ name: root, path: root, kind: "folder" }));
  return withRemote("browse", async (remote) => readFolder(remote, await resolveAllowed(remote, path)));
}

/** Streams a file of a reference over SFTP, honouring `Range`. */
export async function serveDocument(
  entry: Entry,
  options: { relative?: string; download?: boolean; range: string | null },
): Promise<Response> {
  const remote = await connect();
  try {
    const path = await resolveInEntry(remote, entry, options.relative);
    const stats = await stat(remote, path);
    if (stats.isDirectory()) throw new DocumentsError(400, "Não é um arquivo");

    const name = posix.basename(path);
    const type = previewType(name);
    const inline = type && !options.download;
    const headers: Record<string, string> = {
      "content-type": type?.contentType ?? "application/octet-stream",
      "content-disposition": `${inline ? "inline" : "attachment"}; filename*=UTF-8''${encodeURIComponent(name)}`,
      "x-content-type-options": "nosniff",
      "cache-control": "private, no-store",
      "accept-ranges": "bytes",
    };

    const size = stats.size;
    const asked = parseRange(options.range, size);
    if (asked === "unsatisfiable") {
      remote.ssh.dispose();
      return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
    }
    const start = asked?.start ?? 0;
    const end = asked?.end ?? size - 1;
    headers["content-length"] = String(end - start + 1);
    if (asked) headers["content-range"] = `bytes ${start}-${end}/${size}`;

    const handle = await call<Buffer>((done) => remote.sftp.open(path, "r", done));
    let position = start;
    const body = new ReadableStream<Uint8Array>({
      // ponytail: one SFTP read per round trip; use parallel reads if downloads feel slow
      async pull(controller) {
        const length = Math.min(CHUNK_BYTES, end - position + 1);
        const buffer = Buffer.alloc(Math.max(0, length));
        const read =
          length > 0
            ? await new Promise<number>((resolve, reject) =>
                remote.sftp.read(handle, buffer, 0, length, position, (error, bytes) =>
                  error ? reject(error) : resolve(bytes),
                ),
              ).catch((error: unknown) => {
                remote.ssh.dispose();
                throw error;
              })
            : 0;
        if (read === 0) {
          remote.ssh.dispose();
          controller.close();
          return;
        }
        position += read;
        controller.enqueue(buffer.subarray(0, read));
      },
      cancel() {
        remote.ssh.dispose();
      },
    });
    return new Response(body, { status: asked ? 206 : 200, headers });
  } catch (error) {
    remote.ssh.dispose();
    throw error;
  }
}

/**
 * Writes an upload: a new file in a referenced folder, or the new content of a
 * referenced file. The data goes to a temporary first and is renamed over the
 * target, so an interrupted upload never corrupts the original.
 */
export function writeDocument(entry: Entry, data: Buffer, options: { name?: string; overwrite: boolean }) {
  if (data.length === 0) throw new DocumentsError(400, "Arquivo vazio");
  if (data.length > MAX_DOCUMENT_BYTES) throw new DocumentsError(413, "Arquivo maior que 50 MB");
  const name = entry.kind === "folder" ? assertFileName(options.name ?? "") : "";

  return withRemote("write", async (remote) => {
    const { sftp } = remote;
    let target = await resolveInEntry(remote, entry);
    if (name) target = posix.join(target, name);
    let existing = await call<Stats>((done) => sftp.lstat(target, done)).catch((error: unknown) => {
      if (error instanceof DocumentsError && error.status === 404) return null;
      throw error;
    });
    if (existing?.isSymbolicLink()) {
      target = await resolveInEntry(remote, entry, name);
      existing = await stat(remote, target);
    }
    if (existing?.isDirectory()) throw new DocumentsError(409, "Já existe uma pasta com esse nome");
    if (existing && !options.overwrite) throw new DocumentsError(409, "Já existe um arquivo com esse nome");

    const temporary = posix.join(posix.dirname(target), `${UPLOAD_PREFIX}${crypto.randomUUID()}`);
    try {
      await call((done) => sftp.writeFile(temporary, data, done));
      if (existing) {
        const mode = existing.mode & 0o7777;
        await call((done) => sftp.chmod(temporary, mode, done));
        await call((done) => sftp.ext_openssh_rename(temporary, target, done));
      } else {
        // plain rename refuses to overwrite a file created in the meantime
        await call((done) => sftp.rename(temporary, target, done));
      }
    } catch (error) {
      await call((done) => sftp.unlink(temporary, done)).catch(() => {});
      throw error;
    }
    return { name: posix.basename(target), size: data.length };
  });
}
