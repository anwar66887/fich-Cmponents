import React from 'react';
import { View } from 'react-native';
import { AppText } from './AppText';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'neutral' | 'primary';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  uppercase?: boolean;
  className?: string;
}

const variantClasses: Record<BadgeVariant, { container: string; text: string }> = {
  success: {
    container: 'bg-green-100 border border-green-300',
    text: 'text-green-700',
  },
  warning: {
    container: 'bg-amber-100 border border-amber-300',
    text: 'text-amber-700',
  },
  danger: {
    container: 'bg-red-100 border border-red-300',
    text: 'text-red-600',
  },
  neutral: {
    container: 'bg-slate-100 border border-slate-300',
    text: 'text-slate-600',
  },
  primary: {
    container: 'bg-1st-100 border border-1st-300',
    text: 'text-1st-700',
  },
};

export function Badge({
  label,
  variant = 'neutral',
  uppercase = false,
  className = '',
}: BadgeProps) {
  const { container, text } = variantClasses[variant];

  return (
    <View
      className={`
        self-start
        px-3 py-1
        rounded-full
        ${container}
        ${className}
      `}
    >
      <AppText
        variant="caption"
        className={`font-semibold tracking-wide ${text} ${uppercase ? 'uppercase' : ''}`}
      >
        {label}
      </AppText>
    </View>
  );
}