import { create } from 'zustand';

export type LogEntry = {
  id: string;
  time: string;
  timestamp: number;
  text: string;
};

type State = {
  entries: LogEntry[];
  addEntry: (text: string) => void;
  clear: () => void;
};

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

function seedAt(hour: number, minute: number, text: string): LogEntry {
  const d = new Date();
  d.setHours(hour, minute, 0, 0);
  return {
    id: `seed-${hour}-${minute}`,
    time: formatTime(d),
    timestamp: d.getTime(),
    text,
  };
}

const SEED: LogEntry[] = [
  seedAt(12, 30, 'Chicken salad and sparkling water'),
  seedAt(8, 42, 'Oatmeal with banana and honey'),
];

export const useTodayLogStore = create<State>((set) => ({
  entries: SEED,
  addEntry: (text) =>
    set((s) => {
      const now = new Date();
      const next: LogEntry = {
        id: `e-${now.getTime()}`,
        time: formatTime(now),
        timestamp: now.getTime(),
        text: text.trim(),
      };
      return { entries: [next, ...s.entries] };
    }),
  clear: () => set({ entries: [] }),
}));
