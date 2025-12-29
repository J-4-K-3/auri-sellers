import React, { createContext, useContext, useMemo, useEffect } from 'react';
import { themeModeMap } from './tokens';

const ThemeContext = createContext(themeModeMap.dark);

export const ThemeProvider = ({ children }) => {
  // For now, hardcoded to dark theme - can be made dynamic later
  const theme = useMemo(() => themeModeMap.dark, []);

  useEffect(() => {
    // Set CSS custom properties for the theme
    Object.entries(theme).forEach(([key, value]) => {
      document.documentElement.style.setProperty(`--theme-${key}`, value);
    });
  }, [theme]);

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
};

export const useAppTheme = () => useContext(ThemeContext);