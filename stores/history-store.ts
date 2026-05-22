import { create } from 'zustand';
import type { AvatarState } from '@/components/avatar/avatar-ring';
import type { LogEntry } from '@/stores/today-log-store';

export type DaySummary = {
  date: string;
  dayLabel: string;
  logCount: number;
  target: number;
  state: AvatarState;
  progress: number;
  stateLabel: string;
  sublabel: string;
  entries: LogEntry[];
};

const TARGET = 3;

function entryAt(daysAgo: number, hour: number, minute: number, text: string): LogEntry {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, minute, 0, 0);
  return {
    id: `e-${d.getTime()}`,
    time: d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    timestamp: d.getTime(),
    text,
  };
}

function dateKey(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().slice(0, 10);
}

function dayLabel(daysAgo: number): string {
  if (daysAgo === 1) return 'Yesterday';
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  if (daysAgo < 7) return d.toLocaleDateString('en-US', { weekday: 'long' });
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function summary(daysAgo: number, entries: LogEntry[]): DaySummary {
  const logCount = entries.length;
  const progress = Math.min(1, logCount / TARGET);
  const state: AvatarState = logCount === 0 ? 'empty' : logCount >= TARGET ? 'on-track' : 'going';
  const stateLabel = state === 'empty' ? 'Empty' : state === 'on-track' ? 'On Track' : 'Going';
  const sublabel = logCount === 0 ? 'No logs that day' : `${logCount} of ${TARGET} logged`;
  return {
    date: dateKey(daysAgo),
    dayLabel: dayLabel(daysAgo),
    logCount,
    target: TARGET,
    state,
    progress,
    stateLabel,
    sublabel,
    entries: [...entries].sort((a, b) => b.timestamp - a.timestamp),
  };
}

const DAYS: DaySummary[] = [
  summary(1, [
    entryAt(1, 7, 30, 'Coffee and toast with avocado'),
    entryAt(1, 13, 0, 'Sandwich and apple'),
    entryAt(1, 19, 15, 'Grilled salmon with rice'),
  ]),
  summary(2, [
    entryAt(2, 8, 0, 'Yogurt with granola'),
    entryAt(2, 12, 45, 'Veggie burger and fries'),
    entryAt(2, 18, 30, 'Stir-fried tofu with greens'),
  ]),
  summary(3, [
    entryAt(3, 8, 30, 'Eggs and orange juice'),
    entryAt(3, 13, 30, 'Caesar salad with chicken'),
  ]),
  summary(4, [entryAt(4, 20, 0, 'Take-out pizza, late night')]),
  summary(5, [
    entryAt(5, 7, 15, 'Oatmeal with berries'),
    entryAt(5, 12, 30, 'Quinoa bowl with vegetables'),
    entryAt(5, 19, 30, 'Pasta with mushrooms'),
  ]),
  summary(6, []),
  summary(7, [
    entryAt(7, 8, 45, 'Toast with peanut butter'),
    entryAt(7, 13, 0, 'Burrito bowl'),
    entryAt(7, 18, 45, 'Chicken curry with naan'),
  ]),
];

type State = {
  days: DaySummary[];
  byDate: (date: string) => DaySummary | undefined;
};

export const useHistoryStore = create<State>(() => ({
  days: DAYS,
  byDate: (date) => DAYS.find((d) => d.date === date),
}));
