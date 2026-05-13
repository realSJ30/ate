import { storageKeys } from '@/constants/storage-keys';
import { getStoredItem, setStoredItem } from '@/services/storage/local-storage';
import type { HydrationEntry } from '@/features/hydration/types/hydration';

export async function listHydrationEntries() {
  return getStoredItem<HydrationEntry[]>(storageKeys.hydration, []);
}

export async function saveHydrationEntry(entry: HydrationEntry) {
  const entries = await listHydrationEntries();
  await setStoredItem(storageKeys.hydration, [entry, ...entries]);
  return entry;
}
