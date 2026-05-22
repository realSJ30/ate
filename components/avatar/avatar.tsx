import { View } from 'react-native';
import { AvatarRing, type AvatarState } from '@/components/avatar/avatar-ring';
import { Text } from '@/components/ui/text';

export type { AvatarState };

type Props = {
  state: AvatarState;
  progress: number;
  label: string;
  sublabel?: string;
  size?: number;
  thickness?: number;
};

export function Avatar({ state, progress, label, sublabel, size = 260, thickness = 14 }: Props) {
  const labelColorClass =
    state === 'empty'
      ? 'text-slate-mute dark:text-slate-fog'
      : state === 'on-track'
        ? 'text-mint-fresh dark:text-mint-glow'
        : 'text-indigo dark:text-indigo-bright';

  const labelSizeClass = size < 220 ? 'text-4xl' : 'text-5xl';

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={
        sublabel ? `Today's balance: ${label}. ${sublabel}` : `Today's balance: ${label}`
      }
      style={{ width: size, height: size }}
      className="items-center justify-center"
    >
      <AvatarRing state={state} progress={progress} size={size} thickness={thickness} />
      <View className="absolute items-center px-6">
        <Text variant="eyebrow">Today&apos;s balance</Text>
        <Text className={`mt-2 font-bold ${labelSizeClass} ${labelColorClass}`}>{label}</Text>
        {sublabel ? (
          <Text variant="label" className="mt-2 text-center">
            {sublabel}
          </Text>
        ) : null}
      </View>
    </View>
  );
}
