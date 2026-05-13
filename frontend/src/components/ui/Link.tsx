import React from 'react';
import { Pressable } from 'react-native';
import { AppText } from './AppText';

type LinkTone = 'primary' | 'muted' | 'danger';

interface LinkProps {
  label: string;
  onPress: () => void;
  tone?: LinkTone;
  underline?: boolean;
  className?: string;
}

const toneClasses: Record<LinkTone, string> = {
  primary: 'text-1st-500',
  muted:   'text-typography-100',
  danger:  'text-error-500',
};

export function Link({
  label,
  onPress,
  tone = 'primary',
  underline = true,
  className = '',
}: LinkProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`active:opacity-50 self-start ${className}`}
    >
      <AppText
        variant="body"
        className={`
          ${toneClasses[tone]}
          ${underline ? 'underline underline-offset-2' : ''}
          font-medium
        `}
      >
        {label}
      </AppText>
    </Pressable>
  );
}