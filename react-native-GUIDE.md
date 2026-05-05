# 📘 Guía de Iniciación: React Native, Estilos y Figma para Alumnos

¡Bienvenidos! Esta guía está diseñada para que aprendáis a estructurar estilos, extraer diseños de Figma (versión gratuita) y crear componentes reutilizables en React Native utilizando las mejores prácticas de la industria.

## 📺 Paso 0: Prerrequisito Obligatorio

Antes de escribir una sola línea de código, **es obligatorio** que veáis este video para entender los fundamentos de cómo funciona React Native bajo el capó:

👉 **[Ver Video Introductorio de React Native](https://www.youtube.com/watch?v=XCifkDC0yXA)**

👉 **[Documentación NativeWind](https://www.youtube.com/watch?v=RnLBIahi86U)**

👉 **[Documentación GlueStack](https://gluestack.io/blogs/build-a-simple-ui-with-gluestack-ui-and-expo)**

---

## 🎨 Parte 1: Cómo extraer diseños de Figma (Versión Gratuita)

Dado que la versión gratuita de Figma ya no incluye el "Dev Mode" (Modo Desarrollador), extraeremos la información utilizando el panel de **Propiedades (Design Panel)**. Cuando se os asigne una captura o un enlace a Figma, seguid estos pasos rigurosamente:

### 1. Seleccionar la capa correcta (Deep Click)
En Figma, los diseños están agrupados. Si hacéis un solo clic, seleccionaréis todo el bloque. Para ver los estilos de un texto o botón específico, debéis hacer **doble clic repetidamente** (o pulsar `Cmd/Ctrl` + Clic) hasta seleccionar exactamente la capa del texto o del rectángulo base.

### 2. Traducir "Auto Layout" a Flexbox (Contenedores)
React Native utiliza Flexbox por defecto para todo. En Figma, esto se llama *Auto Layout*.
* Si en Figma las flechas del Auto Layout apuntan **hacia abajo** (↓), en Tailwind es `flex-col` (por defecto en React Native).
* Si apuntan **hacia la derecha** (→), en Tailwind es `flex-row`.
* Mirad la propiedad **Gap** en Figma. Si dice `16px`, en Tailwind será `gap-4` (ya que 1 unidad de Tailwind = 4px).
* Mirad el **Padding**. Si Figma marca padding horizontal `16px` y vertical `8px`, en Tailwind será `px-4 py-2`.

### 3. Extraer Tipografía
Seleccionad una capa de texto y mirad la sección **Text** en la barra derecha:
* **Font**: Ej. *Inter* o *Lexend*.
* **Weight**: Ej. *Bold* -> en Tailwind es `font-bold`.
* **Size**: Ej. `24px` -> en Tailwind es `text-[24px]` o `text-2xl`.
* **Line Height**: Ej. `1.20` o `120%` -> en Tailwind es `leading-tight`.
* **Letter Spacing**: Ej. `-0.02em` -> en Tailwind es `tracking-tighter`.

### 4. Extraer Colores y Sombras
* En la sección **Fill**, copiad el código HEX (ej. `#00FF94`).
* En la sección **Effects**, buscad *Drop Shadow* para ver el radio y el color de las sombras.

---

## 🏗️ Parte 2: Configuración de Tipografías y Estilos Globales

En este proyecto, no usamos colores "sueltos". Tenemos un sistema de diseño estricto. Os explico cómo añadir y usar los estilos extraídos de Figma.

### 1. Registrar los valores en `theme.ts` (La Fuente de la Verdad)
Cuando encontréis un color o tamaño de fuente nuevo en Figma, el primer lugar donde se registra es en el archivo `src/constants/theme.ts`.
Aquí es donde definimos nuestra paleta de colores (ej. la escala de colores `first` basada en el "Electric Emerald") y nuestra jerarquía tipográfica.

```typescript
// Ejemplo en theme.ts
export const hierarchy = {
  h1: {
    size: 38,
    weight: 700,
    lineHeight: 1.20,
    tracking: -0.02,
    fontFamily: 'sans',
  },
  // Añadid aquí nuevos tamaños si Figma lo requiere
};

```
### 2. Generar las variables CSS
Nuestro proyecto utiliza NativeWind v4, que permite usar clases de Tailwind en React Native. Para que Tailwind entienda los colores definidos en theme.ts, usamos un script automático.

Cada vez que modifiquéis theme.ts, debéis abrir la terminal y ejecutar:

```Bash
npm run generate:theme
Este comando, definido en nuestro package.json, genera automáticamente un archivo CSS global con todas las variables.
```

### 3. Usar los estilos globales en las páginas
Una vez generados, podéis acceder a estos estilos desde cualquier componente o página usando la propiedad className. Fijaos cómo usamos el color primario (1st-500) definido en Tailwind:

```TypeScript
import { View, Text } from 'react-native';

export default function MiPagina() {
  return (
    // 'bg-obsidian' o 'bg-white' vienen de nuestro tema global
    <View className="flex-1 items-center justify-center bg-white dark:bg-black px-4">
      {/* Usamos el color Electric Emerald (1st-500) y tamaños predefinidos */}
      <Text className="text-[38px] font-bold text-1st-500 tracking-tighter">
        Hola Mundo
      </Text>
    </View>
  );
}
```
---

## 🧩 Parte 3: Cómo crear Componentes Reutilizables
La regla de oro en React Native es DRY (Don't Repeat Yourself). Si veis que un botón o un estilo de texto se repite en Figma, NO debéis programarlo desde cero en cada pantalla. Debéis crear un Componente Reutilizable.

* Ejemplo: Creando un Botón Reutilizable
Se crea un archivo en la carpeta de componentes (ej. src/components/ui/PrimaryButton.tsx).

Se diseña el componente aceptando "props" (parámetros) para que sea dinámico (como el texto o la función al hacer clic).

En este proyecto, se utilizamos la librería GlueStack UI (@gluestack-ui/core) para los cimientos de los componentes.

```TypeScript
// src/components/ui/PrimaryButton.tsx
import React from 'react';
import { Pressable, Text } from 'react-native';

// 1. Definimos qué propiedades (props) va a recibir el componente
interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

// 2. Creamos el componente funcional
export const PrimaryButton = ({ title, onPress, disabled = false }: PrimaryButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      // Usamos NativeWind para estilizar. 
      // bg-1st-500 llama a nuestro verde Electric Emerald.
      // active:opacity-80 da un efecto visual al pulsar.
      className={`
        w-full rounded-lg px-6 py-3 items-center justify-center shadow-md
        ${disabled ? 'bg-gray-400' : 'bg-1st-500 active:opacity-80'}
      `}
    >
      <Text className="text-black font-bold text-[16px] tracking-wide">
        {title}
      </Text>
    </Pressable>
  );
};
```

* Ejemplo: Creando Tipografía Estandarizada
Para evitar que cada alumno ponga tamaños de fuente aleatorios, cread componentes para los títulos basados en el theme.ts:

```TypeScript
// src/components/ui/Typography.tsx
import React from 'react';
import { Text } from 'react-native';

export const Heading1 = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  // Mapeamos exactamente los valores que el diseñador puso en Figma para los H1
  <Text className={`text-[38px] font-bold leading-tight tracking-tighter text-gray-900 dark:text-white ${className}`}>
    {children}
  </Text>
);
```

### Cómo usar estos componentes en tus páginas
Ahora, cuando construyáis una pantalla, vuestro código quedará extremadamente limpio y estandarizado:

```TypeScript
import { View } from 'react-native';
import { Heading1 } from '@/components/ui/Typography';
import { PrimaryButton } from '@/components/ui/PrimaryButton';

export default function LoginScreen() {
  const handleLogin = () => {
    console.log("Iniciando sesión...");
  };

  return (
    <View className="flex-1 bg-white p-6 justify-center space-y-8">
      <Heading1>Bienvenido a dCaravaning</Heading1>
      
      <PrimaryButton 
        title="Entrar ahora" 
        onPress={handleLogin} 
      />
    </View>
  );
}
```
