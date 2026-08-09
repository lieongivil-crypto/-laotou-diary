'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { ThemeKey, ThemeConfig } from '@/lib/types';
import { getTheme, themeToCSSVars } from '@/lib/themes';

interface ThemeContextValue {
  theme: ThemeConfig;
  themeKey: ThemeKey;
  setThemeKey: (key: ThemeKey) => void;
  isDark: boolean;
  toggleDark: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: getTheme('default'),
  themeKey: 'default',
  setThemeKey: () => {},
  isDark: false,
  toggleDark: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeKey, setThemeKey] = useState<ThemeKey>('default');
  const [isDark, setIsDark] = useState(false);

  const theme = getTheme(themeKey);

  // 暗黑模式
  useEffect(() => {
    const stored = localStorage.getItem('laotou-dark-mode');
    if (stored === 'true') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem('laotou-dark-mode', String(next));
    if (next) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // 注入主题 CSS 变量
  const cssVars = themeToCSSVars(theme);

  return (
    <ThemeContext.Provider value={{ theme, themeKey, setThemeKey, isDark, toggleDark }}>
      <div style={cssVars as React.CSSProperties} className="min-h-screen">
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
