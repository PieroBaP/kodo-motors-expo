'use client';

import { useEffect, useState } from 'react';

interface Props {
  segundos: number;
  activo: boolean;
  alAgotarse: () => void;
}

/** Modo Kahoot: barra que se vacía. Al llegar a cero solo muestra la pista; nunca bloquea. */
export function Cronometro({ segundos, activo, alAgotarse }: Props) {
  const [restante, setRestante] = useState(segundos);

  useEffect(() => {
    if (!activo) return;
    setRestante(segundos);
    const inicio = Date.now();
    const temporizador = window.setInterval(() => {
      const quedan = Math.max(0, segundos - Math.floor((Date.now() - inicio) / 1000));
      setRestante(quedan);
      if (quedan === 0) {
        window.clearInterval(temporizador);
        alAgotarse();
      }
    }, 250);
    return () => window.clearInterval(temporizador);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activo, segundos]);

  if (!activo) return null;
  const fraccion = restante / segundos;

  return (
    <div className="flex items-center gap-3 font-mono text-xs" role="timer" aria-label={`Quedan ${restante} segundos`}>
      <div className="h-1.5 flex-1 overflow-hidden rounded bg-borde">
        <div
          className={`h-full origin-left transition-transform duration-200 ease-linear ${fraccion > 0.3 ? 'bg-formula' : 'bg-fallo'}`}
          style={{ transform: `scaleX(${fraccion})` }}
        />
      </div>
      <span className={fraccion > 0.3 ? 'text-formula' : 'text-fallo'}>{restante}s</span>
    </div>
  );
}
