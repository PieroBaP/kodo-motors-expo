'use client';

import { useEffect, useState } from 'react';

/** true si la persona pidió reducir el movimiento en su sistema. */
export function useMenosMovimiento(): boolean {
  const [reducir, setReducir] = useState(false);
  useEffect(() => {
    const consulta = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducir(consulta.matches);
    const alCambiar = (e: MediaQueryListEvent) => setReducir(e.matches);
    consulta.addEventListener('change', alCambiar);
    return () => consulta.removeEventListener('change', alCambiar);
  }, []);
  return reducir;
}
