/**
 * FichYa Theme
 * Generado para NativeWind v4
 */

import { Platform } from 'react-native';

// ============================
// COLOR SCALES
// ============================

/**
 * 1st Color: Primary Orange (#E89851)
 * Extraído directamente del botón de Figma.
 */
export const first = {
  50:  '#FDF8F3',
  100: '#FAEFE3',
  200: '#F5DAC0',
  300: '#EFBD95',
  400: '#EBAB74',
  500: '#E89851', // <-- Color exacto de Figma
  600: '#D97A2E',
  700: '#B65D20',
  800: '#924A1D',
  900: '#753E1A',
  950: '#401F0B',
};

// Puedes rellenar el second, third, etc., según tus necesidades
export const second = first; 
export const error = { 500: '#EF4444' };

// ============================
// NEUTRALS & TYPOGRAPHY
// ============================

export const neutralsLight = {
  background: {
    base: '#FFFFFF',
    surface: '#F8FAFC',
    subtle: '#F1F5F9',
    elevated: '#FFFFFF',
  },
  text: {
    primary: '#0F172A', // typography-0 (Texto normal)
    secondary: '#475569', // typography-50
    muted: '#64748B', // typography-100
    inverse: '#FFFFFF', // typography-900 (Texto blanco para dentro del botón)
  },
  border: {
    subtle: '#F1F5F9',
    default: '#E2E8F0',
    strong: '#CBD5E1',
  }
};

export const neutralsDark = {
  background: {
    base: '#0F172A',
    surface: '#1E293B',
    subtle: '#334155',
    elevated: '#1E293B',
  },
  text: {
    primary: '#F8FAFC', // typography-0 (Blanco en modo oscuro)
    secondary: '#CBD5E1', 
    muted: '#94A3B8',
    inverse: '#0F172A', // typography-900 (Negro para dentro del botón)
  },
  border: {
    subtle: '#1E293B',
    default: '#334155',
    strong: '#475569',
  }
};