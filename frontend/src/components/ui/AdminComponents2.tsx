import React, { useState } from 'react';
import { Image, Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './AppText';

// ═══════════════════════════════════════════
// JORNADA SELECTOR
// ═══════════════════════════════════════════

type JornadaType = 'completa' | 'parcial';

interface JornadaSelectorProps {
  value?: JornadaType;
  onChange?: (val: JornadaType) => void;
}

export function JornadaSelector({ value = 'completa', onChange }: JornadaSelectorProps) {
  const options: { key: JornadaType; label: string }[] = [
    { key: 'parcial',  label: 'Parcial'  },
    { key: 'completa', label: 'Completa' },
  ];

  return (
    <View style={{ flexDirection: 'row', backgroundColor: '#F1F5F9', borderRadius: 10, padding: 3, gap: 3, alignSelf: 'flex-start' }}>
      {options.map((opt) => {
        const isActive = opt.key === value;
        return (
          <View
            key={opt.key}
            style={{
              borderRadius: 8,
              borderWidth: isActive ? 1 : 0,
              borderColor: '#fdba74',
              backgroundColor: isActive ? '#FFFFFF' : 'transparent',
              overflow: 'hidden',
            }}
          >
            <Pressable
              onPress={() => onChange?.(opt.key)}
              style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 16, paddingVertical: 8 }}>
                <Ionicons name="briefcase-outline" size={14} color={isActive ? '#E89851' : '#94A3B8'} />
                <AppText variant="caption" style={{ color: isActive ? '#92400e' : '#94A3B8' }} className="font-semibold">
                  {opt.label}
                </AppText>
              </View>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

// ═══════════════════════════════════════════
// EMPLOYEE FORM CARD
// ═══════════════════════════════════════════

interface EmployeeFormCardProps {
  name?: string;
  photoUri?: string;
  jornada?: 'completa' | 'parcial';
  onJornadaChange?: (val: 'completa' | 'parcial') => void;
  entry1?: string;
  exit1?: string;
  entry2?: string;
  exit2?: string;
  onSave?: () => void;
  saving?: boolean;
}

function FormTimeRow({ label, value }: { label: string; value?: string }) {
  return (
    <View className="flex-row items-center justify-between py-3 border-b border-border-subtle">
      <AppText variant="caption" tone="muted" className="w-32">{label}</AppText>
      <View className="flex-1 flex-row items-center gap-x-2 px-3 h-9 rounded-xl border border-border-default bg-background-base">
        <Ionicons name="time-outline" size={14} color="#94A3B8" />
        <AppText variant="caption" tone={value ? 'default' : 'muted'} className="font-medium">
          {value ?? '-- : --'}
        </AppText>
      </View>
    </View>
  );
}

export function EmployeeFormCard({
  name = 'Seleccionar empleado',
  photoUri,
  jornada = 'parcial',
  onJornadaChange,
  entry1, exit1, entry2, exit2,
  onSave,
  saving = false,
}: EmployeeFormCardProps) {
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();

  return (
    <View className="bg-background-surface rounded-2xl border border-border-default overflow-hidden">
      <View className="items-center py-5 gap-y-2">
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={{ width: 72, height: 72, borderRadius: 36 }} />
        ) : (
          <View style={{ width: 72, height: 72, borderRadius: 36 }} className="bg-1st-500 items-center justify-center">
            <AppText variant="titleMD" tone="inverse" className="font-bold">{initials}</AppText>
          </View>
        )}
        <AppText variant="bodySM" tone="default" className="font-semibold">{name}</AppText>
      </View>

      <View className="h-px bg-border-subtle" />

      <View className="px-4 py-3 flex-row items-center justify-between">
        <AppText variant="caption" tone="muted" className="font-medium">Tipo de jornada</AppText>
        <JornadaSelector value={jornada} onChange={onJornadaChange} />
      </View>

      <View className="h-px bg-border-subtle" />

      <View className="px-4">
        <FormTimeRow label="Hora de entrada" value={entry1} />
        <FormTimeRow label="Hora de salida"  value={exit1}  />
        <FormTimeRow label="Hora de entrada" value={entry2} />
        <FormTimeRow label="Hora de salida"  value={exit2}  />
      </View>

      <View className="px-4 py-4">
        <Pressable
          onPress={onSave}
          style={({ pressed }) => ({ opacity: pressed ? 0.8 : saving ? 0.6 : 1 })}
          className="h-12 rounded-xl bg-1st-500 items-center justify-center"
        >
          <AppText variant="button" tone="inverse" className="font-bold">
            {saving ? 'Guardando...' : 'GUARDAR'}
          </AppText>
        </Pressable>
      </View>
    </View>
  );
}

// ═══════════════════════════════════════════
// SUPER ADMIN MENU
// ═══════════════════════════════════════════

interface SuperAdminMenuProps {
  onCentros?: () => void;
  onUsuarios?: () => void;
  onSalir?: () => void;
}

export function SuperAdminMenu({ onCentros, onUsuarios, onSalir }: SuperAdminMenuProps) {
  return (
    <View className="bg-background-surface rounded-2xl border border-border-default p-5 gap-y-3">
      <Pressable
        onPress={onCentros}
        style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
        className="h-14 rounded-2xl border-2 border-border-default bg-background-base items-center justify-center"
      >
        <AppText variant="titleMD" tone="default" className="font-semibold">Gestion de Centros</AppText>
      </Pressable>

      <Pressable
        onPress={onUsuarios}
        style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
        className="h-14 rounded-2xl border-2 border-border-default bg-background-base items-center justify-center"
      >
        <AppText variant="titleMD" tone="default" className="font-semibold">Gestion General de usuarios</AppText>
      </Pressable>

      <Pressable
        onPress={onSalir}
        style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
        className="h-12 rounded-xl bg-1st-500 items-center justify-center mt-2"
      >
        <AppText variant="button" tone="inverse" className="font-bold">SALIR</AppText>
      </Pressable>
    </View>
  );
}

// ═══════════════════════════════════════════
// COMPANY ROW
// ═══════════════════════════════════════════

export type CompanyStatus = 'activo' | 'inactivo' | 'pendiente';

export interface CompanyRowProps {
  name: string;
  status?: CompanyStatus;
  employeeCount?: number;
  onManage?: () => void;
  onPress?: () => void;
}

const companyStatusConfig: Record<CompanyStatus, { label: string; textColor: string; borderColor: string; bgColor: string }> = {
  activo:    { label: 'Activo',    textColor: '#16a34a', borderColor: '#86efac', bgColor: '#f0fdf4' },
  inactivo:  { label: 'Inactivo',  textColor: '#94a3b8', borderColor: '#e2e8f0', bgColor: '#f8fafc' },
  pendiente: { label: 'Pendiente', textColor: '#f59e0b', borderColor: '#fcd34d', bgColor: '#fffbeb' },
};

export function CompanyRow({ name, status = 'activo', employeeCount, onManage, onPress }: CompanyRowProps) {
  const cfg = companyStatusConfig[status];
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed && onPress ? 0.85 : 1 })}
      className="flex-row items-center gap-x-3 py-3.5"
    >
      <View className="w-10 h-10 rounded-xl bg-1st-100 items-center justify-center">
        <Ionicons name="business-outline" size={19} color="#E89851" />
      </View>

      <View className="flex-1">
        <AppText variant="bodySM" tone="default" className="font-semibold">{name}</AppText>
        {!!employeeCount && (
          <AppText variant="caption" tone="muted">{employeeCount} empleados</AppText>
        )}
      </View>

      <View style={{ backgroundColor: cfg.bgColor, borderColor: cfg.borderColor }} className="px-3 py-1 rounded-full border">
        <AppText variant="caption" style={{ color: cfg.textColor }} className="font-semibold">{cfg.label}</AppText>
      </View>

      {onManage && (
        <Pressable
          onPress={onManage}
          style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
          className="px-3 py-1.5 rounded-full border border-1st-300 bg-1st-50"
        >
          <AppText variant="caption" tone="primary" className="font-semibold">Gestionar</AppText>
        </Pressable>
      )}
    </Pressable>
  );
}

