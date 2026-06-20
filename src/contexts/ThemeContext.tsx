import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Theme = 'colorful' | 'blue' | 'red' | 'green';

interface ThemeColors {
  primary: string;
  primaryDark: string;
  secondary: string;
  accent: string;
  accent2: string;
}

const themeConfigs: Record<Theme, ThemeColors> = {
  colorful: {
    primary: '#048A81',
    primaryDark: '#037368',
    secondary: '#54C6EB',
    accent: '#8A89C0',
    accent2: '#CDA2AB',
  },
  blue: {
    primary: '#1E40AF',
    primaryDark: '#1E3A8A',
    secondary: '#3B82F6',
    accent: '#0EA5E9',
    accent2: '#06B6D4',
  },
  red: {
    primary: '#DC2626',
    primaryDark: '#B91C1C',
    secondary: '#F97316',
    accent: '#FB923C',
    accent2: '#FBBF24',
  },
  green: {
    primary: '#059669',
    primaryDark: '#047857',
    secondary: '#10B981',
    accent: '#22C55E',
    accent2: '#84CC16',
  },
};

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  colors: ThemeColors;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem('kartyar-theme');
    return (saved as Theme) || 'colorful';
  });

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem('kartyar-theme', newTheme);
  };

  useEffect(() => {
    // Update CSS variables when theme changes
    const colors = themeConfigs[theme];
    document.documentElement.style.setProperty('--color-primary', colors.primary);
    document.documentElement.style.setProperty('--color-primary-dark', colors.primaryDark);
    document.documentElement.style.setProperty('--color-secondary', colors.secondary);
    document.documentElement.style.setProperty('--color-accent', colors.accent);
    document.documentElement.style.setProperty('--color-accent2', colors.accent2);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, colors: themeConfigs[theme] }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}