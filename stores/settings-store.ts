import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { mmkvStorage } from '@/services/storage/persist';

type State = {
  dailyTarget: number;
  hasOnboarded: boolean;
  setDailyTarget: (target: number) => void;
  setHasOnboarded: (value: boolean) => void;
};

export const useSettingsStore = create<State>()(
  persist(
    (set) => ({
      dailyTarget: 3,
      hasOnboarded: false,
      setDailyTarget: (dailyTarget) => set({ dailyTarget }),
      setHasOnboarded: (hasOnboarded) => set({ hasOnboarded }),
    }),
    {
      name: 'ate-settings',
      storage: createJSONStorage(() => mmkvStorage),
      version: 1,
      migrate: (state) => state,
    },
  ),
);
