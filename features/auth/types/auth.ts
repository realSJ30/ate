export type AuthIntent = 'optional-sync' | 'backup-history';

export type AuthProfile = {
  id: string;
  email?: string;
  displayName?: string;
};
