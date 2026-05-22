import type { ReactNode } from 'react';
import { Pressable, Text, View, type PressableProps } from 'react-native';

export type ButtonVariant = 'primary' | 'outline' | 'ghost';
export type ButtonSize = 'default' | 'compact';

const surface: Record<ButtonVariant, string> = {
  primary: 'bg-indigo dark:bg-indigo-bright',
  outline: 'border border-hairline dark:border-dusk',
  ghost: '',
};

const labelClass: Record<ButtonVariant, string> = {
  primary: 'text-cloud',
  outline: 'text-slate dark:text-snow',
  ghost: 'text-slate dark:text-snow',
};

const sizing: Record<ButtonSize, { wrap: string; label: string }> = {
  default: { wrap: 'min-h-12 px-5', label: 'text-base' },
  compact: { wrap: 'min-h-10 px-4', label: 'text-sm' },
};

type Props = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: ReactNode;
};

export function Button({
  label,
  variant = 'primary',
  size = 'default',
  leadingIcon,
  disabled,
  accessibilityLabel,
  ...rest
}: Props) {
  const sz = sizing[size];
  return (
    <Pressable
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: !!disabled }}
      className={`flex-row items-center justify-center rounded-cozy ${sz.wrap} ${surface[variant]} ${disabled ? 'opacity-50' : ''}`}
      style={({ pressed }) => ({
        opacity: !disabled && pressed ? 0.85 : undefined,
      })}
      {...rest}
    >
      {leadingIcon ? <View className="mr-2">{leadingIcon}</View> : null}
      <Text className={`font-semibold ${sz.label} ${labelClass[variant]}`}>{label}</Text>
    </Pressable>
  );
}
