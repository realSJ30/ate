export type StatTrend = 'up' | 'down' | 'steady';

export type CasualStat = {
  id: string;
  label: string;
  value: string;
  trend: StatTrend;
  tone: 'warm' | 'fresh' | 'soft' | 'bright';
};
