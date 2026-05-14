import React from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './AppText';
import { Badge } from './Badge';

export type FichajeStatus = 'completo' | 'en_curso' | 'pendiente' | 'incompleto';

export interface FichajeRowProps {
  name: string;
  date?: string;
  entry: string;
  exit?: string;
  total?: string;
  status: FichajeStatus;
  issue?: string;
  onApprove?: () => void;
  onReject?: () => void;
  onPress?: () => void;
}

const statusConfig: Record<FichajeStatus, { label: string; variant: any; color: string }> = {
  completo:   { label: 'Completo',   variant: 'success', color: '#22c55e' },
  en_curso:   { label: 'En curso',   variant: 'primary', color: '#E89851' },
  pendiente:  { label: 'Pendiente',  variant: 'warning', color: '#f59e0b' },
  incompleto: { label: 'Incompleto', variant: 'danger',  color: '#ef4444' },
};

export function FichajeRow({
  name, date, entry, exit, total, status, issue, onApprove, onReject, onPress,
}: FichajeRowProps) {
  const cfg = statusConfig[status];
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const showActions = (status === 'pendiente' || status === 'incompleto') && (onApprove || onReject);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed && onPress ? 0.85 : 1 })}
      className="bg-background-surface rounded-2xl border border-border-default p-4 gap-y-3"
    >
      {/* Header */}
      <View className="flex-row items-center gap-x-3">
        <View className="w-10 h-10 rounded-full bg-1st-100 items-center justify-center">
          <AppText variant="caption" tone="primary" className="font-bold">{initials}</AppText>
        </View>
        <View className="flex-1">
          <AppText variant="bodySM" tone="default" className="font-semibold">{name}</AppText>
          {date && <AppText variant="caption" tone="muted">{date}</AppText>}
        </View>
        <Badge label={cfg.label} variant={cfg.variant} />
      </View>

      {/* Times */}
      <View className="flex-row items-center justify-between px-1">
        <View className="items-center gap-y-0.5">
          <View className="flex-row items-center gap-x-1">
            <Ionicons name="log-in-outline" size={14} color="#22c55e" />
            <AppText variant="caption" tone="muted">Entrada</AppText>
          </View>
          <AppText variant="bodySM" tone="default" className="font-bold">{entry}</AppText>
        </View>

        <View className="flex-1 mx-3 h-px bg-border-subtle" />
        <Ionicons name="arrow-forward" size={14} color="#94A3B8" />
        <View className="flex-1 mx-3 h-px bg-border-subtle" />

        <View className="items-center gap-y-0.5">
          <View className="flex-row items-center gap-x-1">
            <Ionicons name="log-out-outline" size={14} color={exit && exit !== '—' ? '#ef4444' : '#94A3B8'} />
            <AppText variant="caption" tone="muted">Salida</AppText>
          </View>
          <AppText variant="bodySM" tone="default" className="font-bold">{exit ?? '—'}</AppText>
        </View>

        <View className="ml-4 items-center gap-y-0.5">
          <View className="flex-row items-center gap-x-1">
            <Ionicons name="time-outline" size={14} color="#3b82f6" />
            <AppText variant="caption" tone="muted">Total</AppText>
          </View>
          <AppText variant="bodySM" className={`font-bold ${cfg.color}`}>{total ?? '—'}</AppText>
        </View>
      </View>

      {/* Issue warning */}
      {issue && (
        <View className="flex-row items-center gap-x-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200">
          <Ionicons name="warning-outline" size={14} color="#f59e0b" />
          <AppText variant="caption" className="text-amber-700 flex-1">{issue}</AppText>
        </View>
      )}

      {/* Actions */}
      {showActions && (
        <View className="flex-row gap-x-2 pt-1">
          {onApprove && (
            <Pressable
              onPress={onApprove}
              style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1, flex: 1 })}
              className="h-9 rounded-xl bg-1st-500 items-center justify-center flex-row gap-x-1.5"
            >
              <Ionicons name="checkmark" size={14} color="white" />
              <AppText variant="caption" tone="inverse" className="font-bold">Aprobar</AppText>
            </Pressable>
          )}
          {onReject && (
            <Pressable
              onPress={onReject}
              style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1, flex: 1 })}
              className="h-9 rounded-xl border border-error-500 items-center justify-center flex-row gap-x-1.5"
            >
              <Ionicons name="close" size={14} color="#ef4444" />
              <AppText variant="caption" tone="danger" className="font-bold">Rechazar</AppText>
            </Pressable>
          )}
        </View>
      )}
    </Pressable>
  );
}