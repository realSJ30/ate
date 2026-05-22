import { useRouter } from 'expo-router';
import { Camera, Sparkles } from 'lucide-react-native';
import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useTodayLogStore } from '@/stores/today-log-store';
import { useTheme } from '@/theme/use-theme';

export function LogForm() {
  const router = useRouter();
  const { tokens } = useTheme();
  const [text, setText] = useState('');
  const addEntry = useTodayLogStore((s) => s.addEntry);

  const trimmed = text.trim();
  const canSave = trimmed.length > 0;

  const handleSave = () => {
    if (!canSave) return;
    addEntry(trimmed);
    router.back();
  };

  return (
    <View className="gap-4">
      <View className="rounded-cozy bg-cloud p-4 shadow-card dark:bg-night">
        <Text variant="eyebrow">What did you eat?</Text>
        <TextInput
          value={text}
          onChangeText={setText}
          multiline
          autoFocus
          placeholder="Two slices of pizza, some soda…"
          placeholderTextColor={tokens.textMute}
          style={{ minHeight: 96, color: tokens.text }}
          className="mt-3 text-base"
          textAlignVertical="top"
        />
      </View>

      <View className="flex-row items-center gap-3 rounded-cozy bg-indigo-soft p-4 dark:bg-indigo-veil">
        <Sparkles color={tokens.primary} size={18} strokeWidth={2} />
        <Text variant="label" className="flex-1">
          Apple Intelligence will read this on-device when parsing lands.
        </Text>
      </View>

      <Button
        label="Capture image"
        variant="outline"
        leadingIcon={<Camera color={tokens.text} size={18} strokeWidth={2} />}
        onPress={noop}
      />

      <Button label="Save log" onPress={handleSave} disabled={!canSave} />
    </View>
  );
}

const noop = () => {};
