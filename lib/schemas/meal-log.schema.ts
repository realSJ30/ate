import { z } from 'zod';

export const mealLogDraftSchema = z.object({
  text: z.string().trim().min(1, 'Tell Ate what you had.'),
  eatenAt: z.string().datetime().optional(),
  attachments: z
    .array(
      z.object({
        id: z.string(),
        type: z.enum(['image', 'voice']),
        uri: z.string().optional(),
      }),
    )
    .optional(),
});

export type MealLogDraftInput = z.infer<typeof mealLogDraftSchema>;
