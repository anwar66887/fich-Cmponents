import React, { useState } from 'react';
import { Image, Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './AppText';

// ═══════════════════════════════════════════
// SCREEN HEADER
// ═══════════════════════════════════════════

interface ScreenHeaderProps {
  title: string;
  onBack?: () => void;
  onNext?: () => void;
}

export function ScreenHeader({ title, onBack, onNext }: ScreenHeaderProps) {
  return (
    <View className="flex-row items-center justify-between px-4 py-3 border-b border-border-subtle bg-background-base">
      <Pressable
        onPress={onBack}
        style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        className="w-9 h-9 items-center justify-center"
      >
        <Ionicons name="chevron-back" size={22} color="#0F172A" />
      </Pressable>
      <AppText variant="titleMD" tone="default" className="font-bold flex-1 text-center">
        {title}
      </AppText>
      <View className="w-9 h-9 items-center justify-center">
        {onNext && (
          <Pressable
            onPress={onNext}
            style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="chevron-forward" size={22} color="#0F172A" />
          </Pressable>
        )}
      </View>
    </View>
  );
}

// ═══════════════════════════════════════════
// FILTER BAR
// ═══════════════════════════════════════════

interface FilterBarProps {
  selectedWorker?: string;
  onWorkerPress?: () => void;
}
export function FilterBar({ selectedWorker, onWorkerPress }: FilterBarProps) {
  const hasWorker = Boolean(selectedWorker);

  return (
    <View style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
      <AppText variant="caption" tone="muted" className="uppercase tracking-widest font-semibold mb-2">
        Filtrar por
      </AppText>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>

        {/* Día */}
        <View style={{ borderRadius: 10, borderWidth: 1, borderColor: '#E2E8F0', backgroundColor: '#FFFFFF', flexShrink: 0, overflow: 'hidden' }}>
          <Pressable
            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
            className="flex-row items-center gap-x-1.5 px-3 py-2"
          >
            <Ionicons name="calendar-outline" size={15} color="#E89851" />
            <AppText variant="caption" tone="default" className="font-semibold">Día</AppText>
            <Ionicons name="chevron-down" size={12} color="#94A3B8" />
          </Pressable>
        </View>

        {/* Mes */}
        <View style={{ borderRadius: 10, borderWidth: 1, borderColor: '#E2E8F0', backgroundColor: '#FFFFFF', flexShrink: 0, overflow: 'hidden' }}>
          <Pressable
            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
            className="flex-row items-center gap-x-1.5 px-3 py-2"
          >
            <Ionicons name="calendar-outline" size={15} color="#E89851" />
            <AppText variant="caption" tone="default" className="font-semibold">Mes</AppText>
            <Ionicons name="chevron-down" size={12} color="#94A3B8" />
          </Pressable>
        </View>

        {/* Trabajador */}
        <View style={{ flex: 1, minWidth: 0, borderRadius: 10, borderWidth: 1.5, borderColor: hasWorker ? '#fdba74' : '#E2E8F0', backgroundColor: hasWorker ? '#FFF7ED' : '#FFFFFF', overflow: 'hidden' }}>
          <Pressable
            onPress={onWorkerPress}
            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
            className="flex-row items-center gap-x-2 px-2.5 py-1.5"
          >
            <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: '#E89851', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Ionicons name="person-outline" size={13} color="white" />
            </View>
            <AppText
              variant="caption"
              style={{ flex: 1, color: hasWorker ? '#92400e' : '#94A3B8' }}
              numberOfLines={1}
              className="font-semibold"
            >
              {selectedWorker ?? 'Seleccionar Trabajador/a'}
            </AppText>
            <Ionicons name="chevron-down" size={12} color={hasWorker ? '#E89851' : '#94A3B8'} />
          </Pressable>
        </View>

      </View>
    </View>
  );
}
// ═══════════════════════════════════════════
// FICHAJE EDIT ROW
// ═══════════════════════════════════════════

interface FichajeEditRowProps {
  name: string;
  photoUri?: string;
  entryTime?: string;
  exitTime?: string;
}

function TimeRow({ label, value }: { label: string; value?: string }) {
  return (
    <View className="flex-row items-center justify-between py-2.5 border-b border-border-subtle">
      <AppText variant="caption" tone="muted" className="w-28">{label}</AppText>
      <View className="flex-1 flex-row items-center gap-x-2 px-3 h-8 rounded-lg border border-border-default bg-background-base">
        <Ionicons name="time-outline" size={13} color="#94A3B8" />
        <AppText variant="caption" tone={value ? 'default' : 'muted'} className="font-medium">
          {value ?? '-- : --'}
        </AppText>
      </View>
    </View>
  );
}

export function FichajeEditRow({ name, photoUri, entryTime, exitTime }: FichajeEditRowProps) {
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  return (
    <View className="flex-row gap-x-4 py-2">
      <View className="items-center gap-y-1" style={{ width: 64 }}>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={{ width: 52, height: 52, borderRadius: 26 }} />
        ) : (
          <View style={{ width: 52, height: 52, borderRadius: 26 }} className="bg-1st-500 items-center justify-center">
            <AppText variant="bodySM" tone="inverse" className="font-bold">{initials}</AppText>
          </View>
        )}
        <AppText variant="caption" tone="default" className="font-medium text-center" numberOfLines={2}>
          {name}
        </AppText>
      </View>
      <View className="flex-1">
        <TimeRow label="Hora de entrada" value={entryTime} />
        <TimeRow label="Hora de salida"  value={exitTime}  />
      </View>
    </View>
  );
}

