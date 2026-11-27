import type { Escena } from '../tipos';
import { paso, pruebaCuerpo, pruebaEstado } from '../motor/ayudas';
import { SEDES } from '../datos/kodo';

export const s01Http: Escena = {
  id: 's01-http',
  semana: 1,
  titulo: 'HTTP: el idioma entre cliente y servidor',
  idea: 'El cliente pide, el servidor responde. Cada pedido lleva un método (el verbo) y una ruta (el recurso).',
  pregunta: '¿Con qué método pide Postman la lista de sedes?',
  archivo: 'peticion.http',
  codigo: '{{hueco}} /api/sedes HTTP/1.1\nHost: localhost:4000\nAccept: application/json',
  placeholder: 'MÉTODO',
  pista: 'Solo quieres leer, sin cambiar nada.',
  respuestasValidas: ['GET'],
  ignorarMayusculas: true,
  pieza: 'http',
  simular: ({ respuesta, correcta }) => {
    const metodo = respuesta.toUpperCase() || '(vacío)';
    const peticion = `${metodo} /api/sedes`;
    if (correcta) {
      return {
        peticion,
        pasos: [
          paso('cliente', 'Postman envía GET /api/sedes'),
          paso('ruta', "router.get('/api/sedes') coincide"),
          paso('controlador', 'sedesController.listar'),
          paso('servicio', 'sedesService.listar()'),
          paso('repositorio', 'SELECT * FROM sedes WHERE activa = 1'),
          paso('mysql', `${SEDES.length} filas`),
        ],
        respuesta: { estado: 200, cuerpo: SEDES },
      };
    }
    if (metodo === 'POST') {
      return {
        peticion,
        pasos: [
          paso('cliente', 'Postman envía POST sin cuerpo'),
          paso('ruta', "router.post('/api/sedes') coincide"),
          paso('validador', 'Falta el nombre: POST es para CREAR, no para leer', 'error'),
        ],
        respuesta: { estado: 400, cuerpo: { mensaje: 'Datos inválidos', errores: [{ campo: 'nombre', mensaje: 'El nombre es obligatorio' }] } },
      };
    }
    return {
      peticion,
      pasos: [
        paso('cliente', `Postman envía ${metodo} /api/sedes`),
        paso('ruta', `Ninguna ruta acepta ${metodo} en /api/sedes`, 'error'),
      ],
      respuesta: { estado: 404, cuerpo: { mensaje: `Ruta no encontrada: ${metodo} /api/sedes` } },
    };
  },
  pruebas: [
    pruebaEstado('GET /api/sedes responde 200', 200),
    pruebaCuerpo('devuelve las 3 sedes', 'un arreglo de 3 sedes', (c) => Array.isArray(c) && c.length === SEDES.length),
  ],
};
