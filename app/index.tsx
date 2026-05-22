import { useRouter } from 'expo-router';
import { Flame, History as HistoryIcon, Plus, Utensils } from 'lucide-react-native';
import { useMemo } from 'react';
import { View } from 'react-native';
import { Avatar, type AvatarState } from '@/components/avatar/avatar';
import { LogRow } from '@/components/log/log-row';
import { Button } from '@/components/ui/button';
import { IconButton } from '@/components/ui/icon-button';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { useTodayDate } from '@/hooks/use-today-date';
import { dayLabelFor } from '@/lib/dates';
import { computeStreak } from '@/services/streak/compute-streak';
import { useLogStore } from '@/stores/log-store';
import { useSettingsStore } from '@/stores/settings-store';
import { useTheme } from '@/theme/use-theme';

function deriveState(logCount: number, target: number): AvatarState {
  if (logCount <= 0) return 'empty';
  if (logCount >= target) return 'on-track';
  return 'going';
}

const STATE_LABELS: Record<AvatarState, string> = {
  empty: 'Empty',
  going: 'Going',
  'on-track': 'On Track',
};

export default function Home() {
  const router = useRouter();
  const { tokens } = useTheme();
  const today = useTodayDate();
  const allEntries = useLogStore((s) => s.entries);
  const dailyTarget = useSettingsStore((s) => s.dailyTarget);

  const todayEntries = useMemo(
    () => allEntries.filter((e) => e.date === today),
    [allEntries, today],
  );
  const logCount = todayEntries.length;
  const state = deriveState(logCount, dailyTarget);
  const progress = Math.min(1, logCount / dailyTarget);
  const streak = useMemo(() => computeStreak(allEntries, today), [allEntries, today]);

  const dateLabel = useMemo(() => {
    return new Date(today).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
  }, [today]);

  return (
    <Screen>
      <View className="flex-row items-center justify-between pt-2">
        <Text variant="eyebrow">{dateLabel}</Text>
        <IconButton
          label="History"
          onPress={() => router.push('/history')}
          icon={<HistoryIcon color={tokens.text} size={22} strokeWidth={2} />}
        />
      </View>

      <View className="mt-2 flex-row items-center gap-3">
        <Text variant="display">{dayLabelFor(today, today)}</Text>
        {streak > 0 ? <StreakBadge days={streak} /> : null}
      </View>

      <View className="mt-6 items-center">
        <Avatar
          state={state}
          progress={progress}
          label={STATE_LABELS[state]}
          sublabel={`${logCount} of ${dailyTarget} logged today`}
          size={240}
        />
      </View>

      <View className="mt-8">
        <Button
          label="Log a meal"
          onPress={() => router.push('/log')}
          leadingIcon={<Plus color="#FFFFFF" size={18} strokeWidth={2.5} />}
        />
      </View>

      <View className="mt-10 gap-3">
        <Text variant="eyebrow">Today&apos;s logs</Text>
        {logCount === 0 ? (
          <EmptyLogs />
        ) : (
          <View className="gap-2">
            {todayEntries.map((log) => (
              <LogRow key={log.id} log={log} />
            ))}
          </View>
        )}
      </View>
    </Screen>
  );
}

function StreakBadge({ days }: { days: number }) {
  const { tokens } = useTheme();
  return (
    <View className="flex-row items-center gap-1.5 rounded-pill bg-indigo-soft px-3 py-1.5 dark:bg-indigo-veil">
      <Flame color={tokens.warn} size={14} strokeWidth={2.5} />
      <Text className="text-xs font-semibold text-slate dark:text-snow">{days}-day streak</Text>
    </View>
  );
}

function EmptyLogs() {
  const { tokens } = useTheme();
  return (
    <View className="items-center gap-3 rounded-cozy bg-cloud p-8 shadow-card dark:bg-night">
      <Utensils color={tokens.textMute} size={32} strokeWidth={1.8} />
      <Text variant="label" className="text-center">
        No logs yet today.{'\n'}Tap &ldquo;Log a meal&rdquo; to start.
      </Text>
    </View>
  );
}
