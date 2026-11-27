import type { Escena } from '../tipos';
import { esObjeto, paso, pruebaCuerpo, pruebaEstado } from '../motor/ayudas';
import { buscarSede } from '../datos/kodo';

const ID_PEDIDO = 3;

export const s03Express: Escena = {
  id: 's03-express',
  semana: 3,
  titulo: 'Express: rutas y lo que trae la petición',
  idea: 'Lo que va en la URL como /sedes/3 llega en req.params; lo que va después del ? llega en req.query; lo del cuerpo, en req.body.',
  pregunta: 'GET /api/sedes/3 — ¿de dónde sacas el 3?',
  archivo: 'src/controllers/sedes.controller.js',
  codigo: "router.get('/api/sedes/:id', (req, res) => {\n  const id = Number(req.{{hueco}}.id);\n  res.json(sedesService.buscar(id));\n});",
  placeholder: 'params · query · body',
  pista: 'El :id está dentro de la ruta.',
  respuestasValidas: ['params'],
  pieza: 'express',
  simular: ({ respuesta, correcta }) => {
    const peticion = `GET /api/sedes/${ID_PEDIDO}`;
    if (correcta) {
      return {
        peticion,
        pasos: [
          paso('cliente', peticion),
          paso('ruta', "'/api/sedes/:id' → req.params = { id: '3' }"),
          paso('controlador', 'Number(req.params.id) → 3'),
          paso('servicio', 'sedesService.buscar(3)'),
          paso('repositorio', 'SELECT * FROM sedes WHERE id = ?  [3]'),
          paso('mysql', '1 fila'),
        ],
        respuesta: { estado: 200, cuerpo: buscarSede(ID_PEDIDO) },
      };
    }
    if (respuesta === 'query' || respuesta === 'body') {
      return {
        peticion,
        pasos: [
          paso('cliente', peticion),
          paso('ruta', `req.${respuesta} no trae id`),
          paso('controlador', `Number(req.${respuesta}.id) → NaN`, 'error'),
        ],
        respuesta: { estado: 400, cuerpo: { mensaje: 'El id debe ser un entero positivo' } },
      };
    }
    return {
      peticion,
      pasos: [
        paso('cliente', peticion),
        paso('controlador', `TypeError: Cannot read properties of undefined (reading 'id')`, 'error'),
      ],
      respuesta: { estado: 500, cuerpo: { mensaje: 'Error interno del servidor' } },
    };
  },
  pruebas: [
    pruebaEstado('GET /api/sedes/3 responde 200', 200),
    pruebaCuerpo('devuelve Kodo San Miguel', '{ nombre: "Kodo San Miguel" }', (c) => esObjeto(c) && c.nombre === 'Kodo San Miguel'),
  ],
};
