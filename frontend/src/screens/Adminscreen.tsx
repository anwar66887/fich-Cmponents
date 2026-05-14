import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './AppText';
import { Card } from './Card';
import { Badge } from './Badge';
import { PrimaryButton } from './PrimaryButton';

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

type EmployeeStatus = 'en_turno' | 'activo' | 'vacacional' | 'libre' | 'pendiente';
type TabType = 'empleados' | 'fichajes' | 'pendientes';

interface Employee {
  id: string;
  name: string;
  role: string;
  status: EmployeeStatus;
  entry?: string;
  hours?: string;
  avatar: string;
}

// ─────────────────────────────────────────────
// Mock data
// ─────────────────────────────────────────────

const EMPLOYEES: Employee[] = [
  { id: '1', name: 'Ana García',     role: 'Supervisora',  status: 'en_turno',  entry: '08:00', hours: '7h 42m', avatar: 'AG' },
  { id: '2', name: 'Carlos Pérez',   role: 'Empleado',     status: 'activo',    entry: '09:00', hours: '6h 10m', avatar: 'CP' },
  { id: '3', name: 'María López',    role: 'Empleada',     status: 'vacacional',entry: '—',     hours: '—',      avatar: 'ML' },
  { id: '4', name: 'Juan Martínez',  role: 'Empleado',     status: 'libre',     entry: '—',     hours: '—',      avatar: 'JM' },
  { id: '5', name: 'Sara Ruiz',      role: 'Empleada',     status: 'pendiente', entry: '08:30', hours: '?',      avatar: 'SR' },
  { id: '6', name: 'Pedro Sánchez',  role: 'Empleado',     status: 'en_turno',  entry: '07:00', hours: '8h 55m', avatar: 'PS' },
];

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────

const statusConfig: Record<EmployeeStatus, { label: string; variant: any; dot: string }> = {
  en_turno:  { label: 'En turno',   variant: 'success', dot: 'bg-green-500'  },
  activo:    { label: 'Activo',     variant: 'primary', dot: 'bg-1st-500'    },
  vacacional:{ label: 'Vacacional', variant: 'warning', dot: 'bg-amber-400'  },
  libre:     { label: 'Libre',      variant: 'neutral', dot: 'bg-slate-400'  },
  pendiente: { label: 'Pendiente',  variant: 'danger',  dot: 'bg-red-500'    },
};