// ═══════════════════════════════════════════
// EMPLOYEE STATUS ROW
// ═══════════════════════════════════════════

export type EmployeeStatusType = 'activo' | 'de_baja' | 'vacaciones' | 'becario' | 'pendiente';

export interface EmployeeStatusRowProps {
  name: string;
  photoUri?: string;
  status: EmployeeStatusType;
  onEdit?: () => void;
  onPress?: () => void;
}

const statusConfig: Record<EmployeeStatusType, { label: string; textColor: string; borderColor: string; bgColor: string }> = {
  activo:    { label: 'Activo',     textColor: '#16a34a', borderColor: '#86efac', bgColor: '#f0fdf4' },
  de_baja:   { label: 'De Baja',    textColor: '#ef4444', borderColor: '#fca5a5', bgColor: '#fef2f2' },
  vacaciones:{ label: 'Vacaciones', textColor: '#d946ef', borderColor: '#f0abfc', bgColor: '#fdf4ff' },
  becario:   { label: 'Becaria',    textColor: '#d946ef', borderColor: '#f0abfc', bgColor: '#fdf4ff' },
  pendiente: { label: 'Pendiente',  textColor: '#f59e0b', borderColor: '#fcd34d', bgColor: '#fffbeb' },
};

export function EmployeeStatusRow({ name, photoUri, status, onEdit, onPress }: EmployeeStatusRowProps) {
  const cfg = statusConfig[status];
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed && onPress ? 0.85 : 1 })}
      className="flex-row items-center gap-x-3 py-3"
    >
      <View className="items-center gap-y-1" style={{ width: 64 }}>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={{ width: 56, height: 56, borderRadius: 28 }} />
        ) : (
          <View style={{ width: 56, height: 56, borderRadius: 28 }} className="bg-1st-500 items-center justify-center">
            <AppText variant="bodySM" tone="inverse" className="font-bold">{initials}</AppText>
          </View>
        )}
        <AppText variant="caption" tone="default" className="font-medium text-center" numberOfLines={2}>{name}</AppText>
      </View>
      <View className="flex-1">
        <View style={{ backgroundColor: cfg.bgColor, borderColor: cfg.borderColor }} className="self-start px-4 py-1.5 rounded-full border">
          <AppText variant="bodySM" style={{ color: cfg.textColor }} className="font-semibold">
            {cfg.label}
          </AppText>
        </View>
      </View>
      {onEdit && (
        <Pressable
          onPress={onEdit}
          style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
          className="px-4 py-1.5 rounded-full border border-border-default bg-background-surface"
        >
          <AppText variant="caption" tone="muted" className="font-semibold">Editar</AppText>
        </Pressable>
      )}
    </Pressable>
  );
}

// ═══════════════════════════════════════════
// USER ROLE ROW
// ═══════════════════════════════════════════

export type UserRoleType = 'admin' | 'empleado' | 'becario' | 'superadmin';

