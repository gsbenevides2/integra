const UNITS = ["B", "KB", "MB", "GB", "TB"];

export function bytes(value: number | string | null | undefined): string {
  let rest = Number(value ?? 0);
  let unit = 0;
  while (rest >= 1024 && unit < UNITS.length - 1) {
    rest /= 1024;
    unit++;
  }
  return `${rest.toFixed(rest < 10 && unit ? 1 : 0)} ${UNITS[unit]}`;
}

export function uptime(seconds: number): string {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return [days && `${days} d`, hours && `${hours} h`, `${minutes} min`].filter(Boolean).join(" ");
}

export function dateTime(milliseconds: number | null | undefined): string {
  return milliseconds ? new Date(milliseconds).toLocaleString("pt-BR") : "—";
}