function Avatar({ initials, size = 44 }: { initials: string; size?: number }) {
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

function EmployeeRow({ emp, onEdit, onView }: {
  emp: Employee;
  onEdit: (id: string) => void;
  onView: (id: string) => void;
}) {
  const cfg = statusConfig[emp.status];
  return (
    <Pressable
      onPress={() => onView(emp.id)}
      style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
      className="flex-row items-center gap-x-3 py-3"
    >
      <View style={{ position: 'relative' }}>
        <Avatar initials={emp.avatar} size={44} />
        <View className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ${cfg.dot} border-2 border-background-base`} />
      </View>

      <View className="flex-1">
        <AppText variant="bodySM" tone="default" className="font-semibold">{emp.name}</AppText>
        <AppText variant="caption" tone="muted">{emp.role}</AppText>
      </View>

      <View className="items-end gap-y-1">
        <Badge label={cfg.label} variant={cfg.variant} />
        {emp.entry !== '—' && (
          <AppText variant="caption" tone="muted">Entrada: {emp.entry}</AppText>
        )}
      </View>

      <Pressable
        onPress={() => onEdit(emp.id)}
        style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
        className="p-1.5 rounded-lg bg-background-subtle"
      >
        <Ionicons name="create-outline" size={16} color="#94A3B8" />
      </Pressable>
    </Pressable>
  );
}

function TabBar({ active, onChange }: { active: TabType; onChange: (t: TabType) => void }) {
  const tabs: { key: TabType; label: string; icon: string }[] = [
    { key: 'empleados', label: 'Empleados', icon: 'people-outline'       },
    { key: 'fichajes',  label: 'Fichajes',  icon: 'time-outline'          },
    { key: 'pendientes',label: 'Pendientes',icon: 'alert-circle-outline'  },
  ];

  return (
    <View className="flex-row bg-background-subtle rounded-2xl p-1 mx-5 mb-5">
      {tabs.map((t) => (
        <Pressable
          key={t.key}
          onPress={() => onChange(t.key)}
          className={`flex-1 flex-row items-center justify-center gap-x-1.5 py-2.5 rounded-xl ${active === t.key ? 'bg-background-base shadow-sm' : ''}`}
        >
          <Ionicons
            name={t.icon as any}
            size={15}
            color={active === t.key ? '#E89851' : '#94A3B8'}
          />
          <AppText
            variant="caption"
            className={`font-semibold ${active === t.key ? 'text-1st-500' : 'text-typography-100'}`}
          >
            {t.label}
          </AppText>
        </Pressable>
      ))}
    </View>
  );
}

function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <View className="flex-row items-center h-11 px-4 gap-x-2 mx-5 mb-4 rounded-xl border border-border-default bg-background-surface">
      <Ionicons name="search-outline" size={17} color="#94A3B8" />
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder="Buscar empleado..."
        className="flex-1 text-base text-typography-0"
        style={{ fontFamily: 'Inter' }}
        placeholderTextColor="#94A3B8"
      />
      {value.length > 0 && (
        <Pressable onPress={() => onChange('')}>
          <Ionicons name="close-circle" size={17} color="#94A3B8" />
        </Pressable>
      )}
    </View>
  );
}

// ─────────────────────────────────────────────
// Stats header
// ─────────────────────────────────────────────

function StatsHeader() {
  const stats = [
    { label: 'Total',      value: '12', color: 'text-typography-0' },
    { label: 'En turno',   value: '7',  color: 'text-green-600'    },
    { label: 'Pendientes', value: '2',  color: 'text-error-500'    },
    { label: 'Libres',     value: '3',  color: 'text-typography-100'},
  ];

  return (
    <View className="flex-row mx-5 mb-5 rounded-2xl bg-background-surface border border-border-default">
      {stats.map((s, i) => (
        <View key={s.label}
          className={`flex-1 items-center py-3 ${i < stats.length - 1 ? 'border-r border-border-subtle' : ''}`}>
          <AppText variant="titleMD" className={`font-bold ${s.color}`}>{s.value}</AppText>
          <AppText variant="caption" tone="muted" className="mt-0.5">{s.label}</AppText>
        </View>
      ))}
    </View>
  );
}

// ─────────────────────────────────────────────
// Fichajes Tab
// ─────────────────────────────────────────────

function FichajesTab() {
  const items = [
    { name: 'Ana García',    entry: '08:00', exit: '16:02', total: '8h 02m', status: 'completo'  },
    { name: 'Carlos Pérez',  entry: '09:00', exit: '—',     total: 'En curso', status: 'en_curso' },
    { name: 'Sara Ruiz',     entry: '08:30', exit: '—',     total: 'Pendiente', status: 'pendiente'},
    { name: 'Pedro Sánchez', entry: '07:00', exit: '15:00', total: '8h 00m', status: 'completo'  },
  ];

  return (
    <View className="gap-y-2">
      {items.map((item, i) => (
        <Card key={i} variant="elevated">
          <View className="flex-row items-center gap-x-3">
            <View className="w-9 h-9 rounded-full bg-1st-100 items-center justify-center">
              <AppText variant="caption" tone="primary" className="font-bold">
                {item.name.split(' ').map(w => w[0]).join('')}
              </AppText>
            </View>
            <View className="flex-1">
              <AppText variant="bodySM" tone="default" className="font-semibold">{item.name}</AppText>
              <AppText variant="caption" tone="muted">{item.entry} → {item.exit}</AppText>
            </View>
            <View className="items-end">
              <AppText variant="bodySM" className={`font-bold ${item.status === 'completo' ? 'text-green-600' : item.status === 'en_curso' ? 'text-1st-500' : 'text-error-500'}`}>
                {item.total}
              </AppText>
            </View>
          </View>
        </Card>
      ))}
    </View>
  );
}

// ─────────────────────────────────────────────
// Pendientes Tab
// ─────────────────────────────────────────────

function PendientesTab() {
  const items = [
    { name: 'Sara Ruiz',   date: 'Ayer, 13 May',   issue: 'Salida no registrada' },
    { name: 'Luis Torres', date: 'Lun, 12 May',    issue: 'Entrada fuera de turno' },
  ];

  return (
    <View className="gap-y-3">
      {items.length === 0 ? (
        <View className="items-center py-10 gap-y-2">
          <Ionicons name="checkmark-circle-outline" size={44} color="#22c55e" />
          <AppText variant="bodySM" tone="muted">Todo al día, sin pendientes.</AppText>
        </View>
      ) : items.map((item, i) => (
        <Card key={i} variant="outlined">
          <View className="flex-row items-center gap-x-3 mb-3">
            <View className="w-9 h-9 rounded-full bg-red-100 items-center justify-center">
              <AppText variant="caption" className="font-bold text-error-500">
                {item.name.split(' ').map(w => w[0]).join('')}
              </AppText>
            </View>
            <View className="flex-1">
              <AppText variant="bodySM" tone="default" className="font-semibold">{item.name}</AppText>
              <AppText variant="caption" tone="muted">{item.date}</AppText>
            </View>
            <Badge label="Pendiente" variant="danger" />
          </View>
          <AppText variant="caption" tone="muted" className="mb-3">⚠ {item.issue}</AppText>
          <View className="flex-row gap-x-2">
            <Pressable
              style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1, flex: 1 })}
              className="h-9 rounded-xl bg-1st-500 items-center justify-center"
              onPress={() => Alert.alert('Aprobado', `Fichaje de ${item.name} aprobado.`)}
            >
              <AppText variant="caption" tone="inverse" className="font-bold">Aprobar</AppText>
            </Pressable>
            <Pressable
              style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1, flex: 1 })}
              className="h-9 rounded-xl border border-error-500 items-center justify-center"
              onPress={() => Alert.alert('Rechazado', `Fichaje de ${item.name} rechazado.`)}
            >
              <AppText variant="caption" tone="danger" className="font-bold">Rechazar</AppText>
            </Pressable>
          </View>
        </Card>
      ))}
    </View>
  );
}

// ─────────────────────────────────────────────
// Main Screen
// ─────────────────────────────────────────────

export default function AdminScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<TabType>('empleados');
  const [search, setSearch] = useState('');

  const filtered = EMPLOYEES.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView
      className="flex-1 bg-background-base"
      contentContainerStyle={{
        paddingTop: insets.top + 8,
        paddingBottom: insets.bottom + 40,
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* Top bar */}
      <View className="px-5 pt-2 mb-5 flex-row items-center justify-between">
        <View>
          <AppText variant="titleLG" tone="default" className="font-bold">Panel Admin</AppText>
          <AppText variant="caption" tone="muted">Miércoles, 14 Mayo 2026</AppText>
        </View>
        <Pressable
          style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
          className="w-10 h-10 rounded-xl bg-background-surface border border-border-default items-center justify-center"
        >
          <Ionicons name="notifications-outline" size={20} color="#64748B" />
        </Pressable>
      </View>

      {/* Stats */}
      <StatsHeader />

      {/* Tabs */}
      <TabBar active={activeTab} onChange={setActiveTab} />

      {/* Search — only on empleados tab */}
      {activeTab === 'empleados' && (
        <SearchBar value={search} onChange={setSearch} />
      )}

      {/* Content */}
      <View className="px-5">
        {activeTab === 'empleados' && (
          <Card variant="elevated" className="py-1">
            {filtered.length === 0 ? (
              <View className="py-8 items-center">
                <AppText variant="bodySM" tone="muted">No se encontraron empleados.</AppText>
              </View>
            ) : (
              filtered.map((emp, i) => (
                <View key={emp.id}>
                  <EmployeeRow
                    emp={emp}
                    onEdit={(id) => Alert.alert('Editar', `Editando empleado ${id}`)}
                    onView={(id) => Alert.alert('Ver', `Viendo empleado ${id}`)}
                  />
                  {i < filtered.length - 1 && (
                    <View className="h-px bg-border-subtle ml-14" />
                  )}
                </View>
              ))
            )}
          </Card>
        )}

        {activeTab === 'fichajes' && <FichajesTab />}
        {activeTab === 'pendientes' && <PendientesTab />}
      </View>

      {/* Bottom action */}
      <View className="px-5 mt-6">
        <PrimaryButton
          label="Exportar informe"
          onPress={() => Alert.alert('Exportar', 'Generando informe mensual...')}
          size="lg"
          icon={<Ionicons name="download-outline" size={18} color="white" />}
        />
      </View>

    </ScrollView>
  );
}