export interface UserRoleRowProps {
  name: string;
  photoUri?: string;
  role: UserRoleType;
  email?: string;
  onEdit?: () => void;
  onPress?: () => void;
}

const roleConfig: Record<UserRoleType, { label: string; textColor: string; borderColor: string; bgColor: string }> = {
  superadmin: { label: 'SuperAdmin', textColor: '#ef4444', borderColor: '#fca5a5', bgColor: '#fef2f2' },
  admin:      { label: 'Admin',      textColor: '#E89851', borderColor: '#fdba74', bgColor: '#fff7ed' },
  empleado:   { label: 'Empleado',   textColor: '#16a34a', borderColor: '#86efac', bgColor: '#f0fdf4' },
  becario:    { label: 'Becaria',    textColor: '#d946ef', borderColor: '#f0abfc', bgColor: '#fdf4ff' },
};

export function UserRoleRow({ name, photoUri, role, email, onEdit, onPress }: UserRoleRowProps) {
  const cfg = roleConfig[role];
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed && onPress ? 0.85 : 1 })}
      className="flex-row items-center gap-x-3 py-3"
    >
      <View className="items-center gap-y-1" style={{ width: 64 }}>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={{ width: 56, height: 56, borderRadius: 28 }} />
        ) : (
          <View style={{ width: 56, height: 56, borderRadius: 28 }} className="bg-1st-500 items-center justify-center">
            <AppText variant="bodySM" tone="inverse" className="font-bold">{initials}</AppText>
          </View>
        )}
        <AppText variant="caption" tone="default" className="font-medium text-center" numberOfLines={2}>{name}</AppText>
      </View>
      <View className="flex-1">
        <View style={{ backgroundColor: cfg.bgColor, borderColor: cfg.borderColor }} className="self-start px-4 py-1.5 rounded-full border">
          <AppText variant="bodySM" style={{ color: cfg.textColor }} className="font-semibold">
            {cfg.label}
          </AppText>
        </View>
       {!!email && (
  <AppText variant="caption" tone="muted" className="mt-1" numberOfLines={1}>{email}</AppText>
)}
      </View>
      {onEdit && (
        <Pressable
          onPress={onEdit}
          style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
          className="px-4 py-1.5 rounded-full border border-border-default bg-background-surface"
        >
          <AppText variant="caption" tone="muted" className="font-semibold">Editar</AppText>
        </Pressable>
      )}
    </Pressable>
  );
}

// ═══════════════════════════════════════════
// PENDING APPROVAL ROW
// ═══════════════════════════════════════════

export interface PendingApprovalRowProps {
  name: string;
  photoUri?: string;
  email?: string;
  date?: string;
  onApprove?: () => void;
  onReject?: () => void;
}

export function PendingApprovalRow({ name, photoUri, email, date, onApprove, onReject }: PendingApprovalRowProps) {
  const [expanded, setExpanded] = useState(false);
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  return (
    <View className="py-3">
      <View className="flex-row items-center gap-x-3">
        <View className="items-center gap-y-1" style={{ width: 64 }}>
          {photoUri ? (
            <Image source={{ uri: photoUri }} style={{ width: 56, height: 56, borderRadius: 28 }} />
          ) : (
            <View style={{ width: 56, height: 56, borderRadius: 28 }} className="bg-1st-500 items-center justify-center">
              <AppText variant="bodySM" tone="inverse" className="font-bold">{initials}</AppText>
            </View>
          )}
          <AppText variant="caption" tone="default" className="font-medium text-center" numberOfLines={2}>{name}</AppText>
        </View>
        <View className="flex-1">
          <Pressable
            onPress={() => setExpanded(v => !v)}
            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
            className="flex-row items-center gap-x-2 self-start px-4 py-1.5 rounded-full border border-red-300 bg-red-50"
          >
            <AppText variant="caption" className="text-red-500 font-semibold">
              Pendiente de Aprobación
            </AppText>
            <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={13} color="#ef4444" />
          </Pressable>
         {!!email && (
  <AppText variant="caption" tone="muted" className="mt-1" numberOfLines={1}>{email}</AppText>
)}
{!!date && (
  <AppText variant="caption" tone="muted">{date}</AppText>
)}
        </View>
      </View>
      {expanded && (
        <View className="mt-3 flex-row gap-x-2" style={{ marginLeft: 76 }}>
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
    </View>
  );
}