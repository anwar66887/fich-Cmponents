import React from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './AppText';

export interface TabItem<T extends string> {
  key: T;
  label: string;
  icon: string;
  badge?: number;
}

interface TabBarProps<T extends string> {
  tabs: TabItem<T>[];
  active: T;
  onChange: (key: T) => void;
  className?: string;
}

export function TabBar<T extends string>({
  tabs, active, onChange, className = '',
}: TabBarProps<T>) {
  return (
    <View className={`flex-row bg-background-subtle rounded-2xl p-1 ${className}`}>
      {tabs.map((t) => {
        const isActive = active === t.key;
        return (
          <Pressable
            key={t.key}
            onPress={() => onChange(t.key)}
            style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
            className={`flex-1 flex-row items-center justify-center gap-x-1.5 py-2.5 rounded-xl ${isActive ? 'bg-background-base shadow-sm' : ''}`}
          >
            <Ionicons
              name={t.icon as any}
              size={15}
              color={isActive ? '#E89851' : '#94A3B8'}
            />
            <AppText
              variant="caption"
              className={`font-semibold ${isActive ? 'text-1st-500' : 'text-typography-100'}`}
            >
              {t.label}
            </AppText>
            {t.badge !== undefined && t.badge > 0 && (
              <View className="w-4 h-4 rounded-full bg-error-500 items-center justify-center">
                <AppText variant="caption" tone="inverse" style={{ fontSize: 9, fontWeight: 'bold' }}>
                  {t.badge}
                </AppText>
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}