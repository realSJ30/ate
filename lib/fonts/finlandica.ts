import { Text, TextInput } from 'react-native';

type RNFontWeight =
  | 'normal'
  | 'bold'
  | '100'
  | '200'
  | '300'
  | '400'
  | '500'
  | '600'
  | '700'
  | '800'
  | '900';

const fontByWeight: Record<RNFontWeight, string> = {
  normal: 'Finlandica_400Regular',
  '100': 'Finlandica_400Regular',
  '200': 'Finlandica_400Regular',
  '300': 'Finlandica_400Regular',
  '400': 'Finlandica_400Regular',
  '500': 'Finlandica_500Medium',
  '600': 'Finlandica_600SemiBold',
  bold: 'Finlandica_700Bold',
  '700': 'Finlandica_700Bold',
  '800': 'Finlandica_700Bold',
  '900': 'Finlandica_700Bold',
};

let patched = false;

export function patchFinlandicaDefaults() {
  if (patched) return;
  patched = true;

  const textRender = (Text as unknown as { render: (...args: unknown[]) => unknown }).render;
  (Text as unknown as { render: (...args: unknown[]) => unknown }).render = function patched(
    ...args: unknown[]
  ) {
    const origin = textRender.call(this, ...args) as {
      props?: { style?: unknown };
      type?: unknown;
    };
    if (!origin || !origin.props) return origin;

    const flat: { fontFamily?: string; fontWeight?: RNFontWeight } = Object.assign(
      {},
      ...flattenStyle(origin.props.style),
    );

    if (flat.fontFamily) return origin;

    const weight = flat.fontWeight ?? '400';
    const family = fontByWeight[weight] ?? fontByWeight['400'];

    return {
      ...origin,
      props: {
        ...origin.props,
        style: [{ fontFamily: family }, origin.props.style],
      },
    };
  };

  const inputDefault = (TextInput as unknown as { defaultProps?: Record<string, unknown> })
    .defaultProps;
  (TextInput as unknown as { defaultProps: Record<string, unknown> }).defaultProps = {
    ...(inputDefault ?? {}),
    style: [{ fontFamily: 'Finlandica_400Regular' }, inputDefault?.style as unknown],
  };
}

function flattenStyle(style: unknown): Record<string, unknown>[] {
  if (!style) return [];
  if (Array.isArray(style)) return style.flatMap(flattenStyle);
  if (typeof style === 'object') return [style as Record<string, unknown>];
  return [];
}
