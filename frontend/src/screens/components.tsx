import React, { useState } from 'react';
import { Image, Pressable, ScrollView, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { useAppTheme } from '../theme/ThemeContext';
import { AppText } from '../components/ui/AppText';
import { Card, CardFooter } from '../components/ui/Card';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { SecondaryButton } from '../components/ui/SecondaryButton';
import { Badge } from '../components/ui/Badge';
import { Link } from '../components/ui/Link';
import { FormInput, ConfirmPasswordInput, PhoneInput, OtpInput } from '../components/ui/FormInput';
import { InputField } from '../components/ui/InputField';
import { SaveButton } from '../components/ui/SaveButton';
import { UserDisplayRow } from '../components/ui/UserDisplayRow';
import { UserSelectButton } from '../components/ui/UserSelectButton';
import { Heading1, Heading2, Heading3, Body, Caption, Label } from '../components/ui/Typography';

// ─────────────────────────────────────────────
// Helpers de layout del catálogo
// ─────────────────────────────────────────────

function SectionHeader({ title, path }: { title: string; path: string }) {
  return (
    <View className="mb-4">
      <AppText variant="titleMD" tone="default" className="font-bold">
        {title}
      </AppText>
      <AppText variant="caption" tone="muted" className="mt-0.5">
        {path}
      </AppText>
    </View>
  );
}

function Canvas({ children }: { children: React.ReactNode }) {
  return (
    <View className="p-5 bg-background-surface rounded-2xl border border-border-default gap-y-5">
      {children}
    </View>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return (
    <View className="flex-row flex-wrap gap-2 items-center">
      {children}
    </View>
  );
}

function SubLabel({ children }: { children: React.ReactNode }) {
  return (
    <AppText variant="caption" tone="muted" className="uppercase font-semibold tracking-wider mb-1">
      {children}
    </AppText>
  );
}
function NotificationToggleRow({ icon, label, defaultOn }: { icon: string; label: string; defaultOn: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <View className="flex-row items-center gap-x-4 py-3.5">
      <View className="w-9 h-9 rounded-xl bg-1st-100 items-center justify-center">
        <Ionicons name={icon as any} size={17} color="#E89851" />
      </View>
      <AppText variant="body" tone="default" className="flex-1 font-medium">{label}</AppText>
      <Switch
        value={on}
        onValueChange={setOn}
        trackColor={{ false: '#E2E8F0', true: '#E89851' }}
        thumbColor="#fff"
      />
    </View>
  );
}

// ─────────────────────────────────────────────
// Pantalla principal
// ─────────────────────────────────────────────

export default function ComponentsShowcaseScreen() {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [inputValue, setInputValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  const [phoneValue, setPhoneValue] = useState('');

  return (
    <ScrollView
      className="flex-1 bg-background-base"
      contentContainerStyle={{
        paddingTop: insets.top + 24,
        paddingHorizontal: 20,
        paddingBottom: 100,
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* ── CABECERA ── */}
      <View className="mb-10 pb-6 border-b border-border-subtle">
        <AppText variant="displayXL" tone="default" className="font-bold mb-2">
          Design System
        </AppText>
        <AppText variant="body" tone="muted" className="leading-relaxed">
          Catálogo interactivo de componentes. Verifica estilos, estados y 
          dark mode desde aquí.
        </AppText>
      </View>

      {/* ══════════════════════════════════════
          1. TYPOGRAPHY
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="Typography" path="src/components/ui/Typography.tsx" />
        <Canvas>
          <Heading1>Heading 1</Heading1>
          <Heading2>Heading 2</Heading2>
          <Heading3>Heading 3</Heading3>
          <Body>Body — Texto de párrafo estándar para contenido principal.</Body>
          <Label>Label — Etiqueta de formulario o sección</Label>
          <Caption>Caption — Texto auxiliar, metadatos, fechas.</Caption>
        </Canvas>
      </View>

      {/* ══════════════════════════════════════
          2. PRIMARY BUTTON
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="PrimaryButton" path="src/components/ui/PrimaryButton.tsx" />
        <Canvas>
          <SubLabel>Tamaños</SubLabel>
          <PrimaryButton label="Small" size="sm" onPress={() => {}} />
          <PrimaryButton label="Medium (default)" size="md" onPress={() => {}} />
          <PrimaryButton label="Large" size="lg" onPress={() => {}} />

          <SubLabel>Con icono</SubLabel>
          <PrimaryButton
            label="Continuar"
            onPress={() => {}}
            icon={<Ionicons name="arrow-forward" size={18} color="white" />}
          />

          <SubLabel>Estados</SubLabel>
          <PrimaryButton label="Loading..." loading onPress={() => {}} />
          <PrimaryButton label="Disabled" disabled onPress={() => {}} />
        </Canvas>
      </View>

      {/* ══════════════════════════════════════
          3. SECONDARY BUTTON
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="SecondaryButton" path="src/components/ui/SecondaryButton.tsx" />
        <Canvas>
          <SubLabel>Tamaños</SubLabel>
          <SecondaryButton label="Small" size="sm" onPress={() => {}} />
          <SecondaryButton label="Medium (default)" size="md" onPress={() => {}} />
          <SecondaryButton label="Large" size="lg" onPress={() => {}} />

          <SubLabel>Con icono</SubLabel>
          <SecondaryButton
            label="Ver más"
            onPress={() => {}}
            icon={<Ionicons name="chevron-forward" size={18} color="#E89851" />}
          />

          <SubLabel>Estado deshabilitado</SubLabel>
          <SecondaryButton label="No disponible" disabled onPress={() => {}} />
        </Canvas>
      </View>

      {/* ══════════════════════════════════════
          4. SAVE BUTTON
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="SaveButton" path="src/components/ui/SaveButton.tsx" />
        <Canvas>
          <SubLabel>Estado por defecto</SubLabel>
          <SaveButton onPress={() => { }} />

          <SubLabel>Estado deshabilitado</SubLabel>
          <SaveButton disabled onPress={() => { }} />
        </Canvas>
      </View>

      {/* ══════════════════════════════════════
          5. BADGE
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="Badge" path="src/components/ui/Badge.tsx" />
        <Canvas>
          <SubLabel>Variantes</SubLabel>
          <Row>
            <Badge label="Success" variant="success" />
            <Badge label="Warning" variant="warning" />
            <Badge label="Danger"  variant="danger"  />
            <Badge label="Neutral" variant="neutral" />
            <Badge label="Primary" variant="primary" />
          </Row>

          <SubLabel>Uppercase</SubLabel>
          <Row>
            <Badge label="activo"   variant="success" uppercase />
            <Badge label="pendiente" variant="warning" uppercase />
            <Badge label="rechazado" variant="danger"  uppercase />
          </Row>
        </Canvas>
      </View>

      {/* ══════════════════════════════════════
          6. LINK
      ══════════════════════════════════════ */}
    {/* ══════════════════════════════════════
    LINK 
══════════════════════════════════════ */}
<View className="mb-10">
  <SectionHeader title="Link" path="src/components/ui/Link.tsx" />
  <Canvas>

    <SubLabel>Tonos</SubLabel>
    <Link label="Enlace primario"  tone="primary" onPress={() => {}} />
    <Link label="Enlace secundario" tone="muted"  onPress={() => {}} />
    <Link label="Eliminar cuenta"  tone="danger"  onPress={() => {}} />

    <SubLabel>Tamaños</SubLabel>
    <Link label="Small (sm)"  size="sm" onPress={() => {}} />
    <Link label="Medium (md)" size="md" onPress={() => {}} />

    <SubLabel>Sin subrayado</SubLabel>
    <Link label="Ver política de privacidad" underline={false} onPress={() => {}} />

    <SubLabel>Con icono externo</SubLabel>
    <Link label="Abrir en navegador" externalIcon onPress={() => {}} />
    <Link label="Documentación oficial" externalIcon tone="muted" onPress={() => {}} />

    <SubLabel>Estado deshabilitado</SubLabel>
    <Link label="No disponible ahora" disabled onPress={() => {}} />

    <SubLabel>En contexto real</SubLabel>
    <View className="flex-row gap-x-1 flex-wrap">
      <AppText variant="bodySM" tone="muted">¿Ya tienes cuenta?</AppText>
      <Link label="Inicia sesión" size="sm" onPress={() => {}} />
    </View>
    <View className="flex-row gap-x-1 flex-wrap">
      <AppText variant="caption" tone="muted">Al continuar aceptas los</AppText>
      <Link label="Términos de uso" size="sm" tone="muted" onPress={() => {}} />
      <AppText variant="caption" tone="muted">y la</AppText>
      <Link label="Privacidad" size="sm" tone="muted" onPress={() => {}} />
    </View>

  </Canvas>
</View>

     {/* ══════════════════════════════════════
    7. INPUTS
══════════════════════════════════════ */}
<View className="mb-10">
  <SectionHeader title="Inputs" path="src/components/ui/FormInput.tsx" />
  <Canvas>

    <SubLabel>Básico</SubLabel>
    <FormInput
      label="Nombre completo"
      placeholder="Ej. Ana García"
      value={inputValue}
      onChangeText={setInputValue}
      leftIcon={<Ionicons name="person-outline" size={17} color="#94A3B8" />}
    />
<SubLabel>Buscador</SubLabel>
<FormInput
  label="Buscar"
  placeholder="Buscar fichaje, empleado..."
  value={inputValue}
  onChangeText={setInputValue}
  leftIcon={<Ionicons name="search-outline" size={17} color="#94A3B8" />}
  rightIcon={
    inputValue.length > 0
      ? <Pressable onPress={() => setInputValue('')}>
          <Ionicons name="close-circle" size={18} color="#94A3B8" />
        </Pressable>
      : undefined
  }
/>
    <SubLabel>Con estado éxito ✓</SubLabel>
    <FormInput
      label="Email"
      placeholder="tu@correo.com"
      value="ana@fichya.com"
      onChangeText={() => {}}
      leftIcon={<Ionicons name="mail-outline" size={17} color="#94A3B8" />}
      successText="Email verificado correctamente"
    />

    <SubLabel>Con error</SubLabel>
    <FormInput
      label="Email"
      placeholder="tu@correo.com"
      value="ana@"
      onChangeText={() => {}}
      leftIcon={<Ionicons name="mail-outline" size={17} color="#94A3B8" />}
      errorText="El email no tiene un formato válido"
    />

    <SubLabel>Contraseña con ojo</SubLabel>
    <FormInput
      label="Contraseña"
      placeholder="Mínimo 8 caracteres"
      value={passwordValue}
      onChangeText={setPasswordValue}
      isPassword
      leftIcon={<Ionicons name="lock-closed-outline" size={17} color="#94A3B8" />}
      helperText="Usa letras, números y símbolos."
    />

    <SubLabel>Confirmar contraseña</SubLabel>
    <ConfirmPasswordInput password={passwordValue} />

    <SubLabel>Teléfono (+34)</SubLabel>
    <PhoneInput
      value={phoneValue}
      onChangeText={setPhoneValue}
    />

    <SubLabel>Código de verificación OTP</SubLabel>
    <OtpInput
      onComplete={(code) => console.log('Código:', code)}
    />

    <SubLabel>OTP con error</SubLabel>
    <OtpInput
      errorText="Código incorrecto. Inténtalo de nuevo."
    />

  </Canvas>
</View>
   {/* ══════════════════════════════════════
    PROFILE SCREEN PREVIEW
══════════════════════════════════════ */}
<View className="mb-10">
  <SectionHeader title="Profile Screen" path="src/components/ui/ProfileScreen.tsx" />

  {/* Simula la pantalla completa */}
  <View className="rounded-3xl bg-background-base border border-border-default overflow-hidden">

    {/* Top bar */}
    <View className="px-5 pt-5 pb-3 flex-row items-center justify-between">
      <View>
        <AppText variant="titleMD" tone="default" className="font-bold">Mi perfil</AppText>
        <AppText variant="caption" tone="muted">FichYa · Mayo 2026</AppText>
      </View>
      <View className="flex-row items-center gap-x-2">
      <Badge label="Supervisora" variant="neutral" />
        <Pressable className="flex-row items-center gap-x-1.5 px-3 py-1.5 rounded-full bg-1st-500">
          <Ionicons name="pencil" size={13} color="white" />
          <AppText variant="caption" tone="inverse" className="font-semibold">Editar</AppText>
        </Pressable>
      </View>
    </View>

    {/* Avatar + info */}
    <View className="items-center py-5 gap-y-2">
      <View style={{ position: 'relative' }}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/200?img=47' }}
          style={{ width: 88, height: 88, borderRadius: 44 }}
        />
        <Pressable className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-1st-500 border-2 border-background-base items-center justify-center">
          <Ionicons name="camera" size={12} color="white" />
        </Pressable>
      </View>
      <AppText variant="titleMD" tone="default" className="font-bold mt-1">Ana García</AppText>
      <AppText variant="bodySM" tone="muted">ana@fichya.com</AppText>
      <Pressable className="flex-row items-center gap-x-1.5 px-4 py-1.5 rounded-full border border-1st-300 bg-1st-50 mt-1">
        <Ionicons name="image-outline" size={13} color="#E89851" />
        <AppText variant="caption" tone="primary" className="font-semibold">Añadir foto</AppText>
      </Pressable>
    </View>

    {/* Stats */}
    <View className="mx-4 mb-5 rounded-2xl bg-background-surface border border-border-default flex-row">
      {[
        { label: 'Fichajes',   value: '22',  color: 'text-1st-500'     },
        { label: 'Pendientes', value: '1',   color: 'text-error-500'   },
        { label: 'Horas',      value: '176', color: 'text-typography-0'},
        { label: 'Extras',     value: '4h',  color: 'text-green-600'   },
      ].map((s, i) => (
        <View key={s.label} className={`flex-1 items-center py-3 ${i < 3 ? 'border-r border-border-subtle' : ''}`}>
          <AppText variant="titleMD" className={`font-bold ${s.color}`}>{s.value}</AppText>
          <AppText variant="caption" tone="muted" className="mt-0.5">{s.label}</AppText>
        </View>
      ))}
    </View>

    {/* Info rows */}
    <View className="mx-4 mb-4 rounded-2xl bg-background-surface border border-border-default py-1">
      {[
        { icon: 'person-outline',   bg: 'bg-1st-100',   color: '#E89851', label: 'Nombre',    value: 'Ana García'      },
        { icon: 'briefcase-outline',bg: 'bg-slate-100', color: '#64748b', label: 'Cargo',     value: 'Supervisora'     },
        { icon: 'mail-outline',     bg: 'bg-blue-100',  color: '#3b82f6', label: 'Email',     value: 'ana@fichya.com'  },
        { icon: 'calendar-outline', bg: 'bg-amber-100', color: '#f59e0b', label: 'Nacimiento',value: '15/04/1992'      },
        { icon: 'shield-checkmark-outline', bg: 'bg-green-100', color: '#16a34a', label: '2FA', value: 'Activado'      },
      ].map((row, i, arr) => (
        <View key={row.label}>
          <View className="flex-row items-center gap-x-3 px-4 py-3">
            <View className={`w-8 h-8 rounded-xl ${row.bg} items-center justify-center`}>
              <Ionicons name={row.icon as any} size={15} color={row.color} />
            </View>
            <AppText variant="bodySM" tone="default" className="flex-1 font-medium">{row.label}</AppText>
            <View className="flex-row items-center gap-x-1">
              <AppText variant="caption" tone="muted">{row.value}</AppText>
              <Ionicons name="chevron-forward" size={13} color="#94A3B8" />
            </View>
          </View>
          {i < arr.length - 1 && <View className="h-px bg-border-subtle ml-14" />}
        </View>
      ))}
    </View>

    {/* Notificaciones */}
    <View className="mx-4 mb-4 rounded-2xl bg-background-surface border border-border-default py-1">
      <View className="px-4 pt-2 pb-1">
        <AppText variant="caption" tone="muted" className="uppercase tracking-widest font-semibold">Notificaciones</AppText>
      </View>
      {[
        { icon: 'document-text-outline', bg: 'bg-1st-100',    color: '#E89851', label: 'Fichajes', on: true  },
        { icon: 'mail-outline',          bg: 'bg-blue-100',   color: '#3b82f6', label: 'Email',    on: false },
        { icon: 'chatbubble-outline',    bg: 'bg-purple-100', color: '#8b5cf6', label: 'SMS',      on: false },
      ].map((item, i, arr) => {
        const [on, setOn] = useState(item.on);
        return (
          <View key={item.label}>
            <View className="flex-row items-center gap-x-3 px-4 py-3">
              <View className={`w-8 h-8 rounded-xl ${item.bg} items-center justify-center`}>
                <Ionicons name={item.icon as any} size={15} color={item.color} />
              </View>
              <AppText variant="bodySM" tone="default" className="flex-1 font-medium">{item.label}</AppText>
              <Switch value={on} onValueChange={setOn}
                trackColor={{ false: '#E2E8F0', true: '#E89851' }} thumbColor="#fff" />
            </View>
            {i < arr.length - 1 && <View className="h-px bg-border-subtle ml-14" />}
          </View>
        );
      })}
    </View>

    {/* Acciones */}
    <View className="mx-4 mb-5 gap-y-3">
      <PrimaryButton label="Guardar cambios" onPress={() => {}} size="lg" />
      <Pressable
        style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
        className="h-14 rounded-2xl border-2 border-error-500 items-center justify-center"
      >
        <View className="flex-row items-center gap-x-2">
          <Ionicons name="log-out-outline" size={18} color="#EF4444" />
          <AppText variant="button" tone="danger" className="font-bold">Cerrar sesión</AppText>
        </View>
      </Pressable>
    </View>

  </View>
</View>

      {/* ══════════════════════════════════════
          8. CARDS
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="Card" path="src/components/ui/Card.tsx" />
        <Canvas>

          {/* Default */}
          <SubLabel>Default con Footer</SubLabel>
          <Card>
            <View className="flex-row items-center gap-x-3 mb-3">
              <View className="w-10 h-10 rounded-full bg-1st-100 items-center justify-center">
                <Ionicons name="location-outline" size={20} color="#E89851" />
              </View>
              <View className="flex-1">
                <AppText variant="titleMD" tone="default">Mountain Adventure</AppText>
                <AppText variant="caption" tone="muted">Sierra Nevada · 2 días</AppText>
              </View>
              <Badge label="Activo" variant="success" uppercase />
            </View>
            <AppText variant="bodySM" tone="muted" className="leading-relaxed">
              Explora experiencias premium al aire libre con guías certificados y equipamiento incluido.
            </AppText>
            <CardFooter>
              <AppText variant="caption" tone="muted">Próximo: 15 Jun</AppText>
              <Link label="Ver detalles" tone="primary" onPress={() => {}} />
            </CardFooter>
          </Card>

          {/* Elevated */}
          <SubLabel>Elevated</SubLabel>
          <Card variant="elevated">
            <View className="flex-row items-start justify-between mb-2">
              <AppText variant="titleMD" tone="default">Resumen mensual</AppText>
              <Badge label="Mayo" variant="neutral" />
            </View>
            <View className="flex-row gap-x-6 mt-2">
              <View>
                <AppText variant="caption" tone="muted" className="uppercase tracking-wider">Fichas</AppText>
                <AppText variant="titleLG" tone="default" className="font-bold">128</AppText>
              </View>
              <View>
                <AppText variant="caption" tone="muted" className="uppercase tracking-wider">Pendientes</AppText>
                <AppText variant="titleLG" tone="danger" className="font-bold">4</AppText>
              </View>
              <View>
                <AppText variant="caption" tone="muted" className="uppercase tracking-wider">Completadas</AppText>
                <AppText variant="titleLG" tone="primary" className="font-bold">124</AppText>
              </View>
            </View>
          </Card>

          {/* Outlined */}
          <SubLabel>Outlined</SubLabel>
          <Card variant="outlined">
            <View className="flex-row items-center gap-x-3">
              <Ionicons name="alert-circle-outline" size={22} color="#E89851" />
              <View className="flex-1">
                <AppText variant="bodySM" tone="default" className="font-semibold">Acción requerida</AppText>
                <AppText variant="caption" tone="muted">Completa tu perfil para continuar.</AppText>
              </View>
            </View>
          </Card>

          {/* Filled */}
          <SubLabel>Filled</SubLabel>
          <Card variant="filled">
            <View className="flex-row items-center gap-x-3">
              <Ionicons name="checkmark-circle-outline" size={22} color="#16a34a" />
              <AppText variant="bodySM" tone="default">Pago procesado correctamente.</AppText>
            </View>
          </Card>

          {/* Pressable */}
          <SubLabel>Pressable (tappable)</SubLabel>
          <Card onPress={() => {}}>
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-x-3">
                <View className="w-9 h-9 rounded-xl bg-1st-500 items-center justify-center">
                  <Ionicons name="document-text-outline" size={18} color="white" />
                </View>
                <View>
                  <AppText variant="bodySM" tone="default" className="font-semibold">Ficha #2024-087</AppText>
                  <AppText variant="caption" tone="muted">Modificado hace 2h</AppText>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
            </View>
          </Card>

        </Canvas>
      </View>

      {/* ══════════════════════════════════════
          9. USUARIOS (Display & Select)
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="Componentes de Usuario" path="src/components/ui/" />
        <Canvas>
          <SubLabel>UserDisplayRow</SubLabel>
          <UserDisplayRow
            name="Herland Antezana"
            avatar="https://i.pravatar.cc/300"
            onPress={() => { }}
          />

          <SubLabel>UserSelectButton</SubLabel>
          <UserSelectButton onPress={() => { }} />
        </Canvas>
      </View>

    </ScrollView>
  );
}