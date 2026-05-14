import React, { useRef, useState } from 'react';
import { Pressable, TextInput, TextInputProps, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './AppText';

// ─────────────────────────────────────────────────────────
// Base FormInput
// ─────────────────────────────────────────────────────────

interface FormInputProps extends Omit<TextInputProps, 'className'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  successText?: string;
  isPassword?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
}

export function FormInput({
  label,
  helperText,
  errorText,
  successText,
  isPassword = false,
  leftIcon,
  rightIcon,
  className = '',
  ...props
}: FormInputProps) {
  const [isFocused, setIsFocused]       = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const hasError   = Boolean(errorText);
  const hasSuccess = Boolean(successText) && !hasError;

  const borderClass = hasError
    ? 'border-error-500'
    : hasSuccess
    ? 'border-green-500'
    : isFocused
    ? 'border-1st-500'
    : 'border-border-default';

  return (
    <View className={`w-full gap-y-1.5 ${className}`}>
      {label && (
        <AppText variant="bodySM" tone="default" className="font-semibold ml-0.5">
          {label}
        </AppText>
      )}

      <View className={`flex-row items-center h-12 px-4 gap-x-2 rounded-xl border ${borderClass} bg-background-surface`}>
        {leftIcon && <View className="opacity-60">{leftIcon}</View>}

        <TextInput
          {...props}
          secureTextEntry={isPassword && !showPassword}
          onFocus={(e) => { setIsFocused(true);  props.onFocus?.(e); }}
          onBlur={(e)  => { setIsFocused(false); props.onBlur?.(e);  }}
          className="flex-1 text-base text-typography-0"
          style={{ fontFamily: 'Inter' }}
          placeholderTextColor="#94A3B8"
        />

        {/* Password eye icon */}
        {isPassword && (
          <Pressable
            onPress={() => setShowPassword(v => !v)}
            className="p-1"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color="#94A3B8"
            />
          </Pressable>
        )}

        {/* Success icon */}
        {hasSuccess && !isPassword && (
          <Ionicons name="checkmark-circle" size={20} color="#22c55e" />
        )}

        {/* Custom right icon */}
        {!isPassword && !hasSuccess && rightIcon && (
          <View className="opacity-60">{rightIcon}</View>
        )}
      </View>

      {hasError ? (
        <View className="flex-row items-center gap-x-1 ml-0.5">
          <Ionicons name="alert-circle-outline" size={13} color="#EF4444" />
          <AppText variant="caption" tone="danger">{errorText}</AppText>
        </View>
      ) : hasSuccess ? (
        <View className="flex-row items-center gap-x-1 ml-0.5">
          <Ionicons name="checkmark-circle-outline" size={13} color="#22c55e" />
          <AppText variant="caption" className="text-green-600">{successText}</AppText>
        </View>
      ) : helperText ? (
        <AppText variant="caption" tone="muted" className="ml-0.5">{helperText}</AppText>
      ) : null}
    </View>
  );
}

// ─────────────────────────────────────────────────────────
// Confirm Password Input
// ─────────────────────────────────────────────────────────

interface ConfirmPasswordInputProps {
  password: string;
  label?: string;
  className?: string;
}

export function ConfirmPasswordInput({
  password,
  label = 'Confirmar contraseña',
  className = '',
}: ConfirmPasswordInputProps) {
  const [value, setValue]               = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused]       = useState(false);

  const matches  = value.length > 0 && value === password;
  const mismatch = value.length > 0 && value !== password;

  const borderClass = mismatch
    ? 'border-error-500'
    : matches
    ? 'border-green-500'
    : isFocused
    ? 'border-1st-500'
    : 'border-border-default';

  return (
    <View className={`w-full gap-y-1.5 ${className}`}>
      <AppText variant="bodySM" tone="default" className="font-semibold ml-0.5">
        {label}
      </AppText>

      <View className={`flex-row items-center h-12 px-4 gap-x-2 rounded-xl border ${borderClass} bg-background-surface`}>
        <View className="opacity-60">
          <Ionicons name="lock-closed-outline" size={17} color="#94A3B8" />
        </View>

        <TextInput
          value={value}
          onChangeText={setValue}
          secureTextEntry={!showPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Repite la contraseña"
          className="flex-1 text-base text-typography-0"
          style={{ fontFamily: 'Inter' }}
          placeholderTextColor="#94A3B8"
        />

        <Pressable
          onPress={() => setShowPassword(v => !v)}
          className="p-1"
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons
            name={showPassword ? 'eye-off-outline' : 'eye-outline'}
            size={20}
            color="#94A3B8"
          />
        </Pressable>

        {matches && (
          <Ionicons name="checkmark-circle" size={20} color="#22c55e" />
        )}
      </View>

      {mismatch ? (
        <View className="flex-row items-center gap-x-1 ml-0.5">
          <Ionicons name="alert-circle-outline" size={13} color="#EF4444" />
          <AppText variant="caption" tone="danger">Las contraseñas no coinciden</AppText>
        </View>
      ) : matches ? (
        <View className="flex-row items-center gap-x-1 ml-0.5">
          <Ionicons name="checkmark-circle-outline" size={13} color="#22c55e" />
          <AppText variant="caption" className="text-green-600">Las contraseñas coinciden</AppText>
        </View>
      ) : null}
    </View>
  );
}

