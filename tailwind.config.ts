import type { Config } from 'tailwindcss';

// Paleta de la firma Blanca Labz: fondo negro, lo blanco es "la fórmula".
// Rojo solo para fallos y verde solo para pruebas en verde (como Jest).
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        fondo: '#05070a',
        panel: '#0b0f14',
        borde: '#1c232c',
        tenue: '#7d8794',
        formula: '#f5f7fa',
        exito: '#4ade80',
        fallo: '#f87171',
        alerta: '#fbbf24',
      },
      fontFamily: {
        mono: ['var(--fuente-mono)', 'ui-monospace', 'monospace'],
        sans: ['var(--fuente-sans)', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        kodo: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
