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

type SuperAdminTab = 'centros' | 'usuarios';

interface Centro {
  id: string;
  name: string;
  location: string;
  employees: number;
  active: boolean;
}

interface Usuario {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'empleado' | 'superadmin';
  centro: string;
  active: boolean;
}

// ─────────────────────────────────────────────
// Mock data
// ─────────────────────────────────────────────

const CENTROS: Centro[] = [
  { id: '1', name: 'Centro Madrid Norte',  location: 'Madrid',    employees: 24, active: true  },
  { id: '2', name: 'Centro Barcelona',     location: 'Barcelona', employees: 18, active: true  },
  { id: '3', name: 'Centro Valencia',      location: 'Valencia',  employees: 12, active: true  },
  { id: '4', name: 'Centro Sevilla',       location: 'Sevilla',   employees: 9,  active: false },
];

const USUARIOS: Usuario[] = [
  { id: '1', name: 'Carlos Admin',   email: 'carlos@fichya.com', role: 'admin',      centro: 'Madrid Norte', active: true  },
  { id: '2', name: 'Ana García',     email: 'ana@fichya.com',    role: 'empleado',   centro: 'Barcelona',    active: true  },
  { id: '3', name: 'Luis Torres',    email: 'luis@fichya.com',   role: 'admin',      centro: 'Valencia',     active: true  },
  { id: '4', name: 'Sara Ruiz',      email: 'sara@fichya.com',   role: 'empleado',   centro: 'Madrid Norte', active: false },
  { id: '5', name: 'Pedro Master',   email: 'pedro@fichya.com',  role: 'superadmin', centro: 'Global',       active: true  },
];

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────

function SearchBar({ value, onChange, placeholder }: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <View className="flex-row items-center h-11 px-4 gap-x-2 mb-4 rounded-xl border border-border-default bg-background-surface">
      <Ionicons name="search-outline" size={17} color="#94A3B8" />
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder ?? 'Buscar...'}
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

function CentroCard({ centro }: { centro: Centro }) {
  return (
    <Card variant="elevated">
      <View className="flex-row items-start justify-between mb-3">
        <View className="flex-row items-center gap-x-3 flex-1">
          <View className="w-10 h-10 rounded-xl bg-1st-100 items-center justify-center">
            <Ionicons name="business-outline" size={20} color="#E89851" />
          </View>
          <View className="flex-1">
            <AppText variant="bodySM" tone="default" className="font-semibold">{centro.name}</AppText>
            <View className="flex-row items-center gap-x-1 mt-0.5">
              <Ionicons name="location-outline" size={12} color="#94A3B8" />
              <AppText variant="caption" tone="muted">{centro.location}</AppText>
            </View>
          </View>
        </View>
        <Badge
          label={centro.active ? 'Activo' : 'Inactivo'}
          variant={centro.active ? 'success' : 'neutral'}
        />
      </View>

      <View className="flex-row items-center justify-between pt-3 border-t border-border-subtle">
        <View className="flex-row items-center gap-x-1.5">
          <Ionicons name="people-outline" size={15} color="#64748B" />
          <AppText variant="caption" tone="muted">{centro.employees} empleados</AppText>
        </View>
        <View className="flex-row gap-x-2">
          <Pressable
            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
            className="px-3 py-1.5 rounded-lg bg-1st-50 border border-1st-200"
            onPress={() => Alert.alert('Gestionar', `Gestionando ${centro.name}`)}
          >
            <AppText variant="caption" tone="primary" className="font-semibold">Gestionar</AppText>
          </Pressable>
          <Pressable
            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
            className="px-3 py-1.5 rounded-lg bg-background-subtle border border-border-default"
            onPress={() => Alert.alert('Editar', `Editando ${centro.name}`)}
          >
            <AppText variant="caption" tone="muted" className="font-semibold">Editar</AppText>
          </Pressable>
        </View>
      </View>
    </Card>
  );
}

const roleConfig: Record<Usuario['role'], { label: string; variant: any; color: string; bg: string }> = {
  superadmin: { label: 'SuperAdmin', variant: 'danger',  color: '#ef4444', bg: 'bg-red-100'   },
  admin:      { label: 'Admin',      variant: 'primary', color: '#E89851', bg: 'bg-1st-100'   },
  empleado:   { label: 'Empleado',   variant: 'neutral', color: '#64748b', bg: 'bg-slate-100' },
};

function UsuarioRow({ user }: { user: Usuario }) {
  const cfg = roleConfig[user.role];
  return (
    <View className="flex-row items-center gap-x-3 py-3">
      <View className={`w-9 h-9 rounded-full ${cfg.bg} items-center justify-center`}>
        <AppText variant="caption" style={{ color: cfg.color }} className="font-bold">
          {user.name.split(' ').map(w => w[0]).join('')}
        </AppText>
      </View>
      <View className="flex-1">
        <AppText variant="bodySM" tone="default" className="font-semibold">{user.name}</AppText>
        <AppText variant="caption" tone="muted">{user.email}</AppText>
      </View>
      <View className="items-end gap-y-1">
        <Badge label={cfg.label} variant={cfg.variant} />
        <AppText variant="caption" tone="muted">{user.centro}</AppText>
      </View>
      <Pressable
        style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
        className="p-1.5 rounded-lg bg-background-subtle"
        onPress={() => Alert.alert('Editar', `Editando ${user.name}`)}
      >
        <Ionicons name="create-outline" size={16} color="#94A3B8" />
      </Pressable>
    </View>
  );
}

