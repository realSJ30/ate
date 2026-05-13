export type SyncStatus = 'local' | 'queued' | 'syncing' | 'synced' | 'failed';

export type GuestSession = {
  mode: 'guest';
  localId: string;
};

export type AuthSession = {
  mode: 'authenticated';
  userId: string;
  email?: string;
};

export type AteSession = GuestSession | AuthSession;
