import { useRouter } from 'expo-router';
import { User } from 'lucide-react-native';
import { useState } from 'react';
import { TextInput, View } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import { Button } from '@/components/ui/button';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { colors } from '@/theme/tokens';

export default function OnboardingScreen() {
  const router = useRouter();
  const [name, setName] = useState('');

  const handleStart = () => {
    const trimmed = name.trim();
    router.replace(trimmed ? `/home?name=${encodeURIComponent(trimmed)}` : '/home');
  };

  const handleGuest = () => router.replace('/home');

  return (
    <Screen scroll={false}>
      <View className="flex-1 justify-center">
        <View className="items-center">
          <ConcentricRings />
        </View>

        <View className="mt-10 items-center gap-3">
          <View className="flex-row items-baseline gap-2">
            <Text variant="display">Welcome to</Text>
            <Text variant="display" className="text-indigo">
              Ate
            </Text>
          </View>
          <Text variant="label" className="text-center leading-5">
            Your simple meal{'\n'}awareness companion
          </Text>
        </View>

        <View className="mt-12 gap-3">
          <Text variant="label">What should we call you?</Text>
          <View className="flex-row items-center gap-3 rounded-cozy border border-hairline bg-cloud px-4">
            <User color={colors.slateMute} size={20} strokeWidth={2} />
            <TextInput
              className="flex-1 py-3.5 text-base text-slate"
              placeholder="Enter your name"
              placeholderTextColor={colors.slateMute}
              value={name}
              onChangeText={setName}
              returnKeyType="done"
              onSubmitEditing={handleStart}
              autoCapitalize="words"
            />
          </View>
        </View>

        <View className="mt-8 gap-2">
          <Button label="Get Started" onPress={handleStart} />
          <Button label="Continue as Guest" variant="ghost" onPress={handleGuest} />
        </View>
      </View>
    </Screen>
  );
}

function ConcentricRings() {
  const size = 220;
  const center = size / 2;
  return (
    <Svg width={size} height={size}>
      <Defs>
        <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor={colors.indigo} stopOpacity="0.45" />
          <Stop offset="60%" stopColor={colors.indigo} stopOpacity="0.18" />
          <Stop offset="100%" stopColor={colors.indigo} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Circle cx={center} cy={center} r={42} fill="url(#glow)" />
      <Circle
        cx={center}
        cy={center}
        r={60}
        stroke={colors.indigo}
        strokeWidth={3}
        fill="none"
        strokeDasharray="80 40"
        strokeLinecap="round"
        opacity={0.45}
      />
      <Circle
        cx={center}
        cy={center}
        r={82}
        stroke={colors.indigo}
        strokeWidth={3}
        fill="none"
        strokeDasharray="110 60"
        strokeLinecap="round"
        opacity={0.32}
      />
      <Circle
        cx={center}
        cy={center}
        r={104}
        stroke={colors.indigo}
        strokeWidth={2}
        fill="none"
        strokeDasharray="50 30"
        strokeLinecap="round"
        opacity={0.22}
      />
    </Svg>
  );
}
