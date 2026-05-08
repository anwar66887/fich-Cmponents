import React from 'react';
import { ScrollView, View, Text } from 'react-native';
// Asumiendo que sigues usando tu hook de tema para manejar colores globales
import { useAppTheme } from '../theme/ThemeContext';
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

  return (
    <ScrollView 
      // Usamos los colores semánticos del tema para el fondo de toda la pantalla
      className="flex-1 bg-background-base"
      // Espaciado interior para que no pegue a los bordes del móvil
      contentContainerStyle={{ padding: 24, paddingBottom: 80 }}
      showsVerticalScrollIndicator={false}
    >
      {/* ========================================================
        CABECERA DEL CATÁLOGO
        ======================================================== 
      */}
      <View className="mb-10 border-b border-border-subtle pb-6">
        <Text className="text-3xl font-bold text-typography-0 mb-2">
          Design System
        </Text>
        <Text className="text-typography-100 text-base leading-relaxed">
          Catálogo interactivo de componentes base. Utiliza esta pantalla 
          para verificar que los estilos, colores y comportamientos 
          funcionan correctamente en Modo Claro y Oscuro.
        </Text>
      </View>

      {/* ========================================================
        SECCIÓN PLANTILLA 1: [Nombre de tu Componente]
        ========================================================
        -> Copia este bloque para cada nuevo componente que crees.
      */}
      <View className="mb-12">
        {/* 1. Título de la sección indicando qué componente es */}
        <View className="mb-4">
          <Text className="text-xl font-semibold text-typography-0">
            Botones (Ejemplo)
          </Text>
          <Text className="text-typography-100 text-sm mt-1">
            Ubicación: src/components/ui/PrimaryButton.tsx
          </Text>
        </View>
        
        {/* 2. Contenedor "Canvas" donde se expone el componente */}
        <View className="p-6 bg-background-surface rounded-xl border border-border-default gap-y-4">
          
          {/* Instrucción visual (Bórrala cuando añadas tu componente) */}
          <Text className="text-typography-100 italic text-center py-4">
            Renderiza aquí las instancias de tu componente...
          </Text>

          {/* EJEMPLO DE CÓMO SE VERÍA:
            
            <Text className="text-typography-100 text-sm font-semibold mb-2 uppercase">
              Estado por defecto
            </Text>
            <PrimaryButton title="Continuar" onPress={() => {}} />

            <Text className="text-typography-100 text-sm font-semibold mt-4 mb-2 uppercase">
              Estado Deshabilitado
            </Text>
            <PrimaryButton title="No disponible" disabled onPress={() => {}} />
          */}

        </View>
      </View>

      {/* ========================================================
        SECCIÓN PLANTILLA 2: [Otro Componente]
        ========================================================
      */}
      <View className="mb-12">
        <View className="mb-4">
          <Text className="text-xl font-semibold text-typography-0">
            Tarjetas (Ejemplo)
          </Text>
          <Text className="text-typography-100 text-sm mt-1">
            Ubicación: src/components/ui/Card.tsx
          </Text>
        </View>
        
        <View className="p-6 bg-background-surface rounded-xl border border-border-default gap-y-4">
          <Text className="text-typography-100 italic text-center py-4">
            Renderiza aquí las instancias de tu componente...
          </Text>
        </View>
      </View>

    </ScrollView>
  );
}