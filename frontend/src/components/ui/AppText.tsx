import React from 'react';
import { Text, TextProps } from 'react-native';

interface AppTextProps extends TextProps {
  // Variantes de tamaño/peso
  variant?: 'displayXL' | 'titleLG' | 'titleMD' | 'body' | 'bodySM' | 'caption' | 'button';
  // Tonos de color
  tone?: 'default' | 'muted' | 'inverse' | 'primary' | 'danger';
}

export function AppText({ 
  variant = 'body', 
  tone = 'default', 
  className = '', 
  children, 
  ...props 
}: AppTextProps) {
  
  // 1. Mapeo de Variantes (Tamaño y Peso)
  const variantClasses = {
    displayXL: 'text-4xl font-bold',
    titleLG: 'text-2xl font-bold',
    titleMD: 'text-xl font-semibold',
    body: 'text-base font-normal',
    bodySM: 'text-sm font-normal',
    caption: 'text-xs font-medium',
    button: 'text-base font-semibold', // Perfecto para tu botón de Figma
  };

  // 2. Mapeo de Tonos (Colores)
  const toneClasses = {
    default: 'text-typography-0',      // Negro en claro, Blanco en oscuro
    muted: 'text-typography-100',      // Gris para textos secundarios
    inverse: 'text-typography-900',    // Blanco en claro, Negro en oscuro (Ideal para el botón naranja)
    primary: 'text-1st-500',           // Verde esmeralda o Naranja
    danger: 'text-error-500',          // Rojo
  };

  return (
    <Text 
      {...props} 
      // Juntamos la fuente base, la variante, el tono y cualquier clase extra que le pasemos
      className={`font-inter ${variantClasses[variant]} ${toneClasses[tone]} ${className}`}
    >
      {children}
    </Text>
  );
}