// ─────────────────────────────────────────────
// Main Screen
// ─────────────────────────────────────────────

export default function SuperAdminScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<SuperAdminTab>('centros');
  const [search, setSearch] = useState('');

  const filteredCentros = CENTROS.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.location.toLowerCase().includes(search.toLowerCase())
  );

  const filteredUsuarios = USUARIOS.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const globalStats = [
    { label: 'Centros',   value: String(CENTROS.length),                          color: 'text-typography-0' },
    { label: 'Activos',   value: String(CENTROS.filter(c => c.active).length),    color: 'text-green-600'    },
    { label: 'Usuarios',  value: String(USUARIOS.length),                         color: 'text-1st-500'      },
    { label: 'Admins',    value: String(USUARIOS.filter(u => u.role === 'admin').length), color: 'text-blue-500' },
  ];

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
          <AppText variant="titleLG" tone="default" className="font-bold">SuperAdmin</AppText>
          <AppText variant="caption" tone="muted">Panel de control global · FichYa</AppText>
        </View>
        <View className="flex-row items-center gap-x-2">
          <Badge label="SuperAdmin" variant="danger" uppercase />
        </View>
      </View>

      {/* Global stats */}
      <View className="flex-row mx-5 mb-5 rounded-2xl bg-background-surface border border-border-default">
        {globalStats.map((s, i) => (
          <View key={s.label}
            className={`flex-1 items-center py-3 ${i < globalStats.length - 1 ? 'border-r border-border-subtle' : ''}`}>
            <AppText variant="titleMD" className={`font-bold ${s.color}`}>{s.value}</AppText>
            <AppText variant="caption" tone="muted" className="mt-0.5">{s.label}</AppText>
          </View>
        ))}
      </View>

      {/* Tabs */}
      <View className="flex-row bg-background-subtle rounded-2xl p-1 mx-5 mb-5">
        {([
          { key: 'centros',  label: 'Centros',  icon: 'business-outline' },
          { key: 'usuarios', label: 'Usuarios', icon: 'people-outline'   },
        ] as const).map((t) => (
          <Pressable
            key={t.key}
            onPress={() => { setActiveTab(t.key); setSearch(''); }}
            className={`flex-1 flex-row items-center justify-center gap-x-1.5 py-2.5 rounded-xl ${activeTab === t.key ? 'bg-background-base shadow-sm' : ''}`}
          >
            <Ionicons name={t.icon} size={15} color={activeTab === t.key ? '#E89851' : '#94A3B8'} />
            <AppText variant="caption"
              className={`font-semibold ${activeTab === t.key ? 'text-1st-500' : 'text-typography-100'}`}>
              {t.label}
            </AppText>
          </Pressable>
        ))}
      </View>

      {/* Search + Content */}
      <View className="px-5">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder={activeTab === 'centros' ? 'Buscar centro...' : 'Buscar usuario...'}
        />

        {activeTab === 'centros' && (
          <View className="gap-y-3">
            {filteredCentros.map(c => <CentroCard key={c.id} centro={c} />)}
            <Pressable
              style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
              className="h-12 rounded-xl border-2 border-dashed border-border-strong items-center justify-center flex-row gap-x-2"
              onPress={() => Alert.alert('Nuevo centro', 'Formulario de nuevo centro')}
            >
              <Ionicons name="add-circle-outline" size={18} color="#94A3B8" />
              <AppText variant="bodySM" tone="muted" className="font-medium">Añadir nuevo centro</AppText>
            </Pressable>
          </View>
        )}

        {activeTab === 'usuarios' && (
          <Card variant="elevated" className="py-1">
            {filteredUsuarios.map((u, i) => (
              <View key={u.id}>
                <UsuarioRow user={u} />
                {i < filteredUsuarios.length - 1 && (
                  <View className="h-px bg-border-subtle ml-14" />
                )}
              </View>
            ))}
          </Card>
        )}
      </View>

      {/* Bottom action */}
      <View className="px-5 mt-6 gap-y-3">
        <PrimaryButton
          label="Exportar datos globales"
          onPress={() => Alert.alert('Exportar', 'Generando informe global...')}
          size="lg"
          icon={<Ionicons name="download-outline" size={18} color="white" />}
        />
        <Pressable
          style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
          className="h-14 rounded-2xl border-2 border-error-500 items-center justify-center"
          onPress={() => Alert.alert('Salir', '¿Cerrar sesión de SuperAdmin?', [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Salir', style: 'destructive', onPress: () => {} },
          ])}
        >
          <View className="flex-row items-center gap-x-2">
            <Ionicons name="log-out-outline" size={18} color="#EF4444" />
            <AppText variant="button" tone="danger" className="font-bold">Salir</AppText>
          </View>
        </Pressable>
      </View>

    </ScrollView>
  );
}