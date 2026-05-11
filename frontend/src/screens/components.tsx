import React from 'react';
import { ScrollView, View } from 'react-native';
import { useAppTheme } from '../theme/ThemeContext';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '../components/ui/AppText';
import { Ionicons } from '@expo/vector-icons'; // Iconos nativos de Expo

/**
 * 🎨 PANTALLA DE SHOWCASE DE COMPONENTES (Design System)
 * * Propósito:
 * Este archivo sirve como un "catálogo" interactivo para visualizar, 
 * probar y documentar todos los componentes UI de la aplicación.
 * * Reglas de uso:
 * 1. Cada vez que crees un componente en `src/components/ui`, 
 * añade una nueva sección aquí.
 * 2. Muestra todas las variantes posibles del componente 
 * (ej. primario, secundario, deshabilitado, tamaños diferentes).
 * 3. Utiliza la estructura de "Sección" predefinida más abajo 
 * para mantener el catálogo limpio y uniforme.
 */
export default function ComponentsShowcaseScreen() {
  // Extraemos el tema para poder aplicar colores dinámicos si fuera necesario,
  // aunque delegaremos la mayoría del estilo a las clases de NativeWind (Tailwind).
  const { theme } = useAppTheme();

  // Obtenemos los insets (espacios seguros)
  const insets = useSafeAreaInsets();

  return (
    <ScrollView 
      // Usamos los colores semánticos del tema para el fondo de toda la pantalla
      className="flex-1 bg-background-base"
      // Espaciado interior para que no pegue a los bordes del móvil
      contentContainerStyle={{ 
        paddingTop: insets.top + 24, 
        paddingHorizontal: 24, 
        paddingBottom: 80 
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* ========================================================
        CABECERA DEL CATÁLOGO
        ======================================================== 
      */}
      <View className="mb-10 border-b border-border-subtle pb-6">
        {/* Utilizamos AppText con la variante de título grande. 
            pt-20 añade 80px de padding top (5rem) en Tailwind */}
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
        SECCIÓN PLANTILLA 1: [Nombre de tu Componente]
        ========================================================
        -> Copia este bloque para cada nuevo componente que crees.
      */}
      <View className="mb-12">
        {/* 1. Título de la sección indicando qué componente es */}
        <View className="mb-4">
          <AppText variant="titleMD" tone="default" className="mb-4">
            Botones (Ejemplo)
          </AppText>
          {/* <PrimaryButton 
            label="Continuar" 
            onPress={() => console.log('Botón pulsado')} 
            icon={<Ionicons name="arrow-forward" size={18} color="white" />}
          /> */}
          <AppText variant="bodySM" tone="muted" className="mt-4">
            Ubicación: src/components/ui/PrimaryButton.tsx
          </AppText>
        </View>
        
        {/* 2. Contenedor "Canvas" donde se expone el componente */}
        <View className="p-6 bg-background-surface rounded-xl border border-border-default gap-y-4">
          
            <AppText variant="bodySM" tone="muted" className="font-semibold mb-2 uppercase">
              Estado por defecto
            </AppText>
            <PrimaryButton label="Continuar" onPress={() => {}} />

            <AppText variant="bodySM" tone="muted" className="font-semibold mt-4 mb-2 uppercase">
              Estado Deshabilitado
            </AppText>
            <PrimaryButton label="No disponible" disabled onPress={() => {}} />
         

        </View>
      </View>

      {/* ========================================================
        SECCIÓN PLANTILLA 2: [Otro Componente]
        ========================================================
      */}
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

    </ScrollView>
  );
}