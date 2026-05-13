import { create } from 'zustand';
import type { AteSession } from '@/types/common';

type SessionState = {
  session: AteSession;
  setAuthenticatedSession: (userId: string, email?: string) => void;
  continueAsGuest: () => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  session: {
    mode: 'guest',
    localId: 'guest-local',
  },
  setAuthenticatedSession: (userId, email) =>
    set({
      session: {
        mode: 'authenticated',
        userId,
        email,
      },
    }),
  continueAsGuest: () =>
    set({
      session: {
        mode: 'guest',
        localId: 'guest-local',
      },
    }),
}));
