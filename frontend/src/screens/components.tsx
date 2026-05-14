import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../theme/ThemeContext';
import { Card, CardFooter } from '../components/ui/Card';
import { AppText } from '../components/ui/AppText';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { SecondaryButton } from '../components/ui/SecondaryButton';
import { Badge } from '../components/ui/Badge';
import { Link } from '../components/ui/Link';
import { FormInput } from '../components/ui/FormInput';
import { InputField } from '../components/ui/InputField';
import { SaveButton } from '../components/ui/SaveButton';
import { UserDisplayRow } from '../components/ui/UserDisplayRow';
import { UserSelectButton } from '../components/ui/UserSelectButton';
import { Heading1, Heading2, Heading3, Body, Caption, Label } from '../components/ui/Typography';
import FicharButton from "../components/ui/FicharButton";
import TwoFactorStep from "../components/ui/TwoFactorStep";
import FiveDigitCodeInput from "../components/ui/FiveDigitCodeInput";
import TwoFactorSuccess from "../components/ui/TwoFactorSuccess";
import ResendTimer from "../components/ui/ResendTimer";
import TopTabs from "../components/ui/TopTabs";
import Toggle from '../components/ui/Toggle';
import { UserSelect } from "../components/ui/UserSelect";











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

// ─────────────────────────────────────────────
// Pantalla principal
// ─────────────────────────────────────────────

export default function ComponentsShowcaseScreen() {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [inputValue, setInputValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');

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
          <PrimaryButton label="Small" size="sm" onPress={() => { }} />
          <PrimaryButton label="Medium (default)" size="md" onPress={() => { }} />
          <PrimaryButton label="Large" size="lg" onPress={() => { }} />

          <SubLabel>Con icono</SubLabel>
          <PrimaryButton
            label="Continuar"
            onPress={() => { }}
            icon={<Ionicons name="arrow-forward" size={18} color="white" />}
          />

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
          <SecondaryButton label="Small" size="sm" onPress={() => { }} />
          <SecondaryButton label="Medium (default)" size="md" onPress={() => { }} />
          <SecondaryButton label="Large" size="lg" onPress={() => { }} />

          <SubLabel>Con icono</SubLabel>
          <SecondaryButton
            label="Ver más"
            onPress={() => { }}
            icon={<Ionicons name="chevron-forward" size={18} color="#E89851" />}
          />

          <SubLabel>Estado deshabilitado</SubLabel>
          <SecondaryButton label="No disponible" disabled onPress={() => { }} />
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
          <Link label="Enlace primario" tone="primary" onPress={() => { }} />
          <Link label="Enlace muted" tone="muted" onPress={() => { }} />
          <Link label="Enlace peligroso" tone="danger" onPress={() => { }} />

          <SubLabel>Sin subrayado</SubLabel>
          <Link label="Sin subrayado" underline={false} onPress={() => { }} />
        </Canvas>
      </View>

      {/* ══════════════════════════════════════
          7. INPUTS (FormInput & InputField)
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="Inputs" path="src/components/ui/" />
        <Canvas>
          <SubLabel>FormInput Básico</SubLabel>
          <FormInput
            label="Nombre completo"
            placeholder="Ej. Ana García"
            value={inputValue}
            onChangeText={setInputValue}
          />

          <SubLabel>FormInput con icono & helper</SubLabel>
          <FormInput
            label="Buscar"
            placeholder="Buscar ficha..."
            helperText="Escribe al menos 3 caracteres."
            leftIcon={<Ionicons name="search-outline" size={18} color="#94A3B8" />}
          />

          <SubLabel>InputField (Estándar)</SubLabel>
          <InputField
            label="Correo electrónico"
            placeholder="ejemplo@correo.com"
            value=""
            onChangeText={() => { }}
          />

          <SubLabel>InputField (Contraseña)</SubLabel>
          <InputField
            label="Contraseña"
            placeholder="••••••••"
            secureTextEntry
            value=""
            onChangeText={() => { }}
          />
        </Canvas>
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
              <Link label="Ver detalles" tone="primary" onPress={() => { }} />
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