import React from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './AppText';
import { Badge } from './Badge';

export interface CentroCardProps {
  name: string;
  location: string;
  employees: number;
  admins?: number;
  active: boolean;
  onManage?: () => void;
  onEdit?: () => void;
}

export function CentroCard({
  name, location, employees, admins, active, onManage, onEdit,
}: CentroCardProps) {
  return (
    <View className="bg-background-surface rounded-2xl border border-border-default p-4">
      {/* Header */}
      <View className="flex-row items-start gap-x-3 mb-4">
        <View className="w-11 h-11 rounded-xl bg-1st-100 items-center justify-center">
          <Ionicons name="business-outline" size={21} color="#E89851" />
        </View>
        <View className="flex-1">
          <AppText variant="bodySM" tone="default" className="font-semibold">{name}</AppText>
          <View className="flex-row items-center gap-x-1 mt-0.5">
            <Ionicons name="location-outline" size={12} color="#94A3B8" />
            <AppText variant="caption" tone="muted">{location}</AppText>
          </View>
        </View>
        <Badge label={active ? 'Activo' : 'Inactivo'} variant={active ? 'success' : 'neutral'} />
      </View>

      {/* Stats row */}
      <View className="flex-row gap-x-4 mb-4 px-1">
        <View className="flex-row items-center gap-x-1.5">
          <View className="w-7 h-7 rounded-lg bg-blue-100 items-center justify-center">
            <Ionicons name="people-outline" size={14} color="#3b82f6" />
          </View>
          <View>
            <AppText variant="caption" tone="default" className="font-bold">{employees}</AppText>
            <AppText variant="caption" tone="muted" style={{ fontSize: 10 }}>Empleados</AppText>
          </View>
        </View>
        {admins !== undefined && (
          <View className="flex-row items-center gap-x-1.5">
            <View className="w-7 h-7 rounded-lg bg-1st-100 items-center justify-center">
              <Ionicons name="shield-outline" size={14} color="#E89851" />
            </View>
            <View>
              <AppText variant="caption" tone="default" className="font-bold">{admins}</AppText>
              <AppText variant="caption" tone="muted" style={{ fontSize: 10 }}>Admins</AppText>
            </View>
          </View>
        )}
      </View>

      {/* Actions */}
      <View className="flex-row gap-x-2 pt-3 border-t border-border-subtle">
        {onManage && (
          <Pressable
            onPress={onManage}
            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1, flex: 1 })}
            className="h-9 rounded-xl bg-1st-500 items-center justify-center flex-row gap-x-1.5"
          >
            <Ionicons name="settings-outline" size={14} color="white" />
            <AppText variant="caption" tone="inverse" className="font-bold">Gestionar</AppText>
          </Pressable>
        )}
        {onEdit && (
          <Pressable
            onPress={onEdit}
            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1, flex: 1 })}
            className="h-9 rounded-xl border border-border-strong items-center justify-center flex-row gap-x-1.5"
          >
            <Ionicons name="create-outline" size={14} color="#64748B" />
            <AppText variant="caption" tone="muted" className="font-bold">Editar</AppText>
          </Pressable>
        )}
      </View>
    </View>
  );
}