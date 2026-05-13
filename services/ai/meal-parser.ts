import type { MealLogDraft } from '@/features/logging/types/meal-log';

export type ParsedMealPreview = {
  rawText: string;
  possibleTags: string[];
  confidence: 'placeholder';
};

export async function previewMealParse(draft: MealLogDraft): Promise<ParsedMealPreview> {
  return {
    rawText: draft.text,
    possibleTags: [],
    confidence: 'placeholder',
  };
}
