import { describe, expect, it } from 'vitest';
import { esRespuestaValida, normalizarRespuesta } from './normalizar';

describe('normalizarRespuesta', () => {
  it('quita espacios de los extremos y colapsa los internos', () => {
    expect(normalizarRespuesta('  npm   run  dev ')).toBe('npm run dev');
  });

  it('quita el punto y coma final', () => {
    expect(normalizarRespuesta('json;;')).toBe('json');
  });

  it('quita comillas que envuelven toda la respuesta', () => {
    expect(normalizarRespuesta("'?'")).toBe('?');
    expect(normalizarRespuesta('"DB_PASSWORD"')).toBe('DB_PASSWORD');
  });

  it('no quita comillas que no envuelven todo', () => {
    expect(normalizarRespuesta("'a' + b")).toBe("'a' + b");
  });
});

describe('esRespuestaValida', () => {
  it('rechaza la respuesta vacía', () => {
    expect(esRespuestaValida('   ', [''])).toBe(false);
  });

  it('respeta mayúsculas por defecto', () => {
    expect(esRespuestaValida('tobe', ['toBe'])).toBe(false);
    expect(esRespuestaValida('toBe', ['toBe'])).toBe(true);
  });

  it('ignora mayúsculas cuando la escena lo permite', () => {
    expect(esRespuestaValida('get', ['GET'], true)).toBe(true);
  });
});
