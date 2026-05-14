import React from 'react';
import { View } from 'react-native';
import { AppText } from './AppText';

export interface StatItem {
  label: string;
  value: string | number;
  color?: string;
}

interface StatsBarProps {
  stats: StatItem[];
  className?: string;
}

export function StatsBar({ stats, className = '' }: StatsBarProps) {
  return (
    <View className={`flex-row rounded-2xl bg-background-surface border border-border-default ${className}`}>
      {stats.map((s, i) => (
        <View
          key={s.label}
          className={`flex-1 items-center py-3.5 ${i < stats.length - 1 ? 'border-r border-border-subtle' : ''}`}
        >
          <AppText
            variant="titleMD"
            className={`font-bold ${s.color ?? 'text-typography-0'}`}
          >
            {String(s.value)}
          </AppText>
          <AppText variant="caption" tone="muted" className="mt-0.5 text-center">
            {s.label}
          </AppText>
        </View>
      ))}
    </View>
  );
}