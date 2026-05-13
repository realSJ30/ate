export type InsightPersonality = 'supportive' | 'funny' | 'sarcastic' | 'strict' | 'coach';

export type Insight = {
  id: string;
  title: string;
  text: string;
  personality: InsightPersonality;
  createdAt: string;
};
