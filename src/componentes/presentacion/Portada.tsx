import Link from 'next/link';
import { ESCENAS } from '@/expo/escenas';

export function Portada({ alEmpezar }: { alEmpezar: () => void }) {
  return (
    <div className="entrada mx-auto flex max-w-3xl flex-1 flex-col justify-center gap-8 py-10">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-tenue">Fundamentos de Desarrollo Back-End · UCAL</p>
      <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
        Kodo Motors
        <span className="block text-2xl font-normal text-formula/60 sm:text-3xl">el backend, pieza por pieza</span>
      </h1>
      <p className="max-w-prose text-lg text-formula/75">
        {ESCENAS.length} semanas, {ESCENAS.length} preguntas. Cada respuesta correcta arma una pieza real del sistema y
        corre sus pruebas en vivo. Si fallamos, el backend nos dice exactamente por qué.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          autoFocus
          onClick={alEmpezar}
          className="rounded-md bg-formula px-6 py-3 font-mono font-semibold text-fondo transition-transform duration-200 hover:-translate-y-0.5"
        >
          Empezar ⏎
        </button>
        <p className="font-mono text-xs text-tenue">
          Enter responde · → ← navega · K modo Kahoot
        </p>
      </div>
      <Link href="/laboratorio" className="self-start rounded-md border border-borde px-4 py-2 font-mono text-sm text-tenue transition-colors hover:border-formula/60 hover:text-formula">
        Laboratorio · los 4 servicios nuevos →
      </Link>
    </div>
  );
}
