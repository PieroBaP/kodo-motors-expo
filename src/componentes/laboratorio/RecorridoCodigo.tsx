'use client';

import { useState } from 'react';
import type { PasoCodigo } from '@/laboratorio/tipos';

/** El código REAL del servicio, paso a paso, con archivo y líneas para señalarlo en VS Code. */
export function RecorridoCodigo({ pasos }: { pasos: readonly PasoCodigo[] }) {
  const [actual, setActual] = useState(0);
  const paso = pasos[actual];
  if (!paso) return null;

  return (
    <section aria-label="Recorrido por el código" className="flex min-w-0 flex-col gap-3">
      <ol className="flex flex-wrap gap-2">
        {pasos.map((p, i) => (
          <li key={`${p.archivo}:${p.desde}`}>
            <button
              type="button"
              onClick={() => setActual(i)}
              aria-current={i === actual ? 'step' : undefined}
              className={`rounded border px-2 py-1 font-mono text-xs transition-colors ${
                i === actual ? 'border-formula bg-formula text-fondo' : 'border-borde text-tenue hover:text-formula'
              }`}
            >
              {i + 1}. {p.capa}
            </button>
          </li>
        ))}
      </ol>

      <figure key={actual} className="entrada overflow-hidden rounded-lg border border-borde bg-panel/95">
        <figcaption className="flex items-center justify-between gap-2 border-b border-borde px-4 py-2 font-mono text-xs text-tenue">
          <span className="truncate">{paso.archivo}</span>
          <span className="shrink-0 text-formula/70">
            líneas {paso.desde}–{paso.hasta}
          </span>
        </figcaption>
        <pre className="max-h-[22rem] overflow-auto py-3 font-mono text-[13px] leading-relaxed">
          <code>
            {paso.codigo.split('\n').map((linea, i) => (
              <span key={i} className="flex">
                <span aria-hidden="true" className="w-12 shrink-0 select-none pr-3 text-right text-tenue/60">
                  {paso.desde + i}
                </span>
                <span className="whitespace-pre pr-4 text-formula/85">{linea || ' '}</span>
              </span>
            ))}
          </code>
        </pre>
      </figure>

      <div className="rounded-lg border border-dashed border-borde p-3">
        <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-tenue">Qué decir</p>
        <p className="text-base text-formula/90">{paso.decir}</p>
      </div>

      <div className="flex gap-2">
        <button type="button" disabled={actual === 0} onClick={() => setActual(actual - 1)} className="rounded-md border border-borde px-3 py-1.5 font-mono text-xs text-tenue hover:text-formula disabled:opacity-40">
          ← Anterior
        </button>
        <button type="button" disabled={actual === pasos.length - 1} onClick={() => setActual(actual + 1)} className="rounded-md border border-borde px-3 py-1.5 font-mono text-xs text-tenue hover:text-formula disabled:opacity-40">
          Siguiente capa →
        </button>
      </div>
    </section>
  );
}
