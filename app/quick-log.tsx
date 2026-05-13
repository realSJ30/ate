import { useLocalSearchParams, useRouter } from 'expo-router';
import { Camera, X, XCircle } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { Button } from '@/components/ui/button';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { colors } from '@/theme/tokens';

type LogType = 'meal' | 'water';

export default function QuickLogScreen() {
  const router = useRouter();
  const { type: typeParam } = useLocalSearchParams<{ type?: string }>();
  const [type, setType] = useState<LogType>(typeParam === 'water' ? 'water' : 'meal');
  const [text, setText] = useState('2pc chickenjoy and coke');

  return (
    <Screen>
      <View className="flex-row items-center">
        <Pressable
          className="h-11 w-11 items-center justify-start"
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Close"
        >
          <X color={colors.slate} size={24} strokeWidth={2} />
        </Pressable>
        <View className="flex-1 items-center">
          <Text variant="heading">Quick Log</Text>
        </View>
        <View className="h-11 w-11" />
      </View>

      <View className="mt-6 flex-row rounded-pill bg-indigo-soft p-1.5">
        <SegmentTab label="Meal" active={type === 'meal'} onPress={() => setType('meal')} />
        <SegmentTab label="Water" active={type === 'water'} onPress={() => setType('water')} />
      </View>

      <View className="mt-6 rounded-cozy bg-cloud p-4 shadow-card">
        <View className="flex-row items-start gap-3">
          <TextInput
            className="min-h-32 flex-1 text-base text-slate"
            value={text}
            onChangeText={setText}
            placeholder={type === 'meal' ? '2pc chickenjoy and coke' : '1 cup of water'}
            placeholderTextColor={colors.slateMute}
            multiline
            textAlignVertical="top"
          />
          {text.length > 0 && (
            <Pressable
              onPress={() => setText('')}
              className="mt-1"
              accessibilityRole="button"
              accessibilityLabel="Clear text"
            >
              <XCircle color={colors.slateMute} size={20} strokeWidth={2} />
            </Pressable>
          )}
        </View>
      </View>

      <Pressable
        className="mt-4 flex-row items-center justify-center gap-3 rounded-cozy border border-hairline bg-cloud px-4 py-5"
        accessibilityRole="button"
      >
        <Camera color={colors.indigo} size={22} strokeWidth={2} />
        <Text variant="body" className="font-semibold text-slate">
          Capture Image
        </Text>
      </Pressable>

      <View className="mt-8">
        <Button label="Save Log" onPress={() => router.back()} />
      </View>
    </Screen>
  );
}

function SegmentTab({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      className={`flex-1 items-center justify-center rounded-pill py-3 ${active ? 'bg-indigo' : 'bg-transparent'}`}
      onPress={onPress}
      accessibilityRole="button"
    >
      <Text variant="body" className={`font-bold ${active ? 'text-cloud' : 'text-slate'}`}>
        {label}
      </Text>
    </Pressable>
  );
}
