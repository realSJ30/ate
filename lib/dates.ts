export type DateKey = string;

export function todayDate(now: Date = new Date()): DateKey {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function dateKeyFor(date: Date): DateKey {
  return todayDate(date);
}

export function daysAgo(n: number, base: Date = new Date()): DateKey {
  const d = new Date(base);
  d.setDate(d.getDate() - n);
  return todayDate(d);
}

export function parseDateKey(key: DateKey): Date {
  const [y, m, d] = key.split('-').map(Number);
  if (!y || !m || !d) {
    throw new Error(`Invalid date key: ${key}`);
  }
  return new Date(y, m - 1, d);
}

export function dayLabelFor(key: DateKey, today: DateKey = todayDate()): string {
  if (key === today) return 'Today';
  const oneDay = 24 * 60 * 60 * 1000;
  const diff = Math.round((parseDateKey(today).getTime() - parseDateKey(key).getTime()) / oneDay);
  if (diff === 1) return 'Yesterday';
  const d = parseDateKey(key);
  if (diff < 7) return d.toLocaleDateString('en-US', { weekday: 'long' });
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
