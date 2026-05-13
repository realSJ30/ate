import { Text as RNText, TextProps } from 'react-native';

type Variant = 'display' | 'heading' | 'body' | 'label';

type Props = TextProps & {
  variant?: Variant;
};

const variantClasses: Record<Variant, string> = {
  display: 'text-3xl font-bold text-slate',
  heading: 'text-xl font-bold text-slate',
  body: 'text-base text-slate',
  label: 'text-sm text-slate-soft',
};

export function Text({ variant = 'body', className = '', ...props }: Props) {
  return <RNText className={`${variantClasses[variant]} ${className}`} {...props} />;
}
