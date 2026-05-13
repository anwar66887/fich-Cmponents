import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Card, CardHeader, CardFooter } from '../components/ui/Card';
import { AppText } from '../components/ui/AppText';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { SecondaryButton } from '../components/ui/SecondaryButton';
import { Badge } from '../components/ui/Badge';
import { Link } from '../components/ui/Link';
import { FormInput } from '../components/ui/FormInput';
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

// ─────────────────────────────────────────────
// Pantalla principal
// ─────────────────────────────────────────────

export default function ComponentsShowcaseScreen() {
import { Ionicons } from '@expo/vector-icons';
import { InputField } from '../components/ui/InputField'; // <-- IMPORTANTE
import { SaveButton } from "../components/ui/SaveButton";
import { UserDisplayRow } from "../components/ui/UserDisplayRow";
import { UserSelectButton } from '../components/ui/UserSelectButton';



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
          1. PRIMARY BUTTON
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
          <PrimaryButton
            label="Guardar"
            onPress={() => {}}
            iconPosition="left"
            icon={<Ionicons name="save-outline" size={18} color="white" />}
          />

          <SubLabel>Estados</SubLabel>
          <PrimaryButton label="Loading..." loading onPress={() => {}} />
          <PrimaryButton label="Disabled" disabled onPress={() => {}} />
        </Canvas>
      </View>

      {/* ══════════════════════════════════════
          2. SECONDARY BUTTON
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
          3. BADGE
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
          4. LINK
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="Link" path="src/components/ui/Link.tsx" />
        <Canvas>
          <SubLabel>Tonos</SubLabel>
          <Link label="Enlace primario"   tone="primary" onPress={() => {}} />
          <Link label="Enlace muted"      tone="muted"   onPress={() => {}} />
          <Link label="Enlace peligroso"  tone="danger"  onPress={() => {}} />

          <SubLabel>Sin subrayado</SubLabel>
          <Link label="Sin subrayado" underline={false} onPress={() => {}} />
        </Canvas>
      </View>

      {/* ══════════════════════════════════════
          5. FORM INPUT
      ══════════════════════════════════════ */}
      <View className="mb-10">
        <SectionHeader title="FormInput" path="src/components/ui/FormInput.tsx" />
        <Canvas>
          <SubLabel>Básico con label</SubLabel>
          <FormInput
            label="Nombre completo"
            placeholder="Ej. Ana García"
            value={inputValue}
            onChangeText={setInputValue}
          />

          <SubLabel>Con helper text</SubLabel>
          <FormInput
            label="Email"
            placeholder="tu@correo.com"
            helperText="Usaremos este email para enviarte confirmaciones."
            keyboardType="email-address"
          />

          <SubLabel>Con error</SubLabel>
          <FormInput
            label="Teléfono"
            placeholder="+34 600 000 000"
            errorText="El número introducido no es válido."
            value="123"
          />

          <SubLabel>Contraseña</SubLabel>
          <FormInput
            label="Contraseña"
            placeholder="Mínimo 8 caracteres"
            isPassword
            value={passwordValue}
            onChangeText={setPasswordValue}
            helperText="Usa letras, números y símbolos."
          />

          <SubLabel>Con icono izquierdo</SubLabel>
          <FormInput
            label="Buscar"
            placeholder="Buscar ficha..."
            leftIcon={<Ionicons name="search-outline" size={18} color="#94A3B8" />}
          />
        </Canvas>
      </View>
{/* ══════════════════════════════════════
    CARD — pega esto en ComponentsShowcaseScreen
══════════════════════════════════════ */}
<View className="mb-10">
  <SectionHeader title="Card" path="src/components/ui/Card.tsx" />
  <Canvas>

    {/* Default */}
    <SubLabel>Default</SubLabel>
    <Card>
      <View className="flex-row items-center gap-x-3 mb-3">
        <View className="w-10 h-10 rounded-full bg-1st-100 items-center justify-center">
          <Ionicons name="location-outline" size={20} color="#E89851" />
        </View>
        <View className="flex-1">
          <AppText variant="titleMD" tone="default">Mountain Adventure</AppText>
          <AppText variant="caption" tone="muted">Sierra Nevada · 2 días</AppText>
        paddingHorizontal: 24,
        paddingBottom: 80
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* ========================================================
        CABECERA DEL CATÁLOGO
      ======================================================== */}
      <View className="mb-10 border-b border-border-subtle pb-6">
        <AppText variant="displayXL" tone="default" className="mb-2">
          Design System
        </AppText>
        <AppText variant="body" tone="muted" className="leading-relaxed">
          Catálogo interactivo de componentes base. Utiliza esta pantalla
          para verificar que los estilos, colores y comportamientos
          funcionan correctamente en Modo Claro y Oscuro.
        </AppText>
      </View>

      {/* ========================================================
        SECCIÓN: Botones (Ejemplo)
      ======================================================== */}
      <View className="mb-12">
        <View className="mb-4">
          <AppText variant="titleMD" tone="default" className="mb-4">
            Botones (Ejemplo)
          </AppText>

          <AppText variant="bodySM" tone="muted" className="mt-4">
            Ubicación: src/components/ui/PrimaryButton.tsx
          </AppText>
        </View>

        <View className="p-6 bg-background-surface rounded-xl border border-border-default gap-y-4">
          <AppText variant="bodySM" tone="muted" className="font-semibold mb-2 uppercase">
            Estado por defecto
          </AppText>
          <PrimaryButton label="Continuar" onPress={() => { }} />

          <AppText variant="bodySM" tone="muted" className="font-semibold mt-4 mb-2 uppercase">
            Estado Deshabilitado
          </AppText>
          <PrimaryButton label="No disponible" disabled onPress={() => { }} />
        </View>
      </View>
      {/* ========================================================
          SECCIÓN: SaveButton
         ======================================================== */}
      <View className="mb-12">
        <View className="mb-4">
          <AppText variant="titleMD" tone="default">
            SaveButton
          </AppText>
          <AppText variant="bodySM" tone="muted" className="mt-1">
            Ubicación: src/components/ui/SaveButton.tsx
          </AppText>
        </View>

        <View className="p-4 bg-background-surface rounded-xl border border-border-default gap-y-4">

          {/* Estado por defecto */}
          <View>
            <AppText variant="bodySM" tone="muted" className="font-semibold mb-2 uppercase">
              Estado por defecto
            </AppText>

            <SaveButton onPress={() => { }} />
          </View>

          {/* Estado deshabilitado */}
          <View>
            <AppText variant="bodySM" tone="muted" className="font-semibold mb-2 uppercase">
              Estado deshabilitado
            </AppText>

            <SaveButton disabled onPress={() => { }} />
          </View>

        </View>
      </View>

      {/* ========================================================
          SECCIÓN: UserDisplayRow
          ======================================================== */}
      <View className="mb-12">
        <View className="mb-4">
          <AppText variant="titleMD" tone="default">
            UserDisplayRow
          </AppText>
          <AppText variant="bodySM" tone="muted" className="mt-1">
            Ubicación: src/components/ui/UserDisplayRow.tsx
          </AppText>
        </View>

        <View className="p-4 bg-background-surface rounded-xl border border-border-default gap-y-4">

          {/* Usuario de ejemplo */}
          <View>
            <AppText variant="bodySM" tone="muted" className="font-semibold mb-2 uppercase">
              Ejemplo
            </AppText>

            <UserDisplayRow
              name="Herland Antezana"
              avatar="https://i.pravatar.cc/300"
              onPress={() => { }}
            />
          </View>

        </View>
      </View>

      {/*========================================================
         SECCIÓN: UserSelectButton
         ======================================================== */}
      <View className="mb-12">
        <View className="mb-4">
          <AppText variant="titleMD" tone="default">
            UserSelectButton
          </AppText>
          <AppText variant="bodySM" tone="muted" className="mt-1">
            Ubicación: src/components/ui/UserSelectButton.tsx
          </AppText>
        </View>

        <View className="p-4 bg-background-surface rounded-xl border border-border-default gap-y-4">
          <UserSelectButton onPress={() => { }} />
        </View>
      </View>







      {/* ========================================================
        SECCIÓN: Tarjetas (Ejemplo)
      ======================================================== */}
      <View className="mb-12">
        <View className="mb-4">
          <AppText variant="titleMD" tone="default">
            Tarjetas (Ejemplo)
          </AppText>
          <AppText variant="bodySM" tone="muted" className="mt-1">
            Ubicación: src/components/ui/Card.tsx
          </AppText>
        </View>

        <View className="p-6 bg-background-surface rounded-xl border border-border-default gap-y-4">
          <AppText variant="body" tone="muted" className="italic text-center py-4">
            Renderiza aquí las instancias de tu componente...
          </AppText>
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
          6. TYPOGRAPHY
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

      {/* ========================================================
        SECCIÓN: InputField 
      ======================================================== */}
      <View className="mb-12">
        <View className="mb-4">
          <AppText variant="titleMD" tone="default">
            InputField
          </AppText>
          <AppText variant="bodySM" tone="muted" className="mt-1">
            Ubicación: src/components/ui/InputField.tsx
          </AppText>
        </View>

        <View className="p-6 bg-background-surface rounded-xl border border-border-default gap-y-6">

          {/* Campo usuario */}
          <View>
            <AppText variant="bodySM" tone="muted" className="font-semibold mb-2 uppercase">
              Nombre de usuario
            </AppText>

            <InputField
              label="Nombre de usuario"
              placeholder="Tu nombre de usuario"
              value=""
              onChangeText={() => { }}
            />
          </View>

          {/* Campo estándar */}
          <View>
            <AppText variant="bodySM" tone="muted" className="font-semibold mb-2 uppercase">
              Campo estándar
            </AppText>

            <InputField
              label="Correo electrónico"
              placeholder="ejemplo@correo.com"
              value=""
              onChangeText={() => { }}
            />
          </View>

          {/* Campo contraseña */}
          <View>
            <AppText variant="bodySM" tone="muted" className="font-semibold mb-2 uppercase">
              Campo de contraseña
            </AppText>

            <InputField
              label="Contraseña"
              placeholder="••••••••"
              secureTextEntry
              value=""
              onChangeText={() => { }}
            />
          </View>

          {/* Campo numérico */}
          <View>
            <AppText variant="bodySM" tone="muted" className="font-semibold mb-2 uppercase">
              Campo numérico
            </AppText>

            <InputField
              label="Teléfono"
              placeholder="+34 600 000 000"
              keyboardType="phone-pad"
              value=""
              onChangeText={() => { }}
            />
          </View>

        </View>
      </View>




    </ScrollView >
  );
}
