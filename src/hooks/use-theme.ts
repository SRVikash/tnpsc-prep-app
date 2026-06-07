/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useApp } from '@/hooks/AppContext';

export function useTheme() {
  try {
    const { themeMode } = useApp();
    return Colors[themeMode];
  } catch (e) {
    const scheme = useColorScheme();
    const theme = scheme === 'unspecified' ? 'light' : scheme;
    return Colors[theme === 'dark' ? 'dark' : 'light'];
  }
}
