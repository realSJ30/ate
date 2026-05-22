import { View } from 'react-native';
import { Text } from '@/components/ui/text';
import type { LogEntry } from '@/stores/today-log-store';

export function LogRow({ log }: { log: LogEntry }) {
  return (
    <View className="flex-row items-center gap-3 rounded-cozy bg-cloud p-4 shadow-card dark:bg-night">
      <View className="rounded-md bg-indigo-soft px-2.5 py-1 dark:bg-indigo-veil">
        <Text className="text-xs font-semibold text-indigo-deep dark:text-indigo-bright">
          {log.time}
        </Text>
      </View>
      <Text variant="body" className="flex-1">
        {log.text}
      </Text>
    </View>
  );
}
