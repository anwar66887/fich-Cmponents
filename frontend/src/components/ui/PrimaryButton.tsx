import React from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { AppText } from './AppText';

type ButtonSize = 'sm' | 'md' | 'lg';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
  loading = false,
  size = 'md',
  icon,
  iconPosition = 'right',
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading;

  // NativeWind necesita clases estáticas — no interpolación dinámica
  const sizeStyle =
    size === 'sm' ? 'h-10 px-4 rounded-lg' :
    size === 'lg' ? 'h-14 px-8 rounded-2xl' :
                    'h-12 px-6 rounded-xl';

  const textSize =
    size === 'sm' ? 'text-sm' :
    size === 'lg' ? 'text-lg' :
                    'text-base';

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => ({ opacity: pressed ? 0.75 : isDisabled ? 0.5 : 1 })}
      className={`${sizeStyle} flex-row items-center justify-center gap-x-2 bg-1st-500`}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#fff" />
      ) : (
        <>
          {icon && iconPosition === 'left' && <View>{icon}</View>}
          <AppText variant="button" tone="inverse" className={`${textSize} font-bold`}>
            {label}
          </AppText>
          {icon && iconPosition === 'right' && <View>{icon}</View>}
        </>
      )}
    </Pressable>
  );
}