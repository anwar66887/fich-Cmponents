import React, { useState } from 'react';
import { Pressable, TextInput, TextInputProps, View } from 'react-native';
import { AppText } from './AppText';

interface FormInputProps extends Omit<TextInputProps, 'className'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  isPassword?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
}

export function FormInput({
  label,
  helperText,
  errorText,
  isPassword = false,
  leftIcon,
  rightIcon,
  className = '',
  ...props
}: FormInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const hasError = Boolean(errorText);

  const borderClass = hasError
    ? 'border-error-500'
    : isFocused
    ? 'border-1st-500'
    : 'border-border-default';

  return (
    <View className={`w-full gap-y-1.5 ${className}`}>
      {/* Label */}
      {label && (
        <AppText variant="bodySM" tone="default" className="font-semibold ml-0.5">
          {label}
        </AppText>
      )}

      {/* Input Container */}
      <View
        className={`
          flex-row items-center
          h-12 px-4 gap-x-2
          rounded-xl
          border ${borderClass}
          bg-background-surface
        `}
      >
        {leftIcon && <View className="opacity-60">{leftIcon}</View>}

       <TextInput
  {...props}
  secureTextEntry={isPassword && !showPassword}
  onFocus={(e) => {
    setIsFocused(true);
    props.onFocus?.(e);
  }}
  onBlur={(e) => {
    setIsFocused(false);
    props.onBlur?.(e);
  }}
  className="flex-1 text-base text-typography-0"
  style={{ fontFamily: 'Inter' }}
  placeholderTextColor="#94A3B8"
/>

        {/* Toggle password visibility */}
        {isPassword && (
          <Pressable onPress={() => setShowPassword(v => !v)} className="opacity-60 p-1">
            <AppText variant="caption" tone="muted">
              {showPassword ? 'Ocultar' : 'Ver'}
            </AppText>
          </Pressable>
        )}

        {!isPassword && rightIcon && (
          <View className="opacity-60">{rightIcon}</View>
        )}
      </View>

      {/* Error or helper text */}
      {hasError ? (
        <AppText variant="caption" tone="danger" className="ml-0.5">
          {errorText}
        </AppText>
      ) : helperText ? (
        <AppText variant="caption" tone="muted" className="ml-0.5">
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
}