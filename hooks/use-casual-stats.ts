import { useQuery } from '@tanstack/react-query';
import { getCasualStats } from '@/features/stats/services/stats-service';

export function useCasualStats() {
  return useQuery({
    queryKey: ['casual-stats'],
    queryFn: getCasualStats,
  });
}
