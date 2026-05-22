import { useColorScheme } from 'react-native';
import { tokensFor, type Scheme, type SchemeTokens } from '@/theme/tokens';

export function useTheme(): { scheme: Scheme; tokens: SchemeTokens } {
  const systemScheme = useColorScheme();
  const scheme: Scheme = systemScheme === 'dark' ? 'dark' : 'light';
  return { scheme, tokens: tokensFor(scheme) };
}
