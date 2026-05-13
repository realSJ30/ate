import { create } from 'zustand';
import type { AvatarState } from '@/features/avatar/types/avatar';

type AvatarStore = {
  avatar: AvatarState;
  updateAvatar: (avatar: Partial<AvatarState>) => void;
};

export const defaultAvatarState: AvatarState = {
  mood: 'cozy',
  expression: ':)',
  message: 'I am here for small, honest food notes. No guilt trips.',
  signals: {
    hydration: 'ok',
    eatingConsistency: 'steady',
    junkFoodFrequency: 'moderate',
    lateNightEating: 'sometimes',
    skippedMeals: 'rare',
  },
};

export const useAvatarStore = create<AvatarStore>((set) => ({
  avatar: defaultAvatarState,
  updateAvatar: (avatar) =>
    set((state) => ({
      avatar: {
        ...state.avatar,
        ...avatar,
      },
    })),
}));
