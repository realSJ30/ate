import { daysAgo, parseDateKey, type DateKey } from '@/lib/dates';

type EntryWithDate = { date: DateKey };

/**
 * Counts consecutive days with at least one entry, ending at today.
 *
 * - If today has logs, the streak includes today.
 * - If today has no logs YET but yesterday did, returns the prior streak (grace period — today is provisional).
 * - If yesterday is also empty, returns 0.
 */
export function computeStreak(entries: EntryWithDate[], today: DateKey): number {
  if (entries.length === 0) return 0;

  const datesWithEntries = new Set(entries.map((e) => e.date));
  const todayDate = parseDateKey(today);

  let offset = 0;
  if (!datesWithEntries.has(daysAgo(0, todayDate))) {
    if (datesWithEntries.has(daysAgo(1, todayDate))) {
      offset = 1;
    } else {
      return 0;
    }
  }

  let streak = 0;
  while (datesWithEntries.has(daysAgo(offset, todayDate))) {
    streak += 1;
    offset += 1;
  }

  return streak;
}
