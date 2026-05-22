import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import { AvatarRing } from '@/components/avatar/avatar-ring';
import { IconButton } from '@/components/ui/icon-button';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { useHistoryDays, type DaySummary } from '@/hooks/use-history-days';
import { useTodayDate } from '@/hooks/use-today-date';
import { useTheme } from '@/theme/use-theme';

export default function HistoryList() {
  const router = useRouter();
  const { tokens } = useTheme();
  const today = useTodayDate();
  const days = useHistoryDays(7, today);

  return (
    <Screen>
      <View className="flex-row items-center pt-2">
        <IconButton
          label="Back"
          onPress={() => router.back()}
          icon={<ChevronLeft color={tokens.text} size={26} strokeWidth={2.5} />}
        />
        <View className="flex-1 items-center">
          <Text variant="heading">History</Text>
        </View>
        <View className="h-11 w-11" />
      </View>

      <View className="mt-2">
        <Text variant="label">Last 7 days</Text>
      </View>

      <View className="mt-4 gap-2">
        {days.map((day) => (
          <DayRow key={day.date} day={day} onPress={() => router.push(`/history/${day.date}`)} />
        ))}
      </View>
    </Screen>
  );
}

function DayRow({ day, onPress }: { day: DaySummary; onPress: () => void }) {
  const { tokens } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${day.dayLabel}, ${day.sublabel}`}
      style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}
      className="flex-row items-center gap-4 rounded-cozy bg-cloud p-4 shadow-card dark:bg-night"
    >
      <AvatarRing state={day.state} progress={day.progress} size={56} thickness={6} />
      <View className="flex-1">
        <Text variant="body" className="font-semibold">
          {day.dayLabel}
        </Text>
        <Text variant="label" className="mt-0.5">
          {day.sublabel}
        </Text>
      </View>
      <ChevronRight color={tokens.textMute} size={20} strokeWidth={2} />
    </Pressable>
  );
}
