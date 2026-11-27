'use client';

import { useState } from 'react';
import type { Reto, RespuestaApi, ServicioLab, Variables } from '@/laboratorio/tipos';
import { faltantes, variablesUsadas } from '@/laboratorio/variables';
import { ConsolaReto, type Llamar } from './ConsolaReto';

interface Props {
  servicio: ServicioLab;
  variables: Variables;
  capturadas: ReadonlySet<string>;
  llamar: Llamar;
  alSuperar: (reto: Reto, respuesta: RespuestaApi) => void;
}

/** Retos estilo Hack The Box: uno abierto a la vez; al capturar la bandera se abre el siguiente. */
export function ListaRetos({ servicio, variables, capturadas, llamar, alSuperar }: Props) {
  const primeroPendiente = servicio.retos.findIndex((r) => !capturadas.has(r.id));
  const [abierto, setAbierto] = useState(primeroPendiente === -1 ? 0 : primeroPendiente);
  const total = servicio.retos.filter((r) => capturadas.has(r.id)).length;

  return (
    <section aria-label="Retos" className="flex min-w-0 flex-col gap-2">
      <p className="flex items-center justify-between font-mono text-xs text-tenue">
        <span className="uppercase tracking-[0.2em]">Retos contra la API real</span>
        <span className={total === servicio.retos.length ? 'text-exito' : ''}>
          🏁 {total}/{servicio.retos.length}
        </span>
      </p>
      <ol className="space-y-2">
        {servicio.retos.map((reto, i) => {
          const capturado = capturadas.has(reto.id);
          const falta = faltantes([reto.ruta, reto.cuerpo].flatMap((v) => variablesUsadas(v)), variables);
          const estaAbierto = i === abierto;
          return (
            <li key={reto.id} className={`rounded-lg border bg-panel/95 ${estaAbierto ? 'border-formula/50' : 'border-borde'}`}>
              <button
                type="button"
                onClick={() => setAbierto(i)}
                aria-expanded={estaAbierto}
                className="flex w-full items-center gap-3 px-3 py-2.5 text-left"
              >
                <span className={`font-mono text-xs ${capturado ? 'text-exito' : 'text-tenue'}`}>{capturado ? '✓' : String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1 font-medium">{reto.titulo}</span>
                <span className="font-mono text-[11px] text-tenue">espera {reto.esperado}</span>
              </button>
              {estaAbierto && (
                <div className="border-t border-borde p-3">
                  {falta.length > 0 ? (
                    <p className="font-mono text-xs text-alerta">🔒 Primero supera el reto anterior (falta {falta.join(', ')}).</p>
                  ) : (
                    <ConsolaReto
                      key={`${reto.id}-${variables.sufijo}`}
                      reto={reto}
                      variables={variables}
                      capturado={capturado}
                      llamar={llamar}
                      alSuperar={(r, res) => {
                        alSuperar(r, res);
                        if (i < servicio.retos.length - 1) window.setTimeout(() => setAbierto(i + 1), 1800);
                      }}
                    />
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
