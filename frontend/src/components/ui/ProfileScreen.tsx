import React, { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  Switch,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from './AppText';
import { PrimaryButton } from './PrimaryButton';
import { FormInput } from './FormInput';
import { Card } from './Card';
import { Badge } from './Badge';
import { Link } from './Link';

// ─────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: string }) {
  return (
    <AppText
      variant="caption"
      tone="muted"
      className="uppercase tracking-widest font-semibold mb-3 ml-1"
    >
      {children}
    </AppText>
  );
}

interface SettingsRowProps {
  icon: string;
  iconColor?: string;
  iconBg?: string;
  label: string;
  value?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  destructive?: boolean;
}

function SettingsRow({
  icon,
  iconColor = '#E89851',
  iconBg = 'bg-1st-100',
  label,
  value,
  onPress,
  rightElement,
  destructive = false,
}: SettingsRowProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed && onPress ? 0.7 : 1 })}
      className="flex-row items-center gap-x-4 py-3.5"
    >
      <View className={`w-9 h-9 rounded-xl ${iconBg} items-center justify-center`}>
        <Ionicons name={icon as any} size={17} color={iconColor} />
      </View>
      <AppText
        variant="body"
        className={`flex-1 font-medium ${destructive ? 'text-error-500' : 'text-typography-0'}`}
      >
        {label}
      </AppText>
      {rightElement ? (
        rightElement
      ) : value ? (
        <View className="flex-row items-center gap-x-1">
          <AppText variant="bodySM" tone="muted">{value}</AppText>
          {onPress && <Ionicons name="chevron-forward" size={14} color="#94A3B8" />}
        </View>
      ) : onPress ? (
        <Ionicons name="chevron-forward" size={14} color="#94A3B8" />
      ) : null}
    </Pressable>
  );
}

function Divider() {
  return <View className="h-px bg-border-subtle ml-14" />;
}

// ─────────────────────────────────────────────────────────
// Avatar with photo support
// ─────────────────────────────────────────────────────────

function Avatar({
  name,
  photoUri,
  size = 96,
  editMode,
  onAddPhoto,
}: {
  name: string;
  photoUri?: string;
  size?: number;
  editMode: boolean;
  onAddPhoto: () => void;
}) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <View style={{ alignItems: 'center' }}>
      <View style={{ position: 'relative' }}>
        {/* Photo or initials */}
        {photoUri ? (
          <Image
            source={{ uri: photoUri }}
            style={{ width: size, height: size, borderRadius: size / 2 }}
          />
        ) : (
          <View
            style={{ width: size, height: size, borderRadius: size / 2 }}
            className="bg-1st-500 items-center justify-center"
          >
            <AppText
              variant="titleLG"
              tone="inverse"
              className="font-bold"
              style={{ fontSize: size * 0.33 }}
            >
              {initials}
            </AppText>
          </View>
        )}

        {/* Camera bubble — always visible */}
        <Pressable
          onPress={onAddPhoto}
          style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}
          className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-1st-500 border-2 border-background-base items-center justify-center"
        >
          <Ionicons name="camera" size={14} color="white" />
        </Pressable>
      </View>

      {/* Add / Change photo text */}
      <Pressable
        onPress={onAddPhoto}
        style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
        className="mt-4 flex-row items-center gap-x-1.5 px-4 py-1.5 rounded-full border border-1st-300 bg-1st-50"
      >
        <Ionicons name="image-outline" size={14} color="#E89851" />
        <AppText variant="caption" tone="primary" className="font-semibold">
          {photoUri ? 'Cambiar foto' : 'Añadir foto'}
        </AppText>
      </Pressable>
    </View>
  );
}

// ─────────────────────────────────────────────────────────
// Stats bar — fichajes del mes
// ─────────────────────────────────────────────────────────

