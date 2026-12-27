/**
 * A single `Range: bytes=…` header against a file of `size` bytes: null to send
 * the whole file (no or unsupported range), "unsatisfiable" for a 416.
 */
export function parseRange(range: string | null, size: number) {
  const match = range && /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!match || (!match[1] && !match[2])) return null;
  // "bytes=-500" is the last 500 bytes
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (start >= size || start > end) return "unsatisfiable" as const;
  return { start, end };
}
