import { Text as RNText, type TextProps } from 'react-native';

export type TextVariant = 'display' | 'heading' | 'body' | 'label' | 'eyebrow';

const variantClass: Record<TextVariant, string> = {
  display: 'text-3xl font-bold text-slate dark:text-snow',
  heading: 'text-xl font-bold text-slate dark:text-snow',
  body: 'text-base text-slate dark:text-snow',
  label: 'text-sm text-slate-soft dark:text-slate-mist',
  eyebrow: 'text-xs font-semibold uppercase tracking-wider text-slate-mute dark:text-slate-fog',
};

type Props = TextProps & {
  variant?: TextVariant;
  className?: string;
};

export function Text({ variant = 'body', className, ...rest }: Props) {
  return <RNText className={`${variantClass[variant]} ${className ?? ''}`} {...rest} />;
}
