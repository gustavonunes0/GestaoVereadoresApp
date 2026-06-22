import { createContext, useContext, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { theme, type Theme } from '@/styles/theme';
import { useThemeStore } from '@/store/theme.store';

type ThemeContextValue = {
  theme: Theme;
  isDark: boolean;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme,
  isDark: false,
});

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const systemScheme = useColorScheme();
  const mode = useThemeStore((state) => state.mode);
  const isDark = mode === 'dark' || (mode === 'system' && systemScheme === 'dark');

  return (
    <ThemeContext.Provider value={{ theme, isDark }}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
