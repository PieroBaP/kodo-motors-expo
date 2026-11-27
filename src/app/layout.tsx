import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--fuente-mono', display: 'swap' });
const sans = Inter({ subsets: ['latin'], variable: '--fuente-sans', display: 'swap' });

export const metadata: Metadata = {
  title: 'Kodo Motors · Expo Back-End',
  description: 'Cada respuesta arma una pieza del backend de Kodo Motors y corre sus pruebas en vivo.',
};

export const viewport: Viewport = { themeColor: '#05070a' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${mono.variable} ${sans.variable}`}>
      <body className="min-h-screen bg-fondo font-sans text-formula antialiased">{children}</body>
    </html>
  );
}
