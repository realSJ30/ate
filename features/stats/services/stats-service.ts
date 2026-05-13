import type { CasualStat } from '@/features/stats/types/stat';

export async function getCasualStats(): Promise<CasualStat[]> {
  return [
    { id: 'hydration', label: 'Hydration', value: '2 cups', trend: 'steady', tone: 'fresh' },
    { id: 'sugar', label: 'Sugar trend', value: 'Soft watch', trend: 'up', tone: 'bright' },
    { id: 'fast-food', label: 'Fast food', value: '2x this week', trend: 'steady', tone: 'warm' },
    { id: 'skipped', label: 'Skipped meals', value: '1 maybe', trend: 'down', tone: 'soft' },
    { id: 'caffeine', label: 'Caffeine', value: 'Afternoon', trend: 'steady', tone: 'bright' },
    { id: 'schedule', label: 'Schedule', value: 'Pretty normal', trend: 'steady', tone: 'fresh' },
  ];
}
