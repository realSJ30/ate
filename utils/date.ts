export function formatShortDate(value: string | Date) {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
  }).format(new Date(value));
}

export function toIsoNow() {
  return new Date().toISOString();
}
