import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from './AppText'; // Importamos tu nuevo componente

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export function PrimaryButton({ label, onPress, icon, disabled = false }: PrimaryButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`
        h-10 w-[327px] rounded-lg px-4 gap-2 
        flex-row items-center justify-center 
        bg-1st-500
        active:opacity-80
        ${disabled ? 'opacity-50' : 'opacity-100'}
      `}
    >
      {icon && <View>{icon}</View>}
      
      {/* Usamos AppText con las variantes que creamos */}
      <AppText variant="button" tone="inverse">
        {label}
      </AppText>
    </Pressable>
  );
}