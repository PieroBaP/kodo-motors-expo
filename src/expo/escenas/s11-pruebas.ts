import type { Escena } from '../tipos';
import { paso, pruebaEstado, pruebaHecho } from '../motor/ayudas';

const MATCHERS_DE_IGUALDAD = ['toBe', 'toEqual', 'toStrictEqual'];

export const s11Pruebas: Escena = {
  id: 's11-pruebas',
  semana: 11,
  titulo: 'Pruebas automáticas con Jest',
  idea: 'Una prueba es: preparo, ejecuto y compruebo. Se escribe una vez y se corre mil. Si alguien rompe la regla mañana, la prueba lo grita.',
  pregunta: 'Completa la comprobación: pedir una sede que no existe debe dar 404.',
  archivo: 'tests/integracion/sedes.api.test.js',
  codigo: "test('GET /api/sedes/999 → 404', async () => {\n  const res = await request(app).get('/api/sedes/999');\n  expect(res.status).{{hueco}}(404);\n});",
  placeholder: 'matcher',
  pista: 'El matcher más usado de Jest para valores simples.',
  respuestasValidas: MATCHERS_DE_IGUALDAD,
  pieza: 'pruebas',
  simular: ({ respuesta, correcta }) => {
    const peticion = 'npx jest tests/integracion/sedes.api.test.js';
    const viaje = [
      paso('terminal', 'Jest prepara app con el repositorio simulado (jest.mock)'),
      paso('cliente', 'Supertest → GET /api/sedes/999'),
      paso('servicio', 'sedesService.buscar(999) → NotFoundError'),
    ];
    if (correcta) {
      return {
        peticion,
        pasos: [...viaje, paso('terminal', `expect(404).${respuesta}(404) ✓`)],
        respuesta: { estado: 404, cuerpo: { mensaje: 'No existe una sede con id 999' } },
        hechos: { matcherValido: true },
      };
    }
    return {
      peticion,
      pasos: [...viaje, paso('terminal', `TypeError: expect(...).${respuesta || '¿?'} is not a function`, 'error')],
      respuesta: { estado: 404, cuerpo: { mensaje: 'No existe una sede con id 999' } },
      hechos: { matcherValido: false },
    };
  },
  pruebas: [
    pruebaEstado('la API responde 404', 404),
    pruebaHecho('la comprobación de Jest corre', 'matcherValido', true),
  ],
};
