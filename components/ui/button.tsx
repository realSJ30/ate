import { Pressable, PressableProps, Text } from 'react-native';

type Variant = 'primary' | 'outline' | 'ghost';

type ButtonProps = PressableProps & {
  label: string;
  variant?: Variant;
};

const surfaceClasses: Record<Variant, string> = {
  primary: 'bg-indigo',
  outline: 'bg-transparent border border-hairline',
  ghost: 'bg-transparent',
};

const textClasses: Record<Variant, string> = {
  primary: 'text-cloud',
  outline: 'text-slate',
  ghost: 'text-indigo',
};

export function Button({ label, variant = 'primary', className = '', disabled, ...props }: ButtonProps) {
  return (
    <Pressable
      className={`min-h-12 items-center justify-center rounded-pill px-5 ${surfaceClasses[variant]} ${disabled ? 'opacity-40' : ''} ${className}`}
      disabled={disabled}
      {...props}
    >
      <Text className={`text-base font-semibold ${textClasses[variant]}`}>{label}</Text>
    </Pressable>
  );
}
