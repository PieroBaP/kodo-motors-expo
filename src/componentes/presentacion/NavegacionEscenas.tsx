interface Props {
  /** Posición actual: 0..total-1 son escenas; total es la pantalla final. */
  indice: number;
  total: number;
  alAnterior: () => void;
  alSiguiente: () => void;
}

const estiloBoton =
  'rounded border border-borde px-3 py-1 font-mono text-xs text-tenue transition-colors hover:border-formula hover:text-formula disabled:pointer-events-none disabled:opacity-30';

/** Botones en pantalla para moverse entre escenas (además de las flechas del teclado). */
export function NavegacionEscenas({ indice, total, alAnterior, alSiguiente }: Props) {
  const esFinal = indice >= total;
  return (
    <nav aria-label="Navegación entre escenas" className="flex items-center gap-2">
      <button type="button" onClick={alAnterior} className={estiloBoton} aria-label="Escena anterior">
        ← Anterior
      </button>
      <span className="min-w-[4.5rem] text-center font-mono text-[11px] text-tenue" aria-live="polite">
        {esFinal ? 'fin' : `${indice + 1} / ${total}`}
      </span>
      <button type="button" onClick={alSiguiente} disabled={esFinal} className={estiloBoton} aria-label="Escena siguiente">
        Siguiente →
      </button>
    </nav>
  );
}
