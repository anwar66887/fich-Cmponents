/** @type {import('tailwindcss').Config} */
module.exports = {
  // 1. Dónde debe buscar Tailwind tus clases
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./App.{js,jsx,ts,tsx}"
  ],
  
  // 2. OBLIGATORIO para NativeWind v4
  presets: [require("nativewind/preset")],
  
  theme: {
    extend: {
      // 3. Mapeo basado en theme.ts
      colors: {
        '1st': {
          50: 'rgb(var(--color-1st-50) / <alpha-value>)',
          100: 'rgb(var(--color-1st-100) / <alpha-value>)',
          200: 'rgb(var(--color-1st-200) / <alpha-value>)',
          300: 'rgb(var(--color-1st-300) / <alpha-value>)',
          400: 'rgb(var(--color-1st-400) / <alpha-value>)',
          500: 'rgb(var(--color-1st-500) / <alpha-value>)',
          600: 'rgb(var(--color-1st-600) / <alpha-value>)',
          700: 'rgb(var(--color-1st-700) / <alpha-value>)',
          800: 'rgb(var(--color-1st-800) / <alpha-value>)',
          900: 'rgb(var(--color-1st-900) / <alpha-value>)',
          950: 'rgb(var(--color-1st-950) / <alpha-value>)',
        },
        '2nd': {
          50: 'rgb(var(--color-2nd-50) / <alpha-value>)',
          100: 'rgb(var(--color-2nd-100) / <alpha-value>)',
          200: 'rgb(var(--color-2nd-200) / <alpha-value>)',
          300: 'rgb(var(--color-2nd-300) / <alpha-value>)',
          400: 'rgb(var(--color-2nd-400) / <alpha-value>)',
          500: 'rgb(var(--color-2nd-500) / <alpha-value>)',
          600: 'rgb(var(--color-2nd-600) / <alpha-value>)',
          700: 'rgb(var(--color-2nd-700) / <alpha-value>)',
          800: 'rgb(var(--color-2nd-800) / <alpha-value>)',
          900: 'rgb(var(--color-2nd-900) / <alpha-value>)',
          950: 'rgb(var(--color-2nd-950) / <alpha-value>)',
        },
        error: {
          500: 'rgb(var(--color-error-500) / <alpha-value>)',
        },
        
        // Superficies / Fondos (bg-background-base)
        background: {
          base: 'rgb(var(--color-background-base) / <alpha-value>)',
          subtle: 'rgb(var(--color-background-subtle) / <alpha-value>)',
          surface: 'rgb(var(--color-background-surface) / <alpha-value>)',
          elevated: 'rgb(var(--color-background-elevated) / <alpha-value>)',
        },
        
        // Textos (text-typography-0)
        typography: {
          0: 'rgb(var(--color-typography-0) / <alpha-value>)',
          50: 'rgb(var(--color-typography-50) / <alpha-value>)',
          100: 'rgb(var(--color-typography-100) / <alpha-value>)',
          900: 'rgb(var(--color-typography-900) / <alpha-value>)',
        },
        
        // Bordes (border-border-subtle)
        border: {
          subtle: 'rgb(var(--color-border-subtle) / <alpha-value>)',
          default: 'rgb(var(--color-border-default) / <alpha-value>)',
          strong: 'rgb(var(--color-border-strong) / <alpha-value>)',
        }
      },
      
      // 4. Mapeo de tipografías (Las definimos en global.css directamente)
      fontFamily: {
        // Añadimos sans-serif como respaldo para la web
        inter: ['var(--font-inter)', 'sans-serif'],
        sfpro: ['var(--font-sf-pro)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        roboto: ['var(--font-roboto)', 'sans-serif'],
        jetbrains: ['var(--font-jetbrains)'],
        berkeley: ['var(--font-berkeley)'],
      },
    },
  },
  plugins: [],
};