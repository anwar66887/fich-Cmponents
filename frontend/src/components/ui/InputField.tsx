import React from 'react';
import { TextInput, View } from 'react-native';
import { AppText } from './AppText';

interface InputFieldProps {
  label: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
}

export function InputField({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
}: InputFieldProps) {
  return (
    <View className="w-full gap-1 mb-4">
      
      {/* Label */}
      <AppText variant="bodySM" tone="muted">
        {label}
      </AppText>

      {/* Input */}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        className="
          w-full h-12 px-4 rounded-lg
          bg-background-surface
          border border-border-default
          text-typography-0
        "
        placeholderTextColor="rgb(100,116,139)"
      />
    </View>
  );
}
