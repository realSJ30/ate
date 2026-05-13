import { useQuery } from '@tanstack/react-query';
import { getCurrentAuthUser } from '@/features/auth/services/auth-service';

export function useAuthUser() {
  return useQuery({
    queryKey: ['auth-user'],
    queryFn: getCurrentAuthUser,
  });
}
