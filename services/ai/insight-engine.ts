import type { InsightPersonality } from '@/features/insights/types/insight';

export type InsightRequest = {
  personality: InsightPersonality;
  date: string;
};

export async function generateInsightPlaceholder(request: InsightRequest) {
  return {
    id: `insight-${request.date}`,
    text: 'Tiny pattern spotted. We will make this smarter when AI parsing lands.',
    personality: request.personality,
    createdAt: new Date().toISOString(),
  };
}
