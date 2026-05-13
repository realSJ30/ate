import { useQuery } from '@tanstack/react-query';
import { listHydrationEntries } from '@/features/hydration/services/hydration-service';

export function useHydrationEntries() {
  return useQuery({
    queryKey: ['hydration'],
    queryFn: listHydrationEntries,
  });
}