function StatsBar() {
  const stats = [
    { label: 'Fichajes',   value: '22',  color: 'text-1st-500'   },
    { label: 'Pendientes', value: '1',   color: 'text-error-500' },
    { label: 'Horas',      value: '176', color: 'text-typography-0' },
    { label: 'Extras',     value: '4h',  color: 'text-green-600' },
  ];

  return (
    <View className="mx-5 mb-6 rounded-2xl bg-background-surface border border-border-default flex-row">
      {stats.map((s, i) => (
        <View
          key={s.label}
          className={`flex-1 items-center py-4 ${i < stats.length - 1 ? 'border-r border-border-subtle' : ''}`}
        >
          <AppText variant="titleMD" className={`font-bold ${s.color}`}>{s.value}</AppText>
          <AppText variant="caption" tone="muted" className="mt-0.5">{s.label}</AppText>
        </View>
      ))}
    </View>
  );
}

// ─────────────────────────────────────────────────────────
// Edit mode banner
// ─────────────────────────────────────────────────────────

function EditModeBanner() {
  return (
    <View className="mx-5 mb-4 px-4 py-2.5 rounded-xl bg-1st-50 border border-1st-200 flex-row items-center gap-x-2">
      <Ionicons name="create-outline" size={15} color="#E89851" />
      <AppText variant="caption" tone="primary" className="font-medium flex-1">
        Modo edición activo — toca Guardar para aplicar los cambios.
      </AppText>
    </View>
  );
}

