import { useAvatarStore } from '@/stores/avatar-store';

export function useAvatar() {
  return useAvatarStore((state) => state.avatar);
}
