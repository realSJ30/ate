import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from '@/theme/use-theme';

export type AvatarState = 'empty' | 'going' | 'on-track';

type Props = {
  state: AvatarState;
  progress: number;
  size?: number;
  thickness?: number;
};

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export function AvatarRing({ state, progress, size = 260, thickness = 14 }: Props) {
  const { tokens } = useTheme();
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const safeProgress = Math.max(0, Math.min(1, progress));
  const center = size / 2;

  const animatedProgress = useSharedValue(safeProgress);

  useEffect(() => {
    animatedProgress.value = withTiming(safeProgress, { duration: 600 });
  }, [safeProgress, animatedProgress]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - animatedProgress.value),
  }));

  const trackColor = tokens.primarySoft;
  const arcColor = state === 'on-track' ? tokens.good : tokens.primary;

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={trackColor}
          strokeWidth={thickness}
          fill="none"
        />
        <AnimatedCircle
          cx={center}
          cy={center}
          r={radius}
          stroke={arcColor}
          strokeWidth={thickness}
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          animatedProps={animatedProps}
          strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`}
        />
      </Svg>
    </View>
  );
}
