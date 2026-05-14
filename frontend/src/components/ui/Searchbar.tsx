import React from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './AppText';

interface SearchBarProps {
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Buscar...',
  className = '',
}: SearchBarProps) {
  return (
    <View className={`flex-row items-center h-11 px-4 gap-x-2 rounded-xl border border-border-default bg-background-surface ${className}`}>
      <Ionicons name="search-outline" size={17} color="#94A3B8" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        className="flex-1 text-base text-typography-0"
        style={{ fontFamily: 'Inter' }}
        placeholderTextColor="#94A3B8"
      />
      {value.length > 0 && (
        <Pressable
          onPress={() => onChangeText('')}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="close-circle" size={17} color="#94A3B8" />
        </Pressable>
      )}
    </View>
  );
}