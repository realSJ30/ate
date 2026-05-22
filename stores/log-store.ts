import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { todayDate, type DateKey } from '@/lib/dates';
import { mmkvStorage } from '@/services/storage/persist';

export type LogEntry = {
  id: string;
  date: DateKey;
  time: string;
  timestamp: number;
  text: string;
};

type State = {
  entries: LogEntry[];
  addEntry: (text: string) => void;
  removeEntry: (id: string) => void;
  clear: () => void;
};

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export const useLogStore = create<State>()(
  persist(
    (set) => ({
      entries: [],
      addEntry: (text) =>
        set((s) => {
          const now = new Date();
          const next: LogEntry = {
            id: `e-${now.getTime()}`,
            date: todayDate(now),
            time: formatTime(now),
            timestamp: now.getTime(),
            text: text.trim(),
          };
          return { entries: [next, ...s.entries] };
        }),
      removeEntry: (id) => set((s) => ({ entries: s.entries.filter((e) => e.id !== id) })),
      clear: () => set({ entries: [] }),
    }),
    {
      name: 'ate-log-store',
      storage: createJSONStorage(() => mmkvStorage),
      version: 1,
      migrate: (state) => state,
    },
  ),
);
