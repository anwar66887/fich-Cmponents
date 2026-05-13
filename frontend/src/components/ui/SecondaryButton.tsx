import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from './AppText';

type ButtonSize = 'sm' | 'md' | 'lg';

interface SecondaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
}

const sizeClasses: Record<ButtonSize, { container: string; text: string }> = {
  sm: { container: 'h-10 px-4 rounded-lg',  text: 'text-sm'  },
  md: { container: 'h-12 px-6 rounded-xl',  text: 'text-base' },
  lg: { container: 'h-14 px-8 rounded-2xl', text: 'text-lg'  },
};

export function SecondaryButton({
  label,
  onPress,
  disabled = false,
  size = 'md',
  icon,
  iconPosition = 'right',
  className = '',
}: SecondaryButtonProps) {
  const { container, text } = sizeClasses[size];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`
        ${container}
        flex-row items-center justify-center gap-x-2
        bg-transparent
        border-2 border-1st-500
        active:opacity-70 active:scale-95
        ${disabled ? 'opacity-40' : 'opacity-100'}
        ${className}
      `}
    >
      {icon && iconPosition === 'left' && <View>{icon}</View>}
      <AppText variant="button" tone="primary" className={`${text} font-bold`}>
        {label}
      </AppText>
      {icon && iconPosition === 'right' && <View>{icon}</View>}
    </Pressable>
  );
}