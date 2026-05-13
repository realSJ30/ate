import { storageKeys } from '@/constants/storage-keys';
import { createLocalMealLog } from '@/lib/serializers/meal-log.serializer';
import { getStoredItem, setStoredItem } from '@/services/storage/local-storage';
import type { MealLog, MealLogDraft } from '@/features/logging/types/meal-log';

export async function listMealLogs() {
  return getStoredItem<MealLog[]>(storageKeys.mealLogs, []);
}

export async function saveLocalMealLog(draft: MealLogDraft) {
  const logs = await listMealLogs();
  const nextLog = createLocalMealLog(draft);

  await setStoredItem(storageKeys.mealLogs, [nextLog, ...logs]);

  return nextLog;
}
