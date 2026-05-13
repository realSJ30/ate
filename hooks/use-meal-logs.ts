import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { listMealLogs, saveLocalMealLog } from '@/features/logging/services/meal-log-service';
import type { MealLogDraft } from '@/features/logging/types/meal-log';

const mealLogQueryKey = ['meal-logs'];

export function useMealLogs() {
  return useQuery({
    queryKey: mealLogQueryKey,
    queryFn: listMealLogs,
  });
}

export function useCreateMealLog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (draft: MealLogDraft) => saveLocalMealLog(draft),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: mealLogQueryKey });
    },
  });
}
