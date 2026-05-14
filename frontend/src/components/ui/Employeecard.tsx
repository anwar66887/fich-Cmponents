import React from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './AppText';
import { Badge } from './Badge';

export type EmployeeStatus = 'en_turno' | 'activo' | 'vacacional' | 'libre' | 'pendiente';

export interface EmployeeCardProps {
  name: string;
  role: string;
  status: EmployeeStatus;
  entry?: string;
  exit?: string;
  hours?: string;
  centro?: string;
  onPress?: () => void;
  onEdit?: () => void;
}

const statusConfig: Record<EmployeeStatus, { label: string; variant: any; dot: string }> = {
  en_turno:  { label: 'En turno',   variant: 'success', dot: 'bg-green-500' },
  activo:    { label: 'Activo',     variant: 'primary', dot: 'bg-1st-500'   },
  vacacional:{ label: 'Vacacional', variant: 'warning', dot: 'bg-amber-400' },
  libre:     { label: 'Libre',      variant: 'neutral', dot: 'bg-slate-400' },
  pendiente: { label: 'Pendiente',  variant: 'danger',  dot: 'bg-red-500'   },
};

function Avatar({ name, size = 44 }: { name: string; size?: number }) {
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2 }}
      className="bg-1st-500 items-center justify-center"
    >
      <AppText variant="caption" tone="inverse" className="font-bold"
        style={{ fontSize: size * 0.32 }}>
        {initials}
      </AppText>
    </View>
  );
}

export function EmployeeCard({
  name, role, status, entry, exit, hours, centro, onPress, onEdit,
}: EmployeeCardProps) {
  const cfg = statusConfig[status];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}
      className="flex-row items-center gap-x-3 py-3.5 px-4 bg-background-surface rounded-2xl border border-border-default"
    >
      {/* Avatar + dot */}
      <View style={{ position: 'relative' }}>
        <Avatar name={name} size={46} />
        <View className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full ${cfg.dot} border-2 border-background-base`} />
      </View>

      {/* Info */}
      <View className="flex-1">
        <AppText variant="bodySM" tone="default" className="font-semibold">{name}</AppText>
        <AppText variant="caption" tone="muted">{role}{centro ? ` · ${centro}` : ''}</AppText>
        {(entry || hours) && (
          <View className="flex-row items-center gap-x-3 mt-1">
            {entry && entry !== '—' && (
              <View className="flex-row items-center gap-x-1">
                <Ionicons name="log-in-outline" size={12} color="#94A3B8" />
                <AppText variant="caption" tone="muted">{entry}</AppText>
              </View>
            )}
            {exit && exit !== '—' && (
              <View className="flex-row items-center gap-x-1">
                <Ionicons name="log-out-outline" size={12} color="#94A3B8" />
                <AppText variant="caption" tone="muted">{exit}</AppText>
              </View>
            )}
            {hours && hours !== '—' && (
              <View className="flex-row items-center gap-x-1">
                <Ionicons name="time-outline" size={12} color="#94A3B8" />
                <AppText variant="caption" tone="muted">{hours}</AppText>
              </View>
            )}
          </View>
        )}
      </View>

      {/* Right */}
      <View className="items-end gap-y-2">
        <Badge label={cfg.label} variant={cfg.variant} />
        {onEdit && (
          <Pressable
            onPress={onEdit}
            style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
            className="p-1.5 rounded-lg bg-background-subtle"
          >
            <Ionicons name="create-outline" size={15} color="#94A3B8" />
          </Pressable>
        )}
      </View>
    </Pressable>
  );
}