'use client';

import { useEffect, useState } from 'react';
import type { Capa, Simulacion } from '@/expo/tipos';
import { useMenosMovimiento } from '../useMenosMovimiento';

const PASO_MS = 230;

const ETIQUETA_CAPA: Readonly<Record<Capa, string>> = {
  terminal: 'terminal',
  servidor: 'servidor',
  cliente: 'cliente',
  ruta: 'ruta',
  validador: 'validador',
  controlador: 'controlador',
  servicio: 'servicio',
  repositorio: 'repositorio',
  mysql: 'mysql',
};

function colorEstado(estado: number): string {
  if (estado === 0) return 'text-fallo';
  if (estado < 300) return 'text-exito';
  if (estado < 500) return 'text-alerta';
  return 'text-fallo';
}

interface Props {
  simulacion: Simulacion;
  /** Cambia en cada intento para reiniciar la animación. */
  intento: number;
  alTerminar: () => void;
}

/** Muestra, paso a paso, el viaje de la petición por las capas del backend. */
export function Tuberia({ simulacion, intento, alTerminar }: Props) {
  const reducir = useMenosMovimiento();
  const total = simulacion.pasos.length;
  const [visibles, setVisibles] = useState(0);

  useEffect(() => {
    if (reducir) {
      setVisibles(total + 1);
      alTerminar();
      return;
    }
    setVisibles(0);
    let n = 0;
    const temporizador = window.setInterval(() => {
      n += 1;
      setVisibles(n);
      const error = simulacion.pasos[n - 1]?.estado === 'error';
      if (n > total || error) {
        window.clearInterval(temporizador);
        setVisibles(total + 1);
        alTerminar();
      }
    }, PASO_MS);
    return () => window.clearInterval(temporizador);
    // alTerminar se omite a propósito: solo reinicia por intento nuevo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intento, reducir]);

  const { respuesta } = simulacion;
  const cuerpo = typeof respuesta.cuerpo === 'string' ? respuesta.cuerpo : JSON.stringify(respuesta.cuerpo, null, 2);

  return (
    <section aria-label="Qué pasó en el backend" className="rounded-lg border border-borde bg-panel/90 p-4">
      <p className="mb-3 truncate font-mono text-xs text-tenue">
        <span className="text-formula">→</span> {simulacion.peticion}
      </p>
      <ol className="space-y-1.5">
        {simulacion.pasos.slice(0, visibles).map((p, i) => (
          <li key={`${intento}-${i}`} className="entrada flex gap-3 font-mono text-sm">
            <span className={`w-24 shrink-0 text-right ${p.estado === 'error' ? 'text-fallo' : 'text-tenue'}`}>
              {ETIQUETA_CAPA[p.capa]}
            </span>
            <span aria-hidden="true" className={p.estado === 'error' ? 'text-fallo' : 'text-formula'}>
              {p.estado === 'error' ? '✕' : '│'}
            </span>
            <span className={p.estado === 'error' ? 'text-fallo' : 'text-formula/90'}>{p.nota}</span>
          </li>
        ))}
      </ol>
      {visibles > total && (
        <div className="entrada mt-4 border-t border-borde pt-3 font-mono text-sm">
          <p>
            <span className="text-tenue">← </span>
            <span className={`font-semibold ${colorEstado(respuesta.estado)}`}>
              {respuesta.estado === 0 ? 'sin respuesta' : respuesta.estado}
            </span>
          </p>
          {cuerpo !== '' && (
            <pre className="mt-2 max-h-40 overflow-auto whitespace-pre-wrap text-xs text-formula/70">{cuerpo}</pre>
          )}
        </div>
      )}
    </section>
  );
}
