import { useMemo } from 'react';
import type { AvatarState } from '@/components/avatar/avatar-ring';
import { dayLabelFor, daysAgo, type DateKey } from '@/lib/dates';
import { useLogStore, type LogEntry } from '@/stores/log-store';
import { useSettingsStore } from '@/stores/settings-store';

export type DaySummary = {
  date: DateKey;
  dayLabel: string;
  logCount: number;
  target: number;
  state: AvatarState;
  progress: number;
  stateLabel: string;
  sublabel: string;
  entries: LogEntry[];
};

function deriveState(logCount: number, target: number): AvatarState {
  if (logCount <= 0) return 'empty';
  if (logCount >= target) return 'on-track';
  return 'going';
}

const STATE_LABELS: Record<AvatarState, string> = {
  empty: 'Empty',
  going: 'Going',
  'on-track': 'On Track',
};

export function useHistoryDays(daysBack: number = 7, today?: DateKey): DaySummary[] {
  const entries = useLogStore((s) => s.entries);
  const target = useSettingsStore((s) => s.dailyTarget);

  return useMemo(() => {
    const grouped = new Map<DateKey, LogEntry[]>();
    for (const entry of entries) {
      const bucket = grouped.get(entry.date);
      if (bucket) {
        bucket.push(entry);
      } else {
        grouped.set(entry.date, [entry]);
      }
    }

    const summaries: DaySummary[] = [];
    for (let n = 1; n <= daysBack; n++) {
      const key = daysAgo(n);
      const dayEntries = (grouped.get(key) ?? []).slice().sort((a, b) => b.timestamp - a.timestamp);
      const logCount = dayEntries.length;
      const state = deriveState(logCount, target);
      const progress = Math.min(1, logCount / target);
      const sublabel = logCount === 0 ? 'No logs that day' : `${logCount} of ${target} logged`;
      summaries.push({
        date: key,
        dayLabel: dayLabelFor(key, today),
        logCount,
        target,
        state,
        progress,
        stateLabel: STATE_LABELS[state],
        sublabel,
        entries: dayEntries,
      });
    }

    return summaries;
  }, [entries, target, daysBack, today]);
}

export function useDay(date: DateKey, today?: DateKey): DaySummary | undefined {
  const allEntries = useLogStore((s) => s.entries);
  const target = useSettingsStore((s) => s.dailyTarget);

  return useMemo(() => {
    const sorted = allEntries
      .filter((e) => e.date === date)
      .sort((a, b) => b.timestamp - a.timestamp);
    const logCount = sorted.length;
    if (logCount === 0) {
      const state = deriveState(0, target);
      return {
        date,
        dayLabel: dayLabelFor(date, today),
        logCount: 0,
        target,
        state,
        progress: 0,
        stateLabel: STATE_LABELS[state],
        sublabel: 'No logs that day',
        entries: [],
      };
    }
    const state = deriveState(logCount, target);
    return {
      date,
      dayLabel: dayLabelFor(date, today),
      logCount,
      target,
      state,
      progress: Math.min(1, logCount / target),
      stateLabel: STATE_LABELS[state],
      sublabel: `${logCount} of ${target} logged`,
      entries: sorted,
    };
  }, [allEntries, target, date, today]);
}
