'use client';

import { useState } from 'react';

interface Props {
  base: string;
  conectando: boolean;
  error: string | null;
  alCambiarBase: (base: string) => void;
  alConectar: (email: string, password: string) => void;
}

const CAMPO = 'w-full rounded-md border border-borde bg-fondo px-3 py-2 font-mono text-sm text-formula placeholder:text-tenue/60 focus:border-formula/60 focus:outline-none';

/** Login contra la API real. La contraseña solo viaja en la petición: no se guarda en ningún lado. */
export function PanelConexion({ base, conectando, error, alCambiarBase, alConectar }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <form
      className="entrada mx-auto w-full max-w-md space-y-4 rounded-lg border border-borde bg-panel/95 p-6"
      onSubmit={(e) => {
        e.preventDefault();
        alConectar(email.trim(), password);
        setPassword('');
      }}
    >
      <div className="space-y-1">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-tenue">Paso 0 · conectar</p>
        <h2 className="text-xl font-semibold">Entra a la API real</h2>
        <p className="text-sm text-formula/70">
          Inicia sesión como admin. Al entrar creamos un cliente con su auto para usarlo en los retos.
        </p>
      </div>
      <label className="block space-y-1">
        <span className="font-mono text-xs text-tenue">URL de la API</span>
        <input className={CAMPO} value={base} onChange={(e) => alCambiarBase(e.target.value)} spellCheck={false} />
      </label>
      <label className="block space-y-1">
        <span className="font-mono text-xs text-tenue">Email</span>
        <input className={CAMPO} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" />
      </label>
      <label className="block space-y-1">
        <span className="font-mono text-xs text-tenue">Contraseña</span>
        <input className={CAMPO} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
      </label>
      {error && <p role="alert" className="font-mono text-sm text-fallo">✕ {error}</p>}
      <button
        type="submit"
        disabled={conectando}
        className="w-full rounded-md bg-formula px-5 py-2.5 font-mono text-sm font-semibold text-fondo transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-50"
      >
        {conectando ? 'Conectando…' : 'Conectar ⏎'}
      </button>
    </form>
  );
}
