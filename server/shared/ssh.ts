import safeEnvGet from "@server/safeEnvGet";

import { SpanKind, trace } from "@opentelemetry/api";
import { NodeSSH } from "node-ssh";

import { withSpan } from "../instrumentation/withSpan";

const tracer = trace.getTracer("shared");

/** A connected session to the default SSH host; the caller must `dispose()` it. */
export async function openSsh(): Promise<NodeSSH> {
  const ssh = new NodeSSH();
  try {
    await ssh.connect({
      host: safeEnvGet("SSH_DEFAULT_HOST"),
      port: Number(process.env.SSH_DEFAULT_PORT ?? "22"),
      username: safeEnvGet("SSH_DEFAULT_USERNAME"),
      privateKey: safeEnvGet("SSH_DEFAULT_PRIVATE_KEY"),
    });
  } catch (error) {
    ssh.dispose();
    throw error;
  }
  return ssh;
}

export interface SshOptions {
  /** Piped to the command. Never traced: it is where passwords travel. */
  stdin?: string;
  /** The output carries secrets or private data: trace it as REDACTED. */
  redact?: boolean;
}

export async function runSshCommand(
  command: string,
  attributes: Record<string, string> = {},
  { stdin, redact = false }: SshOptions = {},
): Promise<{ stdout: string; stderr: string }> {
  return withSpan(
    tracer,
    "ssh.exec",
    {
      kind: SpanKind.CLIENT,
      attributes: {
        "server.address": process.env.SSH_DEFAULT_HOST ?? "",
        ...attributes,
      },
    },
    async (span) => {
      const ssh = await openSsh();
      try {
        const result = await ssh.execCommand(
          command,
          stdin === undefined ? {} : { stdin },
        );
        span.setAttribute("ssh.command", command);
        if (stdin !== undefined) span.setAttribute("ssh.stdin", "REDACTED");
        span.setAttribute("ssh.stdout", redact ? "REDACTED" : result.stdout);
        span.setAttribute("ssh.stderr", result.stderr);
        span.setAttribute("process.exit.code", result.code ?? -1);
        if (result.code !== 0) {
          throw new Error(
            `SSH command exited with code ${result.code}: ${result.stderr}`,
          );
        }
        return { stdout: result.stdout, stderr: result.stderr };
      } finally {
        ssh.dispose();
      }
    },
  );
}

/** Writes `data` to `remotePath` over SFTP (no remote download, so no CDN/WAF in the way). */
export async function writeSshFile(
  remotePath: string,
  data: Buffer,
  attributes: Record<string, string> = {},
): Promise<void> {
  return withSpan(
    tracer,
    "ssh.write_file",
    {
      kind: SpanKind.CLIENT,
      attributes: {
        "server.address": process.env.SSH_DEFAULT_HOST ?? "",
        "ssh.dest_path": remotePath,
        "ssh.file.size": data.length,
        ...attributes,
      },
    },
    async () => {
      const ssh = await openSsh();
      try {
        await ssh.withSFTP(
          (sftp) =>
            new Promise<void>((resolve, reject) =>
              sftp.writeFile(remotePath, data, (err: Error | null) =>
                err ? reject(err) : resolve(),
              ),
            ),
        );
      } finally {
        ssh.dispose();
      }
    },
  );
}
