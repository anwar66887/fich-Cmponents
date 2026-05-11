import React from 'react';
import { ScrollView, View } from 'react-native';
import { useAppTheme } from '../theme/ThemeContext';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '../components/ui/AppText';
import { Ionicons } from '@expo/vector-icons';
import { InputField } from '../components/ui/InputField'; // <-- IMPORTANTE
import { SaveButton } from "../components/ui/SaveButton";
import { UserDisplayRow } from "../components/ui/UserDisplayRow";
import { UserSelectButton } from '../components/ui/UserSelectButton';



export default function ComponentsShowcaseScreen() {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      className="flex-1 bg-background-base"
      contentContainerStyle={{
        paddingTop: insets.top + 24,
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
