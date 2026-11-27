'use client';

import { forwardRef } from 'react';

interface Props {
  archivo: string;
  codigo: string;
  valor: string;
  placeholder: string;
  estado: 'neutro' | 'ok' | 'error';
  bloqueado: boolean;
  alCambiar: (valor: string) => void;
  alEnviar: () => void;
}

const BORDE = { neutro: 'border-formula/60', ok: 'border-exito', error: 'border-fallo' } as const;

/** Bloque de código con un único campo editable donde va la respuesta. */
export const CodigoConHueco = forwardRef<HTMLInputElement, Props>(function CodigoConHueco(
  { archivo, codigo, valor, placeholder, estado, bloqueado, alCambiar, alEnviar },
  ref,
) {
  const [antes = '', despues = ''] = codigo.split('{{hueco}}');
  const ancho = Math.max(valor.length, placeholder.length, 3) + 1;

  return (
    <figure className="overflow-hidden rounded-lg border border-borde bg-panel/90">
      <figcaption className="flex items-center gap-2 border-b border-borde px-4 py-2 font-mono text-xs text-tenue">
        <span aria-hidden="true" className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-borde" />
          <i className="h-2.5 w-2.5 rounded-full bg-borde" />
          <i className="h-2.5 w-2.5 rounded-full bg-borde" />
        </span>
        {archivo}
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-formula/85 sm:text-base">
        <code>
          {antes}
          <input
            ref={ref}
            value={valor}
            onChange={(e) => alCambiar(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                alEnviar();
              }
            }}
            readOnly={bloqueado}
            placeholder={placeholder}
            aria-label="Tu respuesta"
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            style={{ width: `${ancho}ch` }}
            className={`mx-0.5 rounded border-b-2 bg-formula/10 px-1 font-mono font-semibold text-formula placeholder:text-tenue/70 focus:outline-none ${BORDE[estado]}`}
          />
          {despues}
        </code>
      </pre>
    </figure>
  );
});
