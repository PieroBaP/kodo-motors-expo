import { describe, expect, test } from 'vitest';
import { evaluarReto } from './evaluar';
import { FRAGMENTOS } from './datos/fragmentos';
import { SERVICIOS_LAB, VARIABLES_INICIALES } from './servicios';
import type { Reto } from './tipos';
import { crearVariables, faltantes, interpolarCuerpo, interpolarTexto, variablesUsadas } from './variables';

const reto = (cambios: Partial<Reto>): Reto => ({
  id: 'r', titulo: 't', objetivo: 'o', metodo: 'POST', ruta: '/x', esperado: 409,
  pista: 'p', explicacion: 'porque sí', bandera: 'KODO{x}', ...cambios,
});

describe('variables', () => {
  test('la prueba de manejo cae en un día hábil, dentro de 30 días y con otra hora libre después', () => {
    for (let i = 0; i < 50; i++) {
      const ahora = new Date(2026, 10, 26 + i, 10);
      const v = crearVariables(ahora, () => (i % 10) / 10);
      const fecha = new Date(`${v.fechaPrueba}T12:00:00`);
      expect(fecha.getDay()).not.toBe(0);
      expect((fecha.getTime() - ahora.getTime()) / 86400000).toBeLessThan(30);
      expect(Number(String(v.horaOtra).slice(0, 2))).toBeLessThanOrEqual(16);
      expect(String(v.licencia).toUpperCase()).toMatch(/^[A-Z]\d{8}$/);
      expect(String(v.placa)).toMatch(/^[A-Z][A-Z0-9]{2}-\d{3}$/);
      expect(String(v.telefono)).toMatch(/^9\d{8}$/);
    }
  });

  test('"{{id}}" solo conserva el número; dentro de un texto se reemplaza', () => {
    const cuerpo = interpolarCuerpo({ contacto_id: '{{clienteId}}', codigo: 'F{{sufijo}}', lista: ['{{sufijo}}'] }, { clienteId: 7, sufijo: '123' });
    expect(cuerpo).toEqual({ contacto_id: 7, codigo: 'F123', lista: ['123'] });
    expect(interpolarTexto('/api/x/{{falta}}', {})).toBe('/api/x/{{falta}}');
  });

  test('detecta variables que aún no existen', () => {
    expect(faltantes(variablesUsadas('/api/c/{{cotizacionId}}'), { clienteId: 1 })).toEqual(['cotizacionId']);
  });
});

describe('evaluarReto', () => {
  test('pasa con el código y el mensaje esperados', () => {
    expect(evaluarReto(reto({ mensajeIncluye: 'Ya existe' }), { estado: 409, cuerpo: { mensaje: 'Ya existe X' }, ms: 1 }).superado).toBe(true);
  });

  test.each([
    ['otro código', { estado: 400, cuerpo: {} }],
    ['mismo código pero otra razón', { estado: 409, cuerpo: { mensaje: 'otra cosa' } }],
    ['sin conexión', { estado: 0, cuerpo: null }],
  ])('falla: %s', (_caso, respuesta) => {
    expect(evaluarReto(reto({ mensajeIncluye: 'Ya existe' }), { ...respuesta, ms: 1 }).superado).toBe(false);
  });

  test('revisa el campo con error y los valores con variables', () => {
    const r400 = reto({ esperado: 400, campoConError: 'precio_lista' });
    expect(evaluarReto(r400, { estado: 400, cuerpo: { errores: [{ campo: 'precio_lista' }] }, ms: 1 }).superado).toBe(true);
    expect(evaluarReto(r400, { estado: 400, cuerpo: { errores: [{ campo: 'forma_pago' }] }, ms: 1 }).superado).toBe(false);

    const r201 = reto({ esperado: 201, campoIgual: { campo: 'codigo', valor: '{{codigo}}' } });
    expect(evaluarReto(r201, { estado: 201, cuerpo: { codigo: 'EXPO1' }, ms: 1 }, { codigo: 'EXPO1' }).superado).toBe(true);
  });
});

describe('servicios del laboratorio', () => {
  test('4 servicios, uno por integrante, cada uno con código real y retos', () => {
    expect(SERVICIOS_LAB.map((s) => s.integrante)).toEqual([1, 2, 3, 4]);
    for (const s of SERVICIOS_LAB) {
      expect(FRAGMENTOS.filter((f) => f.servicio === s.id).length).toBeGreaterThanOrEqual(4);
      expect(s.retos.length).toBeGreaterThanOrEqual(4);
    }
  });

  test('cada reto usa solo variables que ya existen cuando le toca (en orden)', () => {
    for (const s of SERVICIOS_LAB) {
      const disponibles = new Set<string>(VARIABLES_INICIALES);
      for (const r of s.retos) {
        const usadas = [r.ruta, r.cuerpo, r.solucion, r.campoIgual?.valor, r.pista].flatMap((v) => variablesUsadas(v));
        expect(usadas.filter((u) => !disponibles.has(u)), `${s.id}/${r.id}`).toEqual([]);
        if (r.guardar) disponibles.add(r.guardar.variable);
      }
    }
  });

  test('los retos que piden editar traen solución distinta del cuerpo inicial; banderas únicas', () => {
    const retos = SERVICIOS_LAB.flatMap((s) => s.retos);
    for (const r of retos.filter((x) => x.solucion)) expect(r.solucion).not.toEqual(r.cuerpo);
    const banderas = retos.map((r) => r.bandera);
    expect(new Set(banderas).size).toBe(banderas.length);
    for (const b of banderas) expect(b).toMatch(/^KODO\{\d{3}_[a-z_]+\}$/);
  });

  test('cada fragmento cita su archivo con líneas coherentes', () => {
    for (const f of FRAGMENTOS) {
      expect(f.hasta).toBeGreaterThanOrEqual(f.desde);
      expect(f.codigo.split('\n').length).toBe(f.hasta - f.desde + 1);
    }
  });
});
