// src/theme/ThemeContext.js
import React, { createContext, useContext, useEffect } from 'react';
import { useColorScheme } from 'nativewind';

// Importamos tus colores y la función inyectora desde theme.ts
import { colors, colorsDark, injectCssVars } from '../constants/theme';

const AppThemeContext = createContext();

export function AppThemeProvider({ children }) {
  // NativeWind detecta el modo oscuro del sistema automáticamente
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  // 1. Inyectamos las variables CSS en la web/app 
  useEffect(() => {
    if (injectCssVars) {
      injectCssVars(isDark);
    }
  }, [isDark]);

  // 2. Seleccionamos la paleta de colores activa
  const currentColors = isDark ? colorsDark : colors;

  // 3. Adaptamos tu tema para que el fondo y los headers de React Navigation coincidan
  const navigationTheme = {
    dark: isDark,
    colors: {
      primary: currentColors?.first?.[500] || '#00FF94',
      background: currentColors?.background?.base || (isDark ? '#090A0B' : '#FFFFFF'),
      card: currentColors?.background?.surface || (isDark ? '#17181A' : '#FFFFFF'),
      text: currentColors?.text?.primary || (isDark ? '#F9FAFB' : '#090A0B'),
      border: currentColors?.border?.default || (isDark ? '#282A2E' : '#E5E7EB'),
      notification: '#FF3B30',
    },
  };

  return (
    <AppThemeContext.Provider value={{ isDark, theme: { colors: currentColors }, navigationTheme }}>
      {children}
    </AppThemeContext.Provider>
  );
}

// Hook para usar en components.tsx y otras pantallas
export function useAppTheme() {
  return useContext(AppThemeContext);
}