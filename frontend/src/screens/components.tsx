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
import { EmployeeCard } from '../components/ui/EmployeeCard';
import { FichajeRow } from '../components/ui/FichajeRow';
import { CentroCard } from '../components/ui/CentroCard';
import { StatsBar } from '../components/ui/StatsBar';
import { TabBar } from '../components/ui/TabBar';
import { SearchBar } from '../components/ui/SearchBar';

import {
  ScreenHeader,
  FilterBar,
  FichajeEditRow,
  EmployeeStatusRow,
  UserRoleRow,
  PendingApprovalRow,
} from '../components/ui/AdminComponents';
/* >>>>>>> 37d0123 (Add AdminComp..) */

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

function SectionHeader({ title, path }: { title: string; path: string }) {
  return (
    <View className="mb-4">
      <AppText variant="titleMD" tone="default" className="font-bold">{title}</AppText>
      <AppText variant="caption" tone="muted" className="mt-0.5">{path}</AppText>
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
// Main Screen
// ─────────────────────────────────────────────

export default function ComponentsShowcaseScreen() {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [inputValue, setInputValue]   = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  const [phoneValue, setPhoneValue]   = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [activeTab, setActiveTab] = useState('empleados');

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
        <AppText variant="displayXL" tone="default" className="font-bold mb-2">Design System</AppText>
        <AppText variant="body" tone="muted" className="leading-relaxed">
          Catálogo interactivo de componentes. Verifica estilos, estados y dark mode desde aquí.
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
          <PrimaryButton label="Continuar" onPress={() => {}} icon={<Ionicons name="arrow-forward" size={18} color="white" />} />
          <SubLabel>Estados</SubLabel>
          <PrimaryButton label="Loading..." loading onPress={() => { }} />
          <PrimaryButton label="Disabled" disabled onPress={() => { }} />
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
          <SecondaryButton label="Ver más" onPress={() => {}} icon={<Ionicons name="chevron-forward" size={18} color="#E89851" />} />
          <SubLabel>Deshabilitado</SubLabel>
          <SecondaryButton label="No disponible" disabled onPress={() => {}} />
        </Canvas>
      </View>

      {/* ══════════════════════════════════════
          4. SAVE BUTTON
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="SaveButton" path="src/components/ui/SaveButton.tsx" />
        <Canvas>
          <SubLabel>Por defecto</SubLabel>
          <SaveButton onPress={() => {}} />
          <SubLabel>Deshabilitado</SubLabel>
          <SaveButton disabled onPress={() => {}} />
        </Canvas>
      </View>




      {/* ══════════════════════════════════════
    UserSelect — Dropdown completo
══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader
          title="UserSelect"
          path="src/components/ui/UserSelect.tsx"
        />

        <Canvas>
          <UserSelect
            users={[
              { id: "1", name: "Helena Hills" },
              { id: "2", name: "Carlos Pérez" },
              { id: "3", name: "María López" },
            ]}
          />
        </Canvas>
      </View>



      {/* ══════════════════════════════════════
    FICHAR BUTTON (CIRCULAR REAL)
══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader
          title="FicharButton"
          path="src/components/ui/FicharButton.tsx"
        />

        <Canvas>
          <SubLabel>Entrada</SubLabel>
          <FicharButton
            type="entrada"
            hour="9:41"
            date="Martes, 29 de Abril de 2026"
            onPress={() => { }}
          />

          <SubLabel>Salida</SubLabel>
          <FicharButton
            type="salida"
            hour="9:41"
            date="Martes, 29 de Abril de 2026"
            onPress={() => { }}
          />

          <SubLabel>Deshabilitado</SubLabel>
          <FicharButton
            type="disabled"
            hour="--:--"
            date="No disponible"
          />
        </Canvas>
      </View>


      {/*    ══════════════════════════════════════
             2FA — Paso del Código (OTP)
             ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader
          title="TwoFactorStep"
          path="src/components/ui/TwoFactorStep.tsx"
        />

        <Canvas>
          <TwoFactorStep
            code=""
            onChangeCode={() => { }}
            onSubmit={() => { }}
          />
        </Canvas>
      </View>



      {/* ══════════════════════════════════════
    2FA — Final (Check Verde)
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader
          title="TwoFactorSuccess"
          path="src/components/ui/TwoFactorSuccess.tsx"
        />

        <Canvas>
          <TwoFactorSuccess onContinue={() => { }} />
        </Canvas>
      </View>



      {/* ══════════════════════════════════════
    TopTabs — Interactivo
══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader
          title="TopTabs"
          path="src/components/ui/TopTabs.tsx"
        />

        <Canvas>
          {(() => {
            const [active, setActive] = React.useState("historial");

            return (
              <TopTabs
                tabs={[
                  { key: "historial", label: "Historial" },
                  { key: "perfil", label: "Perfil" },
                  { key: "ajustes", label: "Ajustes" },
                  { key: "notificaciones", label: "Notificaciones" },
                ]}
                active={active}
                onChange={setActive}
              />
            );
          })()}
        </Canvas>
      </View>


      {/* ══════════════════════════════════════
    Toggle — Interruptor ON/OFF
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader
          title="Toggle"
          path="src/components/ui/Toggle.tsx"
        />

        <Canvas>
          {(() => {
            const [enabled, setEnabled] = React.useState(true);

            return (
              <View className="flex-row items-center gap-4">
                <Toggle value={enabled} onChange={setEnabled} />
                <AppText variant="body">Notificar Fichajes</AppText>
              </View>
            );
          })()}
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
            <Badge label="Danger" variant="danger" />
            <Badge label="Neutral" variant="neutral" />
            <Badge label="Primary" variant="primary" />
          </Row>
          <SubLabel>Uppercase</SubLabel>
          <Row>
            <Badge label="activo" variant="success" uppercase />
            <Badge label="pendiente" variant="warning" uppercase />
            <Badge label="rechazado" variant="danger" uppercase />
          </Row>
        </Canvas>
      </View>

      {/* ══════════════════════════════════════
          6. LINK
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="Link" path="src/components/ui/Link.tsx" />
        <Canvas>
          <SubLabel>Tonos</SubLabel>
          <Link label="Enlace primario"   tone="primary" onPress={() => {}} />
          <Link label="Enlace secundario" tone="muted"   onPress={() => {}} />
          <Link label="Eliminar cuenta"   tone="danger"  onPress={() => {}} />
          <SubLabel>Tamaños</SubLabel>
          <Link label="Small (sm)"  size="sm" onPress={() => {}} />
          <Link label="Medium (md)" size="md" onPress={() => {}} />
          <SubLabel>Sin subrayado</SubLabel>
          <Link label="Ver política de privacidad" underline={false} onPress={() => {}} />
          <SubLabel>Con icono externo</SubLabel>
          <Link label="Abrir en navegador"    externalIcon onPress={() => {}} />
          <Link label="Documentación oficial" externalIcon tone="muted" onPress={() => {}} />
          <SubLabel>Deshabilitado</SubLabel>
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
          <SubLabel>Con éxito ✓</SubLabel>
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
          <PhoneInput value={phoneValue} onChangeText={setPhoneValue} />
          <SubLabel>Código OTP</SubLabel>
          <OtpInput onComplete={(code) => console.log('Código:', code)} />
          <SubLabel>OTP con error</SubLabel>
          <OtpInput errorText="Código incorrecto. Inténtalo de nuevo." />
        </Canvas>
      </View>

      {/* ══════════════════════════════════════
          8. PROFILE SCREEN PREVIEW
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="Profile Screen" path="src/components/ui/ProfileScreen.tsx" />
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

          {/* Avatar */}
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
              { icon: 'person-outline',           bg: 'bg-1st-100',   color: '#E89851', label: 'Nombre',     value: 'Ana García'    },
              { icon: 'briefcase-outline',         bg: 'bg-slate-100', color: '#64748b', label: 'Cargo',      value: 'Supervisora'   },
              { icon: 'mail-outline',              bg: 'bg-blue-100',  color: '#3b82f6', label: 'Email',      value: 'ana@fichya.com'},
              { icon: 'calendar-outline',          bg: 'bg-amber-100', color: '#f59e0b', label: 'Nacimiento', value: '15/04/1992'    },
              { icon: 'shield-checkmark-outline',  bg: 'bg-green-100', color: '#16a34a', label: '2FA',        value: 'Activado'      },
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

          {/* Notificaciones — SIN useState dentro de map */}
          <View className="mx-4 mb-4 rounded-2xl bg-background-surface border border-border-default py-1">
            <View className="px-4 pt-2 pb-1">
              <AppText variant="caption" tone="muted" className="uppercase tracking-widest font-semibold">Notificaciones</AppText>
            </View>
            <NotificationToggleRow icon="document-text-outline" label="Fichajes" defaultOn={true}  />
            <View className="h-px bg-border-subtle ml-14" />
            <NotificationToggleRow icon="mail-outline"          label="Email"    defaultOn={false} />
            <View className="h-px bg-border-subtle ml-14" />
            <NotificationToggleRow icon="chatbubble-outline"    label="SMS"      defaultOn={false} />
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
          9. CARDS — Fichajes
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="Card" path="src/components/ui/Card.tsx" />
        <Canvas>
          <SubLabel>Fichaje en curso</SubLabel>
          <Card variant="elevated">
            <View className="flex-row items-center justify-between mb-3">
              <View className="flex-row items-center gap-x-2">
                <View className="w-2 h-2 rounded-full bg-green-500" />
                <AppText variant="bodySM" tone="muted" className="font-medium">En curso</AppText>
              </View>
              <Badge label="Hoy" variant="success" />
            </View>
            <View className="flex-row items-end justify-between">
              <View>
                <AppText variant="caption" tone="muted" className="uppercase tracking-wider mb-1">Tiempo trabajado</AppText>
                <AppText variant="titleLG" tone="default" className="font-bold text-3xl">07:42:15</AppText>
              </View>
              <View className="items-end">
                <AppText variant="caption" tone="muted">Entrada</AppText>
                <AppText variant="bodySM" tone="default" className="font-semibold">08:00</AppText>
              </View>
            </View>
          </Card>

          <SubLabel>Tarjeta de empleado</SubLabel>
          <Card onPress={() => {}}>
            <View className="flex-row items-center gap-x-3">
              <View className="w-11 h-11 rounded-full bg-1st-500 items-center justify-center">
                <AppText variant="bodySM" tone="inverse" className="font-bold">AG</AppText>
              </View>
              <View className="flex-1">
                <AppText variant="bodySM" tone="default" className="font-semibold">Ana García</AppText>
                <AppText variant="caption" tone="muted">Supervisora · Turno mañana</AppText>
              </View>
              <View className="items-end gap-y-1">
                <Badge label="Activa" variant="success" />
                <AppText variant="caption" tone="muted">08:00 - 16:00</AppText>
              </View>
            </View>
            <AppText variant="bodySM" tone="muted" className="leading-relaxed">
              Explora experiencias premium al aire libre con guías certificados y equipamiento incluido.
            </AppText>
            <CardFooter>
              <AppText variant="caption" tone="muted">Próximo: 15 Jun</AppText>
              <Link label="Ver detalles" tone="primary" onPress={() => { }} />
            </CardFooter>
          </Card>

          <SubLabel>Resumen del día</SubLabel>
          <Card variant="elevated">
            <View className="flex-row items-center justify-between mb-4">
              <AppText variant="titleMD" tone="default" className="font-bold">Hoy</AppText>
              <AppText variant="caption" tone="muted">Miércoles, 14 May</AppText>
            </View>
            <View className="flex-row justify-between">
              {[
                { label: 'Entrada',  value: '08:00',  icon: 'log-in-outline',  color: '#22c55e' },
                { label: 'Salida',   value: '—',      icon: 'log-out-outline', color: '#94A3B8' },
                { label: 'Descanso', value: '30m',    icon: 'cafe-outline',    color: '#E89851' },
                { label: 'Total',    value: '7h 42m', icon: 'time-outline',    color: '#3b82f6' },
              ].map((item) => (
                <View key={item.label} className="items-center gap-y-1">
                  <View className="w-9 h-9 rounded-xl bg-background-subtle items-center justify-center">
                    <Ionicons name={item.icon as any} size={17} color={item.color} />
                  </View>
                  <AppText variant="caption" tone="default" className="font-bold">{item.value}</AppText>
                  <AppText variant="caption" tone="muted">{item.label}</AppText>
                </View>
              ))}
            </View>
          </Card>

          <SubLabel>Fichaje pendiente</SubLabel>
          <Card variant="outlined">
            <View className="flex-row items-center gap-x-3">
              <View className="w-9 h-9 rounded-xl bg-amber-100 items-center justify-center">
                <Ionicons name="warning-outline" size={18} color="#f59e0b" />
              </View>
              <View className="flex-1">
                <AppText variant="bodySM" tone="default" className="font-semibold">Fichaje incompleto</AppText>
                <AppText variant="caption" tone="muted">Ayer no registraste la salida.</AppText>
              </View>
              <Link label="Corregir" tone="primary" size="sm" onPress={() => {}} />
            </View>
          </Card>

          <SubLabel>Resumen mensual</SubLabel>
          <Card variant="elevated">
            <View className="flex-row items-center justify-between mb-3">
              <AppText variant="titleMD" tone="default" className="font-bold">Mayo 2026</AppText>
              <Badge label="En curso" variant="primary" />
            </View>
            <View className="flex-row gap-x-4">
              {[
                { label: 'Días',      value: '14',   color: 'text-typography-0' },
                { label: 'Horas',     value: '109h', color: 'text-1st-500'      },
                { label: 'Extras',    value: '+3h',  color: 'text-green-600'    },
                { label: 'Ausencias', value: '0',    color: 'text-typography-0' },
              ].map((s) => (
                <View key={s.label} className="flex-1 items-center">
                  <AppText variant="titleMD" className={`font-bold ${s.color}`}>{s.value}</AppText>
                  <AppText variant="caption" tone="muted" className="mt-0.5 text-center">{s.label}</AppText>
                </View>
              ))}
            </View>
          </Card>

          <SubLabel>Turno programado</SubLabel>
          <Card onPress={() => {}}>
            <View className="flex-row items-center gap-x-3">
              <View className="w-10 h-10 rounded-xl bg-blue-100 items-center justify-center">
                <Ionicons name="calendar-outline" size={19} color="#3b82f6" />
              </View>
              <View className="flex-1">
                <AppText variant="bodySM" tone="default" className="font-semibold">Turno de mañana</AppText>
                <AppText variant="caption" tone="muted">Jueves 15 May · 08:00 — 16:00</AppText>
          {/* Pressable */}
          <SubLabel>Pressable (tappable)</SubLabel>
          <Card onPress={() => { }}>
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
              <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
            </View>
          </Card>
        </Canvas>
      </View>

      {/* ══════════════════════════════════════
          10. USUARIOS
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="Componentes de Usuario" path="src/components/ui/" />
        <Canvas>
          <SubLabel>UserDisplayRow</SubLabel>
          <UserDisplayRow
            name="Herland Antezana"
            avatar="https://i.pravatar.cc/300"
            onPress={() => {}}
          />
          <SubLabel>UserSelectButton</SubLabel>
          <UserSelectButton onPress={() => {}} />
        </Canvas>
      </View>

      {/* ══════════════════════════════════════
          11. ADMIN COMPONENTS
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="Admin Components" path="src/components/ui/" />
        <Canvas>

          <SubLabel>SearchBar</SubLabel>
          <SearchBar
            value={searchValue}
            onChangeText={setSearchValue}
            placeholder="Buscar empleado, fichaje..."
          />

          <SubLabel>StatsBar</SubLabel>
          <StatsBar stats={[
            { label: 'Total',      value: '12', color: 'text-typography-0'  },
            { label: 'En turno',   value: '7',  color: 'text-green-600'     },
            { label: 'Pendientes', value: '2',  color: 'text-error-500'     },
            { label: 'Libres',     value: '3',  color: 'text-typography-100'},
          ]} />

          <SubLabel>TabBar con contenido</SubLabel>
          <TabBar
            tabs={[
              { key: 'empleados',  label: 'Empleados',  icon: 'people-outline'                 },
              { key: 'fichajes',   label: 'Fichajes',   icon: 'time-outline'                   },
              { key: 'pendientes', label: 'Pendientes', icon: 'alert-circle-outline', badge: 2 },
            ]}
            active={activeTab}
            onChange={setActiveTab}
          />

          {activeTab === 'empleados' && (
  <View className="gap-y-3">
    <EmployeeCard name="Ana García" role="Supervisora" status="en_turno" entry="08:00" hours="7h 42m" onPress={() => {}} />
    <EmployeeCard name="Carlos Pérez" role="Empleado" status="activo" entry="09:00" onPress={() => {}} />
  </View>
)}

{activeTab === 'fichajes' && (
  <View className="p-4 bg-background-surface rounded-2xl border border-border-default">
    <AppText variant="bodySM" tone="muted">Fichajes del día</AppText>
  </View>
)}

{activeTab === 'pendientes' && (
  <View className="p-4 bg-background-surface rounded-2xl border border-border-default">
    <AppText variant="bodySM" tone="muted">Pendientes</AppText>
  </View>
)}
          <SubLabel>CentroCard</SubLabel>
          <CentroCard name="Centro Madrid Norte" location="Madrid"  employees={24} admins={2} active={true}  onManage={() => {}} onEdit={() => {}} />
          <CentroCard name="Centro Sevilla"       location="Sevilla" employees={9}  admins={1} active={false} onManage={() => {}} onEdit={() => {}} />

        </Canvas>
      </View>



// ═══════════════════════════════════════════════════════
// 2. SECCIÓN 
// ═══════════════════════════════════════════════════════

{/* ══════════════════════════════════════
    12. ADMIN SCREENS COMPONENTS
══════════════════════════════════════ */}
<View className="mb-10">
  <SectionHeader title="Admin Screens" path="src/components/ui/AdminComponents.tsx" />
  <Canvas>

    {/* ── ScreenHeader ── */}
    <SubLabel>ScreenHeader</SubLabel>
    <View className="rounded-2xl overflow-hidden border border-border-default">
      <ScreenHeader title="Gestión de Fichajes" onBack={() => {}} onNext={() => {}} />
    </View>

 {/* ── FilterBar ── */}
<SubLabel>FilterBar</SubLabel>
<FilterBar selectedWorker="Herland Antezana" />

    {/* ── FichajeEditRow ── */}
    <SubLabel>FichajeEditRow — Gestión de Fichajes</SubLabel>
    <View className="bg-background-surface rounded-2xl border border-border-default px-4">
      <FichajeEditRow name="Herland Antezana" photoUri="https://i.pravatar.cc/200?img=3"  entryTime="08:00" exitTime="16:00" />
      <View className="h-px bg-border-subtle" />
      <FichajeEditRow name="Rigo Rangel"       photoUri="https://i.pravatar.cc/200?img=8"  entryTime="09:00" exitTime="17:30" />
      <View className="h-px bg-border-subtle" />
      <FichajeEditRow name="Jenny Court"        photoUri="https://i.pravatar.cc/200?img=47" />
    </View>

    {/* ── EmployeeStatusRow ── */}
    <SubLabel>EmployeeStatusRow — Empleados Activos/Altas/Bajas</SubLabel>
    <View className="bg-background-surface rounded-2xl border border-border-default px-4">
      <EmployeeStatusRow name="Herland Antezana" photoUri="https://i.pravatar.cc/200?img=3"  status="de_baja"    onEdit={() => {}} />
      <View className="h-px bg-border-subtle ml-20" />
      <EmployeeStatusRow name="Rigo Rangel"       photoUri="https://i.pravatar.cc/200?img=8"  status="activo"     onEdit={() => {}} />
      <View className="h-px bg-border-subtle ml-20" />
      <EmployeeStatusRow name="Jenny Court"        photoUri="https://i.pravatar.cc/200?img=47" status="vacaciones" onEdit={() => {}} />
      <View className="h-px bg-border-subtle ml-20" />
      <EmployeeStatusRow name="Alejandra Delgado"  photoUri="https://i.pravatar.cc/200?img=9"  status="activo"     onEdit={() => {}} />
    </View>

    {/* ── UserRoleRow ── */}
    <SubLabel>UserRoleRow — Gestión General de Usuarios</SubLabel>
    <View className="bg-background-surface rounded-2xl border border-border-default px-4">
      <UserRoleRow name="Herland Antezana" photoUri="https://i.pravatar.cc/200?img=3"  role="admin"    email="herland@fichya.com" onEdit={() => {}} />
      <View className="h-px bg-border-subtle ml-20" />
      <UserRoleRow name="Rigo Rangel"      photoUri="https://i.pravatar.cc/200?img=8"  role="empleado" email="rigo@fichya.com"    onEdit={() => {}} />
      <View className="h-px bg-border-subtle ml-20" />
      <UserRoleRow name="Jenny Court"       photoUri="https://i.pravatar.cc/200?img=47" role="becario"  email="jenny@fichya.com"   onEdit={() => {}} />
      <View className="h-px bg-border-subtle ml-20" />
      <UserRoleRow name="Alejandra Delgado" photoUri="https://i.pravatar.cc/200?img=9"  role="becario"  email="ale@fichya.com"     onEdit={() => {}} />
    </View>

    {/* ── PendingApprovalRow ── */}
    <SubLabel>PendingApprovalRow — Usuarios Pendientes</SubLabel>
    <View className="bg-background-surface rounded-2xl border border-border-default px-4">
      <PendingApprovalRow
        name="Herland Antezana"
        photoUri="https://i.pravatar.cc/200?img=3"
        email="herland@fichya.com"
        date="Solicitado: 14 May 2026"
        onApprove={() => {}}
        onReject={() => {}}
      />
      <View className="h-px bg-border-subtle ml-20" />
      <PendingApprovalRow
        name="Laura Méndez"
        photoUri="https://i.pravatar.cc/200?img=25"
        email="laura@fichya.com"
        date="Solicitado: 13 May 2026"
        onApprove={() => {}}
        onReject={() => {}}
      />
    </View>

  </Canvas>
</View>
    </ScrollView>
  );
}