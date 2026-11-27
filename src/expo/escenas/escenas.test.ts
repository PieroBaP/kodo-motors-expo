import { describe, expect, it } from 'vitest';
import { ejecutarEscena } from '../motor/ejecutar';
import { ESCENAS } from './index';

/** Respuestas erróneas típicas de cada escena: deben hacer fallar al menos una prueba. */
const ERRORES_TIPICOS: Record<string, readonly string[]> = {
  's01-http': ['POST', 'DELETE'],
  's02-node': ['start', 'test'],
  's03-express': ['query', 'body'],
  's04-crud': ['200', '204'],
  's05-capas': ['controlador', 'ruta'],
  's06-mysql': ['admin123', 'DB_USER'],
  's07-repositorio': ['${id}', "' + id + '"],
  's08-frontend': ['json', 'helmet'],
  's09-validacion': ['isLength', 'isInt'],
  's10-errores': ['500', '400'],
  's11-pruebas': ['toEqual(200)', 'not'],
};

describe('escenas', () => {
  it('hay 11 escenas, una por semana del 1 al 11, en orden', () => {
    expect(ESCENAS.map((e) => e.semana)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  });

  it('los ids son únicos', () => {
    expect(new Set(ESCENAS.map((e) => e.id)).size).toBe(ESCENAS.length);
  });

  it('cada código tiene exactamente un hueco', () => {
    for (const escena of ESCENAS) {
      expect(escena.codigo.split('{{hueco}}'), escena.id).toHaveLength(2);
    }
  });

  for (const escena of ESCENAS) {
    describe(escena.id, () => {
      it.each(escena.respuestasValidas)('la respuesta válida %s aprueba todas las pruebas', (valida) => {
        const r = ejecutarEscena(escena, valida);
        expect(r.correcta).toBe(true);
        expect(r.aprobada).toBe(true);
      });

      it.each([...(ERRORES_TIPICOS[escena.id] ?? []), '', 'xyz'])(
        'la respuesta errónea %j hace fallar al menos una prueba',
        (erronea) => {
          const r = ejecutarEscena(escena, erronea);
          expect(r.correcta).toBe(false);
          expect(r.aprobada).toBe(false);
          expect(r.resultados.some((p) => !p.ok)).toBe(true);
        },
      );

      it('una respuesta errónea deja al menos un paso en error', () => {
        const r = ejecutarEscena(escena, 'xyz');
        expect(r.simulacion.pasos.some((p) => p.estado === 'error')).toBe(true);
      });

      it('la respuesta correcta no deja pasos en error', () => {
        const valida = escena.respuestasValidas[0] ?? '';
        const r = ejecutarEscena(escena, valida);
        expect(r.simulacion.pasos.every((p) => p.estado === 'ok')).toBe(true);
      });
    });
  }
});
