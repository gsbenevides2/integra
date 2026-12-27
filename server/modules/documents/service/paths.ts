import { posix } from "node:path";

/** A failure with the HTTP status the route should answer. */
export class DocumentsError extends Error {
  constructor(
    readonly status: 400 | 403 | 404 | 409 | 413 | 503,
    message: string,
  ) {
    super(message);
  }
}

/**
 * The only folders of the SSH machine this module may touch. Without it the API
 * could read and write any file there (`~/.ssh` included), so it is required.
 */
export function documentRoots(value = process.env.DOCUMENTS_ROOTS): string[] {
  const roots = (value ?? "")
    .split(":")
    .filter((root) => root.startsWith("/"))
    .map((root) => posix.resolve(root));
  if (roots.length === 0) throw new DocumentsError(503, "DOCUMENTS_ROOTS não configurado");
  return roots;
}

export function isInside(path: string, base: string): boolean {
  return path === base || path.startsWith(base.endsWith("/") ? base : `${base}/`);
}

/** A bare file name: no directories, no control characters. */
export function assertFileName(name: string): string {
  // eslint-disable-next-line no-control-regex
  if (!name || name === "." || name === ".." || /[/\x00-\x1f]/.test(name)) {
    throw new DocumentsError(400, "Nome de arquivo inválido");
  }
  return name;
}

/** Quotes a value for a POSIX shell. */
export function shellQuote(value: string): string {
  return `'${value.replaceAll("'", `'\\''`)}'`;
}
