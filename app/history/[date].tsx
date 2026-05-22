import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Utensils } from 'lucide-react-native';
import { View } from 'react-native';
import { Avatar } from '@/components/avatar/avatar';
import { LogRow } from '@/components/log/log-row';
import { IconButton } from '@/components/ui/icon-button';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { useDay } from '@/hooks/use-history-days';
import { useTodayDate } from '@/hooks/use-today-date';
import { useTheme } from '@/theme/use-theme';

export default function DayDetail() {
  const router = useRouter();
  const { date } = useLocalSearchParams<{ date: string }>();
  const today = useTodayDate();
  const day = useDay(date ?? '', today);

  if (!date || !day) {
    return (
      <Screen>
        <Header onBack={() => router.back()} title="Not found" />
        <View className="mt-12 items-center gap-2 px-6">
          <Text variant="display" className="text-center">
            Day not found
          </Text>
          <Text variant="label" className="text-center">
            We couldn&apos;t find logs for {date ?? 'this date'}.
          </Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <Header onBack={() => router.back()} title={day.dayLabel} />

      <View className="mt-6 items-center">
        <Avatar
          state={day.state}
          progress={day.progress}
          label={day.stateLabel}
          sublabel={day.sublabel}
          size={200}
          thickness={12}
        />
      </View>

      <View className="mt-10 gap-3">
        <Text variant="eyebrow">Logs</Text>
        {day.entries.length === 0 ? (
          <EmptyDay />
        ) : (
          <View className="gap-2">
            {day.entries.map((entry) => (
              <LogRow key={entry.id} log={entry} />
            ))}
          </View>
        )}
      </View>
    </Screen>
  );
}

function Header({ onBack, title }: { onBack: () => void; title: string }) {
  const { tokens } = useTheme();
  return (
    <View className="flex-row items-center pt-2">
      <IconButton
        label="Back"
        onPress={onBack}
        icon={<ChevronLeft color={tokens.text} size={26} strokeWidth={2.5} />}
      />
      <View className="flex-1 items-center">
        <Text variant="heading">{title}</Text>
      </View>
      <View className="h-11 w-11" />
    </View>
  );
}

function EmptyDay() {
  const { tokens } = useTheme();
  return (
    <View className="items-center gap-3 rounded-cozy bg-cloud p-8 shadow-card dark:bg-night">
      <Utensils color={tokens.textMute} size={32} strokeWidth={1.8} />
      <Text variant="label" className="text-center">
        No logs on this day.{'\n'}A streak gap.
      </Text>
    </View>
  );
}
