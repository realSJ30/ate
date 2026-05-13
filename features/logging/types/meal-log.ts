import type { SyncStatus } from '@/types/common';

export type MealAttachment = {
  id: string;
  type: 'image' | 'voice';
  uri?: string;
};

export type MealLogDraft = {
  text: string;
  eatenAt?: string;
  attachments?: MealAttachment[];
};

export type MealLog = {
  id: string;
  text: string;
  eatenAt: string;
  createdAt: string;
  tags: string[];
  mood?: 'happy' | 'neutral' | 'stressed' | 'tired';
  attachments: MealAttachment[];
  syncStatus: SyncStatus;
};
