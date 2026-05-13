import { storageKeys } from '@/constants/storage-keys';
import { getStoredItem, setStoredItem } from '@/services/storage/local-storage';
import type { SyncStatus } from '@/types/common';

export type SyncQueueItem = {
  id: string;
  entity: 'meal-log' | 'hydration' | 'avatar-state';
  operation: 'create' | 'update' | 'delete';
  payload: unknown;
  status: SyncStatus;
  createdAt: string;
};

export async function enqueueSyncItem(item: Omit<SyncQueueItem, 'status' | 'createdAt'>) {
  const queue = await getStoredItem<SyncQueueItem[]>(storageKeys.syncQueue, []);

  await setStoredItem(storageKeys.syncQueue, [
    ...queue,
    {
      ...item,
      status: 'queued',
      createdAt: new Date().toISOString(),
    },
  ]);
}

export async function getSyncQueue() {
  return getStoredItem<SyncQueueItem[]>(storageKeys.syncQueue, []);
}
