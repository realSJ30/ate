import type { ReactNode } from 'react';
import { Pressable, type PressableProps } from 'react-native';

type Props = Omit<PressableProps, 'children'> & {
  icon: ReactNode;
  label: string;
};

export function IconButton({ icon, label, ...rest }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      className="h-11 w-11 items-center justify-center"
      style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
      {...rest}
    >
      {icon}
    </Pressable>
  );
}
