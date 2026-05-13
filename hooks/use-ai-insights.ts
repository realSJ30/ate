import { useQuery } from '@tanstack/react-query';
import { generateInsightPlaceholder } from '@/services/ai/insight-engine';
import type { InsightPersonality } from '@/features/insights/types/insight';

export function useDailyInsight(personality: InsightPersonality = 'supportive') {
  const date = new Date().toISOString().slice(0, 10);

  return useQuery({
    queryKey: ['daily-insight', date, personality],
    queryFn: () => generateInsightPlaceholder({ date, personality }),
  });
}