// ─────────────────────────────────────────────────────────
// Phone Input — +34 prefix, numbers only
// ─────────────────────────────────────────────────────────

interface PhoneInputProps {
  label?: string;
  value: string;
  onChangeText: (val: string) => void;
  errorText?: string;
  className?: string;
}

export function PhoneInput({
  label = 'Teléfono',
  value,
  onChangeText,
  errorText,
  className = '',
}: PhoneInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const hasError = Boolean(errorText);

  const borderClass = hasError
    ? 'border-error-500'
    : value.length === 9
    ? 'border-green-500'
    : isFocused
    ? 'border-1st-500'
    : 'border-border-default';

  const handleChange = (text: string) => {
    onChangeText(text.replace(/[^0-9]/g, ''));
  };

  return (
    <View className={`w-full gap-y-1.5 ${className}`}>
      {label && (
        <AppText variant="bodySM" tone="default" className="font-semibold ml-0.5">
          {label}
        </AppText>
      )}

      <View className={`flex-row items-center h-12 rounded-xl border ${borderClass} bg-background-surface overflow-hidden`}>
        <View className="h-full px-3 items-center justify-center bg-background-subtle border-r border-border-default">
          <AppText variant="bodySM" tone="default" className="font-semibold">🇪🇸 +34</AppText>
        </View>

        <TextInput
          value={value}
          onChangeText={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="600 000 000"
          keyboardType="number-pad"
          maxLength={9}
          className="flex-1 px-3 text-base text-typography-0"
          style={{ fontFamily: 'Inter' }}
          placeholderTextColor="#94A3B8"
        />

        {value.length === 9 && (
          <View className="pr-3">
            <Ionicons name="checkmark-circle" size={20} color="#22c55e" />
          </View>
        )}
      </View>

      {hasError ? (
        <View className="flex-row items-center gap-x-1 ml-0.5">
          <Ionicons name="alert-circle-outline" size={13} color="#EF4444" />
          <AppText variant="caption" tone="danger">{errorText}</AppText>
        </View>
      ) : (
        <AppText variant="caption" tone="muted" className="ml-0.5">
          Solo números, sin espacios ni guiones.
        </AppText>
      )}
    </View>
  );
}

// ─────────────────────────────────────────────────────────
// OTP Input — verification code
// ─────────────────────────────────────────────────────────

interface OtpInputProps {
  label?: string;
  digits?: number;
  onComplete?: (code: string) => void;
  errorText?: string;
  className?: string;
}

export function OtpInput({
  label = 'Código de verificación',
  digits = 6,
  onComplete,
  errorText,
  className = '',
}: OtpInputProps) {
  const [values, setValues]   = useState<string[]>(Array(digits).fill(''));
  const [focused, setFocused] = useState<number | null>(null);
  const refs                  = useRef<(TextInput | null)[]>([]);
  const hasError   = Boolean(errorText);
  const isComplete = values.every(v => v !== '');

  const handleChange = (text: string, index: number) => {
    const digit = text.replace(/[^0-9]/g, '').slice(-1);
    const newValues = [...values];
    newValues[index] = digit;
    setValues(newValues);

    if (digit && index < digits - 1) refs.current[index + 1]?.focus();
    if (newValues.every(v => v !== '')) onComplete?.(newValues.join(''));
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !values[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  };

  const boxBorder = (i: number) =>
    hasError
      ? 'border-error-500'
      : isComplete
      ? 'border-green-500'
      : focused === i
      ? 'border-1st-500'
      : 'border-border-default';

  return (
    <View className={`w-full gap-y-3 ${className}`}>
      {label && (
        <AppText variant="bodySM" tone="default" className="font-semibold ml-0.5">
          {label}
        </AppText>
      )}

      <View className="flex-row gap-x-2 justify-between">
        {values.map((val, i) => (
          <View
            key={i}
            className={`flex-1 h-14 rounded-xl border items-center justify-center bg-background-surface ${boxBorder(i)}`}
          >
            <TextInput
              ref={(r) => { refs.current[i] = r; }}
              value={val}
              onChangeText={(t) => handleChange(t, i)}
              onKeyPress={(e) => handleKeyPress(e, i)}
              onFocus={() => setFocused(i)}
              onBlur={() => setFocused(null)}
              keyboardType="number-pad"
              maxLength={1}
              style={{ fontFamily: 'Inter', textAlign: 'center', fontSize: 22, fontWeight: 'bold', width: '100%', height: '100%', color: '#0F172A' }}
            />
          </View>
        ))}
      </View>

      {hasError ? (
        <View className="flex-row items-center gap-x-1">
          <Ionicons name="alert-circle-outline" size={13} color="#EF4444" />
          <AppText variant="caption" tone="danger">{errorText}</AppText>
        </View>
      ) : isComplete ? (
        <View className="flex-row items-center gap-x-1">
          <Ionicons name="checkmark-circle-outline" size={13} color="#22c55e" />
          <AppText variant="caption" className="text-green-600">Código introducido correctamente</AppText>
        </View>
      ) : (
        <AppText variant="caption" tone="muted">
          Introduce el código de {digits} dígitos enviado a tu correo o teléfono.
        </AppText>
      )}
    </View>
  );
}