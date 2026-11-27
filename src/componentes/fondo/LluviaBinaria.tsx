'use client';

import { useEffect, useRef } from 'react';
import { useMenosMovimiento } from '../useMenosMovimiento';

const TAMANO = 16;
const FPS = 24;

/**
 * Firma visual: lluvia de 0 y 1 que cae de arriba hacia abajo.
 * Decorativa (aria-hidden). Se detiene con la pestaña oculta y no anima con movimiento reducido.
 */
export function LluviaBinaria({ intensidad = 0.18 }: { intensidad?: number }) {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const reducir = useMenosMovimiento();

  useEffect(() => {
    const canvas = lienzo.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let columnas: number[] = [];
    let cuadro = 0;
    let ultimo = 0;

    const ajustar = () => {
      const escala = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * escala;
      canvas.height = window.innerHeight * escala;
      ctx.setTransform(escala, 0, 0, escala, 0, 0);
      ctx.font = `${TAMANO}px var(--fuente-mono), monospace`;
      const total = Math.ceil(window.innerWidth / TAMANO);
      columnas = Array.from({ length: total }, () => Math.floor(Math.random() * -40));
    };

    const pintarEstatico = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.fillStyle = `rgba(245,247,250,${intensidad * 0.35})`;
      for (let x = 0; x < columnas.length; x += 3) {
        for (let y = 0; y < window.innerHeight / TAMANO; y += 4) {
          ctx.fillText(Math.random() > 0.5 ? '1' : '0', x * TAMANO, y * TAMANO);
        }
      }
    };

    const dibujar = (t: number) => {
      cuadro = requestAnimationFrame(dibujar);
      if (t - ultimo < 1000 / FPS) return;
      ultimo = t;
      ctx.fillStyle = 'rgba(5,7,10,0.18)';
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
      columnas.forEach((fila, i) => {
        if (fila >= 0) {
          ctx.fillStyle = `rgba(245,247,250,${intensidad})`;
          ctx.fillText(Math.random() > 0.5 ? '1' : '0', i * TAMANO, fila * TAMANO);
        }
        const siguiente = fila + 1;
        columnas[i] = siguiente * TAMANO > window.innerHeight && Math.random() > 0.975 ? Math.floor(Math.random() * -20) : siguiente;
      });
    };

    const iniciar = () => {
      cancelAnimationFrame(cuadro);
      if (reducir) pintarEstatico();
      else cuadro = requestAnimationFrame(dibujar);
    };

    const alCambiarVisibilidad = () => {
      if (document.hidden) cancelAnimationFrame(cuadro);
      else iniciar();
    };

    const alRedimensionar = () => {
      ajustar();
      iniciar();
    };

    ajustar();
    iniciar();
    window.addEventListener('resize', alRedimensionar);
    document.addEventListener('visibilitychange', alCambiarVisibilidad);
    return () => {
      cancelAnimationFrame(cuadro);
      window.removeEventListener('resize', alRedimensionar);
      document.removeEventListener('visibilitychange', alCambiarVisibilidad);
    };
  }, [reducir, intensidad]);

  return <canvas ref={lienzo} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
