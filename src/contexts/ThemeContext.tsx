'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Theme = 'default' | 'dark' | 'ocean' | 'sunset' | 'forest';

export type ThemeColors = {
  themeBg: string;
  themeSurface: string;
  themeBorder: string;
  themeText: string;
  themeMuted: string;
  themePrimary: string;
  themeHover: string;
};

interface ThemeContextType {
  theme: Theme;
  themeColors: ThemeColors;
  setTheme: (theme: Theme) => void;
  setColors: (colors: ThemeColors) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>('default');
  const [themeColors, setThemeColorsState] = useState<ThemeColors>({
    themeBg: '#D9EAFD',
    themeSurface: 'rgba(255, 255, 255, 0.8)',
    themeBorder: 'rgba(255, 255, 255, 0.2)',
    themeText: '#1a1a1a',
    themeMuted: '#666666',
    themePrimary: '#3b81fb',
    themeHover: 'rgba(255, 255, 255, 0.1)',
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') as Theme;
      if (savedTheme) {
        setThemeState(savedTheme);
      }
    }
  }, []);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', newTheme);
      document.documentElement.className = `theme-${newTheme}`;
    }
  };

  const setColors = (colors: ThemeColors) => {
    setThemeColorsState(colors);
  };

  return <ThemeContext.Provider value={{ theme, themeColors, setTheme, setColors }}>{children}</ThemeContext.Provider>;
};
