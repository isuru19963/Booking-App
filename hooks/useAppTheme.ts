import { useColorScheme as useSystemScheme } from 'react-native';
import { darkColors, lightColors, type ThemeColors } from '@/constants/theme';
import { useThemeStore } from '@/store/themeStore';

export function useAppTheme(): { colors: ThemeColors; isDark: boolean; mode: string } {
  const system = useSystemScheme();
  const mode = useThemeStore((s) => s.mode);
  const isDark =
    mode === 'dark' || (mode === 'system' && system === 'dark');
  return {
    colors: isDark ? darkColors : lightColors,
    isDark,
    mode,
  };
}
