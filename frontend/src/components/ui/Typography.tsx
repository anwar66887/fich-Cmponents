import React from 'react';
import { Text, TextProps } from 'react-native';

interface TypographyProps extends TextProps {
  children: React.ReactNode;
  className?: string;
}

export function Heading1({ children, className = '', ...props }: TypographyProps) {
  return (
    <Text
      {...props}
      className={`text-4xl font-bold text-typography-0 font-inter ${className}`}
    >
      {children}
    </Text>
  );
}

export function Heading2({ children, className = '', ...props }: TypographyProps) {
  return (
    <Text
      {...props}
      className={`text-3xl font-bold text-typography-0 font-inter ${className}`}
    >
      {children}
    </Text>
  );
}

export function Heading3({ children, className = '', ...props }: TypographyProps) {
  return (
    <Text
      {...props}
      className={`text-2xl font-semibold text-typography-0 font-inter ${className}`}
    >
      {children}
    </Text>
  );
}

export function Body({ children, className = '', ...props }: TypographyProps) {
  return (
    <Text
      {...props}
      className={`text-base font-normal text-typography-0 font-inter leading-relaxed ${className}`}
    >
      {children}
    </Text>
  );
}

export function Caption({ children, className = '', ...props }: TypographyProps) {
  return (
    <Text
      {...props}
      className={`text-xs font-medium text-typography-100 font-inter ${className}`}
    >
      {children}
    </Text>
  );
}

export function Label({ children, className = '', ...props }: TypographyProps) {
  return (
    <Text
      {...props}
      className={`text-sm font-semibold text-typography-0 font-inter tracking-wide ${className}`}
    >
      {children}
    </Text>
  );
}