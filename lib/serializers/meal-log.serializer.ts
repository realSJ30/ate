import type { MealLog, MealLogDraft } from '@/features/logging/types/meal-log';
import { toIsoNow } from '@/utils/date';

export function createLocalMealLog(draft: MealLogDraft): MealLog {
  const now = toIsoNow();

  return {
    id: `local-${Date.now()}`,
    text: draft.text.trim(),
    eatenAt: draft.eatenAt ?? now,
    createdAt: now,
    tags: [],
    mood: undefined,
    attachments: draft.attachments ?? [],
    syncStatus: 'local',
  };
}
