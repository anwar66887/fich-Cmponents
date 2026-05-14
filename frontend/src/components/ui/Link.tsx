import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from './AppText';

type LinkTone = 'primary' | 'muted' | 'danger';
type LinkSize = 'sm' | 'md';

interface LinkProps {
  label: string;
  onPress: () => void;
  tone?: LinkTone;
  size?: LinkSize;
  underline?: boolean;
  disabled?: boolean;
  externalIcon?: boolean;
  className?: string;
}

const toneClasses: Record<LinkTone, string> = {
  primary: 'text-1st-500',
  muted:   'text-typography-100',
  danger:  'text-error-500',
};

const underlineColor: Record<LinkTone, string> = {
  primary: 'bg-1st-500',
  muted:   'bg-typography-100',
  danger:  'bg-error-500',
};

export function Link({
  label,
  onPress,
  tone = 'primary',
  size = 'md',
  underline = true,
  disabled = false,
  externalIcon = false,
  className = '',
}: LinkProps) {
  const textVariant = size === 'sm' ? 'bodySM' : 'body';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => ({
        opacity: disabled ? 0.4 : pressed ? 0.55 : 1,
      })}
      className={`self-start ${className}`}
    >
      <View className="flex-row items-center gap-x-1">
        <AppText
          variant={textVariant}
          className={`font-medium ${toneClasses[tone]}`}
        >
          {label}
        </AppText>

        {externalIcon && (
          <AppText variant="caption" className={`${toneClasses[tone]} -mt-0.5`}>
            ↗
          </AppText>
        )}
      </View>

      {underline && (
        <View className={`h-px mt-0.5 ${underlineColor[tone]} ${disabled ? 'opacity-40' : 'opacity-60'}`} />
      )}
    </Pressable>
  );
}