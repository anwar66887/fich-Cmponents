import React from 'react';
import { Pressable, View } from 'react-native';

type CardVariant = 'default' | 'elevated' | 'outlined' | 'filled';

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  onPress?: () => void;
  className?: string;
}

export function Card({
  children,
  variant = 'default',
  onPress,
  className = '',
}: CardProps) {
  const variantClass =
    variant === 'elevated'  ? 'bg-background-surface border border-border-subtle shadow-lg shadow-black/10' :
    variant === 'outlined'  ? 'bg-transparent border-2 border-border-strong' :
    variant === 'filled'    ? 'bg-background-subtle border border-border-subtle' :
                              'bg-background-surface border border-border-default shadow-sm shadow-black/5';

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}
        className={`rounded-2xl p-5 ${variantClass} ${className}`}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View className={`rounded-2xl p-5 ${variantClass} ${className}`}>
      {children}
    </View>
  );
}

// ── Subcomponentes opcionales para estructura interna ──

export function CardHeader({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <View className={`mb-3 pb-3 border-b border-border-subtle ${className}`}>
      {children}
    </View>
  );
}

export function CardFooter({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <View className={`mt-3 pt-3 border-t border-border-subtle flex-row items-center justify-between ${className}`}>
      {children}
    </View>
  );
}