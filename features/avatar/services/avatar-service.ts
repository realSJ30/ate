import type { AvatarSignal, AvatarState } from '@/features/avatar/types/avatar';
import { defaultAvatarState } from '@/stores/avatar-store';

export function deriveAvatarPlaceholder(signals?: Partial<AvatarSignal>): AvatarState {
  return {
    ...defaultAvatarState,
    signals: {
      ...defaultAvatarState.signals,
      ...signals,
    },
  };
}
