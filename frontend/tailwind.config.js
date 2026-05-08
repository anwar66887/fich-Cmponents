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
      // 3. Mapeo de colores a variables CSS
      // El <alpha-value> permite usar opacidades (ej. bg-1st-500/50)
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
        '5th': {
          50: 'rgb(var(--color-5th-50) / <alpha-value>)',
          100: 'rgb(var(--color-5th-100) / <alpha-value>)',
          200: 'rgb(var(--color-5th-200) / <alpha-value>)',
          300: 'rgb(var(--color-5th-300) / <alpha-value>)',
          400: 'rgb(var(--color-5th-400) / <alpha-value>)',
          500: 'rgb(var(--color-5th-500) / <alpha-value>)',
          600: 'rgb(var(--color-5th-600) / <alpha-value>)',
          700: 'rgb(var(--color-5th-700) / <alpha-value>)',
          800: 'rgb(var(--color-5th-800) / <alpha-value>)',
          900: 'rgb(var(--color-5th-900) / <alpha-value>)',
          950: 'rgb(var(--color-5th-950) / <alpha-value>)',
        },
        success: {
          500: 'rgb(var(--color-success-500) / <alpha-value>)',
        },
        warning: {
          500: 'rgb(var(--color-warning-500) / <alpha-value>)',
        },
        error: {
          500: 'rgb(var(--color-error-500) / <alpha-value>)',
        },
        
        // Superficies / Fondos (Ej: bg-background-base)
        background: {
          base: 'rgb(var(--color-background-base) / <alpha-value>)',
          subtle: 'rgb(var(--color-background-subtle) / <alpha-value>)',
          surface: 'rgb(var(--color-background-surface) / <alpha-value>)',
          elevated: 'rgb(var(--color-background-elevated) / <alpha-value>)',
          popover: 'rgb(var(--color-background-popover) / <alpha-value>)',
        },
        
        // Textos (Ej: text-typography-0)
        typography: {
          0: 'rgb(var(--color-typography-0) / <alpha-value>)',
          50: 'rgb(var(--color-typography-50) / <alpha-value>)',
          100: 'rgb(var(--color-typography-100) / <alpha-value>)',
          900: 'rgb(var(--color-typography-900) / <alpha-value>)',
        },
        
        // Bordes (Ej: border-border-subtle)
        border: {
          subtle: 'rgb(var(--color-border-subtle) / <alpha-value>)',
          default: 'rgb(var(--color-border-default) / <alpha-value>)',
          strong: 'rgb(var(--color-border-strong) / <alpha-value>)',
        }
      },
      
      // 4. Mapeo de tipografías
      fontFamily: {
        inter: ['var(--font-inter)'],
        sfpro: ['var(--font-sf-pro)'],
        roboto: ['var(--font-roboto)'],
        jetbrains: ['var(--font-jetbrains)'],
        berkeley: ['var(--font-berkeley)'],
      },
      
      // 5. Mapeo de sombras
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
        '2xl': 'var(--shadow-2xl)',
        focus: 'var(--shadow-focus-green)',
      }
    },
  },
  plugins: [],
};