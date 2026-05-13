import { StyleSheet, Text, TextInput } from 'react-native';

let patched = false;

function pickLato(weight: unknown): string {
  const w = typeof weight === 'number' ? String(weight) : (weight ?? '');
  if (w === '900' || w === 'black') return 'Lato_900Black';
  if (w === '800' || w === '700' || w === 'bold' || w === '600' || w === 'semibold') {
    return 'Lato_700Bold';
  }
  if (w === '300' || w === 'light') return 'Lato_300Light';
  return 'Lato_400Regular';
}

export function patchLatoDefaults() {
  if (patched) return;
  patched = true;

  const TextAny = Text as unknown as {
    render?: (props: Record<string, unknown>, ref: unknown) => unknown;
  };
  const originalRender = TextAny.render;
  if (typeof originalRender === 'function') {
    TextAny.render = function patchedRender(props, ref) {
      const flat = StyleSheet.flatten(props.style as never) ?? {};
      const family = pickLato((flat as { fontWeight?: unknown }).fontWeight);
      const merged = [{ fontFamily: family }, props.style as never];
      return originalRender.call(this, { ...props, style: merged }, ref);
    };
  }

  const TIAny = TextInput as unknown as { defaultProps?: { style?: unknown } };
  TIAny.defaultProps = TIAny.defaultProps ?? {};
  TIAny.defaultProps.style = [{ fontFamily: 'Lato_400Regular' }, TIAny.defaultProps.style];
}
