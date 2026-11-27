'use client';

import { useCallback, useEffect, useState } from 'react';
import { ESCENAS } from '@/expo/escenas';
import type { PiezaSistema } from '@/expo/tipos';
import { LluviaBinaria } from '../fondo/LluviaBinaria';
import { Final } from './Final';
import { MapaSistema } from './MapaSistema';
import { NavegacionEscenas } from './NavegacionEscenas';
import { Portada } from './Portada';
import { VistaEscena } from './VistaEscena';

const PORTADA = -1;
const FINAL = ESCENAS.length;

function escribiendo(objetivo: EventTarget | null): boolean {
  return objetivo instanceof HTMLInputElement || objetivo instanceof HTMLTextAreaElement;
}

/** Orquesta la presentación: portada → una escena por semana → sistema armado. */
export function Presentacion() {
  const [indice, setIndice] = useState(PORTADA);
  const [encendidas, setEncendidas] = useState<ReadonlySet<PiezaSistema>>(new Set());
  const [modoKahoot, setModoKahoot] = useState(false);

  const ir = useCallback((destino: number) => {
    setIndice(Math.min(FINAL, Math.max(PORTADA, destino)));
  }, []);

  useEffect(() => {
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && escribiendo(e.target)) {
        (e.target as HTMLElement).blur();
        return;
      }
      if (escribiendo(e.target)) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') ir(indice + 1);
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') ir(indice - 1);
      else if (e.key.toLowerCase() === 'k') setModoKahoot((v) => !v);
    };
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, [indice, ir]);

  const escena = ESCENAS[indice];

  const encender = (pieza: PiezaSistema) =>
    setEncendidas((previas) => new Set(previas).add(pieza));

  return (
    <>
      <LluviaBinaria intensidad={indice === PORTADA || indice === FINAL ? 0.22 : 0.1} />
      <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-6 sm:px-8">
        {indice === PORTADA && <Portada alEmpezar={() => ir(0)} />}
        {escena && (
          <VistaEscena
            key={escena.id}
            escena={escena}
            total={ESCENAS.length}
            modoKahoot={modoKahoot}
            alAprobar={() => encender(escena.pieza)}
            alSiguiente={() => ir(indice + 1)}
          />
        )}
        {indice === FINAL && (
          <Final
            encendidas={encendidas}
            alReiniciar={() => {
              setEncendidas(new Set());
              ir(PORTADA);
            }}
          />
        )}
        {indice !== PORTADA && (
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-borde pt-4">
            {escena && <MapaSistema encendidas={encendidas} actual={escena.pieza} />}
            <div className="ml-auto flex flex-wrap items-center gap-3">
              <NavegacionEscenas
                indice={indice}
                total={ESCENAS.length}
                alAnterior={() => ir(indice - 1)}
                alSiguiente={() => ir(indice + 1)}
              />
              {escena && (
                <button
                  type="button"
                  onClick={() => setModoKahoot((v) => !v)}
                  aria-pressed={modoKahoot}
                  className={`rounded border px-2 py-1 font-mono text-[11px] ${modoKahoot ? 'border-formula text-formula' : 'border-borde text-tenue'}`}
                >
                  Modo Kahoot {modoKahoot ? 'ON' : 'OFF'}
                </button>
              )}
            </div>
          </footer>
        )}
      </main>
    </>
  );
}
