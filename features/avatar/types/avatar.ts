export type AvatarMood = 'cozy' | 'sparkly' | 'sleepy' | 'thirsty' | 'encouraging';

export type AvatarSignal = {
  hydration: 'low' | 'ok' | 'great';
  eatingConsistency: 'low' | 'steady' | 'great';
  junkFoodFrequency: 'low' | 'moderate' | 'high';
  lateNightEating: 'rare' | 'sometimes' | 'often';
  skippedMeals: 'rare' | 'sometimes' | 'often';
};

export type AvatarState = {
  mood: AvatarMood;
  expression: string;
  message: string;
  signals: AvatarSignal;
};
