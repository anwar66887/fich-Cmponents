# 🎨 Guía del Sistema de Diseño y Estilos (NativeWind v4)

Si vienes del desarrollo web tradicional con archivos `.css` planos, la estructura de este proyecto en React Native puede parecer compleja. Sin embargo, está diseñada para ser extremadamente potente, permitiendo **Modo Oscuro automático**, **opacidades dinámicas** y **consistencia total** en toda la aplicación.

---

## 🚀 1. El Flujo de Trabajo (De Hexadecimal a Clase)

Un estilo en este proyecto no se escribe directamente en el componente; viaja a través de cuatro capas:

### Paso 1: El Origen de la Verdad (`src/constants/theme.ts`)
Aquí es donde definimos los colores reales usando códigos Hexadecimales. 
* **Qué haces aquí:** Defines las paletas (`first`, `second`, `neutralsDark`, etc.).
* **Por qué:** Centralizar los colores permite cambiarlos en toda la app en un solo lugar. Este archivo también contiene funciones para convertir estos colores a formato RGB (números separados por espacios) necesarios para Tailwind.

### Paso 1.5: El Robot Traductor (`generate-theme-css.js`) 🤖 (¡La magia automática!)
¿Recuerdas que los navegadores y Tailwind necesitan los colores en formato RGB (`0 255 148`) para poder calcular las transparencias? Convertir cada hexadecimal de `theme.ts` a mano sería un infierno.
* **Qué es:** Es un script de Node.js que lee tu archivo `theme.ts`, extrae las variables, convierte los colores Hexadecimales a RGB, y **escribe y sobrescribe automáticamente el archivo `global.css`**.
* **Cómo se usa:** Cada vez que cambies un color, una fuente o una sombra en `theme.ts`, abres la terminal y ejecutas:
  ```bash
  npm run generate:theme
  ```
* La Regla de Oro: ¡Nunca edites los colores directamente en global.css! Si lo haces, la próxima vez que ejecutes el script, tus cambios manuales se borrarán. Edita siempre theme.ts y corre el script.

## Paso 2: El CSS Generado (global.css)
Este archivo es el resultado del script anterior.

* Qué contiene: Bloques :root (Modo Claro) y .dark (Modo Oscuro) con variables puras como --color-1st-500: 0 255 148;.

* Extra: Al final del archivo, el script también inyecta clases utilitarias puras (como .bg-base o .border-subtle).

### Paso 3: El Diccionario de Clases (`tailwind.config.js`)
Aquí le enseñamos a Tailwind qué variables del CSS corresponden a qué nombres de clase.
* **Configuración:** Mapeamos nombres como `1st-500` a la función `rgb(var(--color-1st-500) / <alpha-value>)`.
* **Resultado:** Gracias a esto, puedes escribir `bg-1st-500` o `bg-1st-500/50` (50% transparente) en tu código.

### Paso 4: El Cerebro en Tiempo de Real (`src/theme/ThemeContext.js`)
Este archivo es un Context Provider que envuelve toda la aplicación.
* **Función 1:** Detecta el modo del sistema (claro/oscuro) y ejecuta `injectCssVars(isDark)` para cambiar los valores de las variables en tiempo real.
* **Función 2:** Traduce estos estilos para partes que no entienden CSS, como los *headers* nativos de **React Navigation**.

---

## 🛠️ 2. Cómo añadir un nuevo color o estilo

Si quieres añadir un color de éxito (Verde) por ejemplo:

1.  **En `theme.ts`:** Añade la paleta hexadecimal `success: { 500: '#...' }`.
2.  **En `global.css`:** Crea la variable `--color-success-500` dentro de `:root` y `.dark`.
3.  **En `tailwind.config.js`:** Añade el mapeo en el objeto `colors` para que Tailwind reconozca la clase `success-500`.
4.  **Uso:** Ahora puedes usar `className="bg-success-500"` en cualquier pantalla.

---

## 📝 3. Uso en Componentes y Showcase

### Olvida el `StyleSheet`
En lugar de usar el objeto `styles` tradicional de React Native, ahora usamos la prop `className`.

```tsx
// Ejemplo de un botón usando tu sistema
<Pressable className="bg-1st-500 px-6 py-3 rounded-lg shadow-md active:opacity-80">
  <Text className="text-typography-0 font-bold">Continuar</Text>
</Pressable>
```

### Visualización en components.tsx
Para probar tus componentes, usa el archivo src/screens/components.tsx.

- Utiliza la clase bg-background-base en el contenedor principal para que el fondo cambie automáticamente entre blanco y negro al cambiar el modo del móvil.

- Usa los bloques de "Sección" para separar botones, tipografías y tarjetas, asegurándote de probar siempre cómo se ven en modo oscuro.

---

## 🏆 4. ¿Por qué lo hacemos así?
1. Consistencia: No existen "colores mágicos" sueltos por el código; todos vienen de theme.ts.

2. Productividad: Escribir estilos con clases de Tailwind es mucho más rápido que crear objetos JavaScript para cada vista.

3. Mantenibilidad: Si la marca cambia su verde principal, solo tocas una línea en theme.ts y se actualiza en toda la aplicación, incluyendo la web y los elementos nativos.