// ─────────────────────────────────────────────────────────
// Main Screen
// ─────────────────────────────────────────────────────────

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();

  // Edit mode
  const [editMode, setEditMode] = useState(false);

  // Real values
  const [name,      setName]      = useState('Ana García');
  const [email,     setEmail]     = useState('ana@fichya.com');
  const [birthDate, setBirthDate] = useState('15/04/1992');
  const [role,      setRole]      = useState('Empleada');
  const [photoUri,  setPhotoUri]  = useState<string | undefined>(
    'https://i.pravatar.cc/200?img=47'
  );

  // Draft values (edited but not saved yet)
  const [draftName,      setDraftName]      = useState(name);
  const [draftEmail,     setDraftEmail]     = useState(email);
  const [draftPassword,  setDraftPassword]  = useState('');
  const [draftBirthDate, setDraftBirthDate] = useState(birthDate);
  const [draftRole,      setDraftRole]      = useState(role);

  // Notifications
  const [fichajesEnabled, setFichajesEnabled] = useState(true);
  const [emailEnabled,    setEmailEnabled]    = useState(false);
  const [smsEnabled,      setSmsEnabled]      = useState(false);

  const [saving, setSaving] = useState(false);

  const handleEdit = () => {
    setDraftName(name);
    setDraftEmail(email);
    setDraftPassword('');
    setDraftBirthDate(birthDate);
    setDraftRole(role);
    setEditMode(true);
  };

  const handleCancel = () => setEditMode(false);

  const handleSave = async () => {
    if (!draftName.trim() || !draftEmail.trim()) {
      Alert.alert('Error', 'El nombre y el email son obligatorios.');
      return;
    }
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1200));
    setName(draftName);
    setEmail(draftEmail);
    setBirthDate(draftBirthDate);
    setRole(draftRole);
    setSaving(false);
    setEditMode(false);
    Alert.alert('✓ Guardado', 'Tu perfil ha sido actualizado.');
  };

  const handleAddPhoto = () => {
    Alert.alert('Foto de perfil', 'Elige una opción', [
      { text: 'Cámara',  onPress: () => setPhotoUri('https://i.pravatar.cc/200?img=12') },
      { text: 'Galería', onPress: () => setPhotoUri('https://i.pravatar.cc/200?img=32') },
      { text: 'Eliminar foto', style: 'destructive', onPress: () => setPhotoUri(undefined) },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  };

  const handleLogout = () => {
    Alert.alert('Cerrar sesión', '¿Seguro que quieres salir?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Salir', style: 'destructive', onPress: () => {} },
    ]);
  };

  return (
    <ScrollView
      className="flex-1 bg-background-base"
      contentContainerStyle={{
        paddingTop: insets.top + 8,
        paddingBottom: insets.bottom + 48,
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* ── TOP BAR ── */}
      <View className="px-5 pt-2 mb-6 flex-row items-center justify-between">
        <View>
          <AppText variant="titleLG" tone="default" className="font-bold">Mi perfil</AppText>
          <AppText variant="caption" tone="muted">FichYa · {new Date().toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}</AppText>
        </View>

        <View className="flex-row items-center gap-x-2">
          <Badge label="Pro" variant="primary" uppercase />
          {editMode ? (
            <Pressable
              onPress={handleCancel}
              style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
              className="flex-row items-center gap-x-1.5 px-3 py-1.5 rounded-full border border-border-default bg-background-surface"
            >
              <Ionicons name="close" size={14} color="#64748B" />
              <AppText variant="caption" tone="muted" className="font-semibold">Cancelar</AppText>
            </Pressable>
          ) : (
            <Pressable
              onPress={handleEdit}
              style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
              className="flex-row items-center gap-x-1.5 px-3 py-1.5 rounded-full bg-1st-500"
            >
              <Ionicons name="pencil" size={13} color="white" />
              <AppText variant="caption" tone="inverse" className="font-semibold">Editar</AppText>
            </Pressable>
          )}
        </View>
      </View>

      {/* Edit banner */}
      {editMode && <EditModeBanner />}

      {/* ── AVATAR ── */}
      <View className="items-center mb-6">
        <Avatar
          name={name}
          photoUri={photoUri}
          size={100}
          editMode={editMode}
          onAddPhoto={handleAddPhoto}
        />
        <View className="items-center mt-4 gap-y-1">
          <AppText variant="titleMD" tone="default" className="font-bold">{name}</AppText>
          <AppText variant="bodySM" tone="muted">{email}</AppText>
          <View className="mt-1">
            <Badge label={role} variant="neutral" />
          </View>
        </View>
      </View>

      {/* ── STATS BAR ── */}
      <StatsBar />

      {/* ── PERSONAL INFO ── */}
      <View className="px-5 mb-6">
        <SectionLabel>Información personal</SectionLabel>
        <Card variant="elevated" className="gap-y-4">
          <FormInput
            label="Nombre completo"
            value={editMode ? draftName : name}
            onChangeText={setDraftName}
            placeholder="Tu nombre"
            editable={editMode}
            leftIcon={<Ionicons name="person-outline" size={17} color="#94A3B8" />}
          />
          <FormInput
            label="Cargo / Rol"
            value={editMode ? draftRole : role}
            onChangeText={setDraftRole}
            placeholder="Ej. Empleado, Supervisor..."
            editable={editMode}
            leftIcon={<Ionicons name="briefcase-outline" size={17} color="#94A3B8" />}
          />
          <FormInput
            label="Correo electrónico"
            value={editMode ? draftEmail : email}
            onChangeText={setDraftEmail}
            placeholder="tu@correo.com"
            keyboardType="email-address"
            autoCapitalize="none"
            editable={editMode}
            leftIcon={<Ionicons name="mail-outline" size={17} color="#94A3B8" />}
          />
          <FormInput
            label="Fecha de nacimiento"
            value={editMode ? draftBirthDate : birthDate}
            onChangeText={setDraftBirthDate}
            placeholder="DD/MM/AAAA"
            editable={editMode}
            leftIcon={<Ionicons name="calendar-outline" size={17} color="#94A3B8" />}
            helperText={editMode ? 'Formato: DD/MM/AAAA' : undefined}
          />
        </Card>
      </View>

      {/* ── SECURITY ── */}
      <View className="px-5 mb-6">
        <SectionLabel>Seguridad</SectionLabel>
        <Card variant="elevated">
          <FormInput
            label="Nueva contraseña"
            value={editMode ? draftPassword : ''}
            onChangeText={setDraftPassword}
            placeholder={editMode ? 'Mínimo 8 caracteres' : '••••••••'}
            isPassword
            editable={editMode}
            leftIcon={<Ionicons name="lock-closed-outline" size={17} color="#94A3B8" />}
            helperText={editMode ? 'Deja vacío para no cambiarla.' : undefined}
          />
          <View className="mt-4">
            <SettingsRow
              icon="shield-checkmark-outline"
              iconBg="bg-green-100"
              iconColor="#16a34a"
              label="Autenticación en dos pasos"
              value="Activado"
              onPress={editMode ? () => {} : undefined}
            />
          </View>
        </Card>
      </View>

      {/* ── NOTIFICATIONS ── */}
      <View className="px-5 mb-6">
        <SectionLabel>Notificaciones</SectionLabel>
        <Card variant="elevated" className="py-1">
          <SettingsRow
            icon="document-text-outline"
            iconBg="bg-1st-100"
            iconColor="#E89851"
            label="Fichajes"
            rightElement={
              <Switch value={fichajesEnabled} onValueChange={setFichajesEnabled}
                trackColor={{ false: '#E2E8F0', true: '#E89851' }} thumbColor="#fff" />
            }
          />
          <Divider />
          <SettingsRow
            icon="mail-outline"
            iconBg="bg-blue-100"
            iconColor="#3b82f6"
            label="Email"
            rightElement={
              <Switch value={emailEnabled} onValueChange={setEmailEnabled}
                trackColor={{ false: '#E2E8F0', true: '#E89851' }} thumbColor="#fff" />
            }
          />
          <Divider />
          <SettingsRow
            icon="chatbubble-outline"
            iconBg="bg-purple-100"
            iconColor="#8b5cf6"
            label="SMS"
            rightElement={
              <Switch value={smsEnabled} onValueChange={setSmsEnabled}
                trackColor={{ false: '#E2E8F0', true: '#E89851' }} thumbColor="#fff" />
            }
          />
        </Card>
      </View>

      {/* ── PREFERENCES ── */}
      <View className="px-5 mb-8">
        <SectionLabel>Preferencias</SectionLabel>
        <Card variant="elevated" className="py-1">
          <SettingsRow icon="language-outline" iconBg="bg-sky-100" iconColor="#0ea5e9"
            label="Idioma" value="Español" onPress={() => {}} />
          <Divider />
          <SettingsRow icon="moon-outline" iconBg="bg-slate-100" iconColor="#64748b"
            label="Apariencia" value="Sistema" onPress={() => {}} />
          <Divider />
          <SettingsRow icon="help-circle-outline" iconBg="bg-amber-100" iconColor="#f59e0b"
            label="Centro de ayuda" onPress={() => {}} />
        </Card>
      </View>

      {/* ── ACTIONS ── */}
      <View className="px-5 gap-y-3">

        {/* SAVE — top action */}
        <PrimaryButton
          label={saving ? 'Guardando...' : 'Guardar cambios'}
          loading={saving}
          onPress={handleSave}
          size="lg"
        />

        {/* LOGOUT — only when not editing */}
        {!editMode && (
          <Pressable
            onPress={handleLogout}
            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
            className="h-14 rounded-2xl border-2 border-error-500 items-center justify-center"
          >
            <View className="flex-row items-center gap-x-2">
              <Ionicons name="log-out-outline" size={18} color="#EF4444" />
              <AppText variant="button" tone="danger" className="font-bold">Cerrar sesión</AppText>
            </View>
          </Pressable>
        )}

        {/* Footer */}
        <View className="items-center pt-4 gap-y-1">
          <AppText variant="caption" tone="muted">FichYa v1.0.0</AppText>
          <View className="flex-row gap-x-3">
            <Link label="Términos"   size="sm" tone="muted" underline={false} onPress={() => {}} />
            <AppText variant="caption" tone="muted">·</AppText>
            <Link label="Privacidad" size="sm" tone="muted" underline={false} onPress={() => {}} />
            <AppText variant="caption" tone="muted">·</AppText>
            <Link label="Licencias"  size="sm" tone="muted" underline={false} onPress={() => {}} />
          </View>
        </View>

      </View>
    </ScrollView>
  );
}