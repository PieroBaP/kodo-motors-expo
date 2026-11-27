import type { Capa, EstadoPaso, Paso, Prueba, Simulacion } from '../tipos';

export function paso(capa: Capa, nota: string, estado: EstadoPaso = 'ok'): Paso {
  return { capa, nota, estado };
}

/** Representación corta y legible de cualquier valor, para "esperado / recibido". */
export function mostrar(valor: unknown): string {
  if (valor === undefined) return 'undefined';
  if (typeof valor === 'string') return JSON.stringify(valor);
  const texto = JSON.stringify(valor);
  return texto.length > 80 ? `${texto.slice(0, 77)}...` : texto;
}

/** expect(res.status).toBe(n) */
export function pruebaEstado(nombre: string, esperado: number): Prueba {
  return {
    nombre,
    evaluar: (s: Simulacion) => ({
      ok: s.respuesta.estado === esperado,
      esperado: String(esperado),
      recibido: String(s.respuesta.estado),
    }),
  };
}

/** Prueba sobre el cuerpo de la respuesta. */
export function pruebaCuerpo(
  nombre: string,
  esperadoTexto: string,
  comprobar: (cuerpo: unknown) => boolean,
): Prueba {
  return {
    nombre,
    evaluar: (s: Simulacion) => ({
      ok: comprobar(s.respuesta.cuerpo),
      esperado: esperadoTexto,
      recibido: mostrar(s.respuesta.cuerpo),
    }),
  };
}

/** Prueba sobre un hecho interno de la simulación. */
export function pruebaHecho(
  nombre: string,
  clave: string,
  esperado: string | number | boolean,
): Prueba {
  return {
    nombre,
    evaluar: (s: Simulacion) => {
      const recibido = s.hechos?.[clave];
      return { ok: recibido === esperado, esperado: mostrar(esperado), recibido: mostrar(recibido) };
    },
  };
}

export function esObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor);
}