// ═══════════════════════════════════════════
// FILTER BAR WITH COMPANY
// ═══════════════════════════════════════════

interface FilterBarWithCompanyProps {
  selectedWorker?: string;
  selectedCompany?: string;
  onWorkerPress?: () => void;
  onCompanyPress?: () => void;
}

export function FilterBarWithCompany({ selectedWorker, selectedCompany, onWorkerPress, onCompanyPress }: FilterBarWithCompanyProps) {
  const hasWorker  = Boolean(selectedWorker);
  const hasCompany = Boolean(selectedCompany);

  return (
    <View style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
      <AppText variant="caption" tone="muted" className="uppercase tracking-widest font-semibold mb-2">
        Filtrar por
      </AppText>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>

        {/* Día */}
        <View style={{ borderRadius: 10, borderWidth: 1, borderColor: '#E2E8F0', backgroundColor: '#F8FAFC', flexShrink: 0, overflow: 'hidden' }}>
          <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, paddingVertical: 7 }}>
              <Ionicons name="calendar-outline" size={14} color="#E89851" />
              <AppText variant="caption" tone="default" className="font-semibold">Día</AppText>
              <Ionicons name="chevron-down" size={11} color="#94A3B8" />
            </View>
          </Pressable>
        </View>

        {/* Mes */}
        <View style={{ borderRadius: 10, borderWidth: 1, borderColor: '#E2E8F0', backgroundColor: '#F8FAFC', flexShrink: 0, overflow: 'hidden' }}>
          <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, paddingVertical: 7 }}>
              <Ionicons name="calendar-outline" size={14} color="#E89851" />
              <AppText variant="caption" tone="default" className="font-semibold">Mes</AppText>
              <Ionicons name="chevron-down" size={11} color="#94A3B8" />
            </View>
          </Pressable>
        </View>

        {/* Empresa */}
        <View style={{ flex: 1, minWidth: 0, borderRadius: 10, borderWidth: 1, borderColor: hasCompany ? '#fdba74' : '#E2E8F0', backgroundColor: hasCompany ? '#FFF7ED' : '#F8FAFC', overflow: 'hidden' }}>
          <Pressable onPress={onCompanyPress} style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 7 }}>
              <View style={{ width: 22, height: 22, borderRadius: 6, backgroundColor: '#E89851', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Ionicons name="business-outline" size={12} color="white" />
              </View>
              <AppText variant="caption" style={{ flex: 1, color: hasCompany ? '#92400e' : '#94A3B8' }} numberOfLines={1} className="font-semibold">
                {selectedCompany ?? 'Seleccionar Empresa'}
              </AppText>
              <Ionicons name="chevron-down" size={11} color={hasCompany ? '#E89851' : '#94A3B8'} />
            </View>
          </Pressable>
        </View>

      </View>

      {/* Trabajador */}
      <View style={{ borderRadius: 10, borderWidth: 1, borderColor: hasWorker ? '#fdba74' : '#E2E8F0', backgroundColor: hasWorker ? '#FFF7ED' : '#F8FAFC', overflow: 'hidden' }}>
        <Pressable onPress={onWorkerPress} style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 7 }}>
            <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: '#E89851', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Ionicons name="person-outline" size={12} color="white" />
            </View>
            <AppText variant="caption" style={{ flex: 1, color: hasWorker ? '#92400e' : '#94A3B8' }} numberOfLines={1} className="font-semibold">
              {selectedWorker ?? 'Seleccionar Trabajador/a'}
            </AppText>
            <Ionicons name="chevron-down" size={11} color={hasWorker ? '#E89851' : '#94A3B8'} />
          </View>
        </Pressable>
      </View>

    </View>
  );
}