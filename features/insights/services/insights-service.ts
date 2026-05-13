import { generateInsightPlaceholder } from '@/services/ai/insight-engine';
import type { InsightPersonality } from '@/features/insights/types/insight';

export function getDailyReflection(personality: InsightPersonality) {
  return generateInsightPlaceholder({
    personality,
    date: new Date().toISOString().slice(0, 10),
  });
}
