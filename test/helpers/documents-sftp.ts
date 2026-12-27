import { posix } from "node:path";

export interface Node {
  data?: Buffer; // a file when set, a directory otherwise
  link?: string;
  mode?: number;
}

/** In-memory SFTP server: enough of ssh2's callback API for the documents module. */
export function fakeRemote(initial: Record<string, Node>) {
  const fs = new Map<string, Node>(Object.entries(initial));
  const state = { disposed: 0, commands: [] as string[], stdout: "", fail: new Set<string>() };
  const missing = () => Object.assign(new Error("No such file"), { code: 2 });

  const follow = (path: string): string => {
    let current = "/";
    for (const part of posix.resolve(path).split("/").filter(Boolean)) {
      current = posix.join(current, part);
      const link = fs.get(current)?.link;
      if (link) current = follow(link);
    }
    return current;
  };
  const stats = (node: Node) => ({
    size: node.data?.length ?? 0,
    mode: node.mode ?? 0o100644,
    mtime: 0,
    isDirectory: () => !node.data && !node.link,
    isSymbolicLink: () => Boolean(node.link),
  });

  type Done = (error: unknown, value?: unknown) => void;
  const op = (name: string, done: Done, run: () => unknown) => {
    if (state.fail.has(name)) return done(new Error(`${name} failed`));
    try {
      done(null, run());
    } catch (error) {
      done(error);
    }
  };
  const get = (path: string) => {
    const node = fs.get(path);
    if (!node) throw missing();
    return node;
  };

  const sftp = {
    realpath: (path: string, done: Done) =>
      op("realpath", done, () => {
        const real = follow(path);
        get(real);
        return real;
      }),
    stat: (path: string, done: Done) => op("stat", done, () => stats(get(follow(path)))),
    lstat: (path: string, done: Done) => op("lstat", done, () => stats(get(path))),
    readdir: (path: string, done: Done) =>
      op("readdir", done, () =>
        [...fs]
          .filter(([key]) => key !== path && posix.dirname(key) === path)
          .map(([key, node]) => ({ filename: posix.basename(key), attrs: stats(node) })),
      ),
    open: (path: string, _flags: string, done: Done) => op("open", done, () => Buffer.from(path)),
    read: (handle: Buffer, buffer: Buffer, offset: number, length: number, position: number, done: Done) =>
      op("read", done, () => get(handle.toString()).data!.copy(buffer, offset, position, position + length)),
    writeFile: (path: string, data: Buffer, done: Done) => op("writeFile", done, () => void fs.set(path, { data })),
    chmod: (path: string, mode: number, done: Done) => op("chmod", done, () => void (get(path).mode = mode)),
    rename: (from: string, to: string, done: Done) =>
      op("rename", done, () => {
        fs.set(to, get(from));
        fs.delete(from);
      }),
    ext_openssh_rename: (from: string, to: string, done: Done) =>
      op("ext_openssh_rename", done, () => {
        fs.set(to, get(from));
        fs.delete(from);
      }),
    unlink: (path: string, done: Done) => op("unlink", done, () => void fs.delete(path)),
  };

  const ssh = {
    requestSFTP: async () => {
      if (state.fail.has("sftp")) throw new Error("sftp failed");
      return sftp;
    },
    execCommand: async (command: string) => {
      state.commands.push(command);
      if (state.fail.has("exec")) throw new Error("exec failed");
      return { stdout: state.stdout };
    },
    dispose: () => void state.disposed++,
  };

  return { fs, state, ssh };
}

export const sampleTree = (): Record<string, Node> => ({
  "/": {},
  "/srv": {},
  "/srv/docs": {},
  "/srv/docs/a.txt": { data: Buffer.from("hello world"), mode: 0o100600 },
  "/srv/docs/page.html": { data: Buffer.from("<script>") },
  "/srv/docs/empty.txt": { data: Buffer.alloc(0) },
  "/srv/docs/sub": {},
  "/srv/docs/sub/deep.pdf": { data: Buffer.from("%PDF") },
  "/srv/docs/.integra-upload-x": { data: Buffer.from("tmp") },
  "/srv/docs/escape": { link: "/etc/passwd" },
  "/srv/docs/alias": { link: "/srv/docs/a.txt" },
  "/etc": {},
  "/etc/passwd": { data: Buffer.from("root") },
});
