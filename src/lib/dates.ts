export function parseDay(s: string): Date {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    throw new Error(`Invalid date format: ${s}. Expected YYYY-MM-DD.`);
  }
  const date = new Date(`${s}T00:00:00.000Z`);
  if (isNaN(date.getTime())) {
    throw new Error(`Invalid date: ${s}`);
  }
  return date;
}

export function fmtDay(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function todayIST(): string {
  return new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
}
