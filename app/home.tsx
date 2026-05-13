import { useLocalSearchParams, useRouter } from 'expo-router';
import { Droplet, Menu, Utensils } from 'lucide-react-native';
import { Pressable, Text as RNText, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { colors } from '@/theme/tokens';

const PROGRESS = 0.78;

export default function HomeScreen() {
  const router = useRouter();
  const { name } = useLocalSearchParams<{ name?: string }>();
  const greetingName = name?.trim() || 'friend';

  return (
    <Screen scroll={false}>
      <View className="flex-row items-center justify-between">
        <RNText className="text-3xl font-bold text-indigo">Ate</RNText>
        <Pressable
          className="h-11 w-11 items-center justify-center"
          accessibilityRole="button"
          accessibilityLabel="Menu"
        >
          <Menu color={colors.slate} size={26} strokeWidth={2} />
        </Pressable>
      </View>

      <View className="mt-6">
        <Text variant="display">Good morning, {greetingName}</Text>
        <Text variant="label" className="mt-1">
          Small steps, big difference.
        </Text>
      </View>

      <View className="mt-10 items-center">
        <View className="relative items-center justify-center">
          <ProgressRing progress={PROGRESS} />
          <View className="absolute items-center">
            <Text variant="label" className="text-slate-soft">
              Today's Balance
            </Text>
            <RNText className="mt-1 text-5xl font-bold text-indigo">Good</RNText>
            <Text variant="label" className="mt-2">
              You're on track!
            </Text>
          </View>
        </View>
      </View>

      <View className="mt-12 flex-row justify-center gap-6">
        <ActionButton
          icon="utensils"
          label="Log Meal"
          variant="solid"
          onPress={() => router.push('/quick-log?type=meal')}
        />
        <ActionButton
          icon="droplet"
          label="Log Water"
          variant="soft"
          onPress={() => router.push('/quick-log?type=water')}
        />
      </View>
    </Screen>
  );
}

function ProgressRing({ progress }: { progress: number }) {
  const size = 260;
  const stroke = 14;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);
  const center = size / 2;

  return (
    <Svg width={size} height={size}>
      <Circle
        cx={center}
        cy={center}
        r={radius}
        stroke={colors.indigoSoft}
        strokeWidth={stroke}
        fill="none"
      />
      <Circle
        cx={center}
        cy={center}
        r={radius}
        stroke={colors.indigo}
        strokeWidth={stroke}
        fill="none"
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        transform={`rotate(-90 ${center} ${center})`}
      />
    </Svg>
  );
}

function ActionButton({
  icon,
  label,
  variant,
  onPress,
}: {
  icon: 'utensils' | 'droplet';
  label: string;
  variant: 'solid' | 'soft';
  onPress: () => void;
}) {
  const Icon = icon === 'utensils' ? Utensils : Droplet;
  const surface = variant === 'solid' ? 'bg-indigo' : 'bg-indigo-soft';
  const tint = variant === 'solid' ? colors.cloud : colors.indigo;

  return (
    <Pressable className="items-center gap-3" onPress={onPress} accessibilityRole="button">
      <View
        className={`h-20 w-20 items-center justify-center rounded-pill ${surface}`}
        style={{
          shadowColor: colors.indigo,
          shadowOpacity: variant === 'solid' ? 0.3 : 0.08,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 6 },
          elevation: variant === 'solid' ? 8 : 2,
        }}
      >
        <Icon color={tint} size={32} strokeWidth={2.2} />
      </View>
      <RNText className="text-base font-semibold text-slate">{label}</RNText>
    </Pressable>
  );
}
