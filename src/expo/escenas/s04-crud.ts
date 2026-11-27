import type { Escena } from '../tipos';
import { esObjeto, paso, pruebaCuerpo, pruebaEstado } from '../motor/ayudas';

const NUEVA_SEDE = { id: 4, nombre: 'Kodo Miraflores', distrito: 'Miraflores', telefono: '014447788', hora_apertura: '08:00', hora_cierre: '18:00' };

export const s04Crud: Escena = {
  id: 's04-crud',
  semana: 4,
  titulo: 'CRUD: crear, leer, actualizar, borrar',
  idea: 'Cada operación tiene su código: 200 leí o actualicé, 201 creé, 204 borré y no hay nada que devolver.',
  pregunta: 'Acabas de crear una sede. ¿Qué código respondes?',
  archivo: 'src/controllers/sedes.controller.js',
  codigo: 'async function crear(req, res) {\n  const sede = await sedesService.crear(req.body);\n  res.status({{hueco}}).json(sede);\n}',
  placeholder: 'código',
  pista: 'No es 200: algo nuevo nació.',
  respuestasValidas: ['201'],
  pieza: 'crud',
  simular: ({ respuesta, correcta }) => {
    const peticion = 'POST /api/sedes  { "nombre": "Kodo Miraflores", ... }';
    const base = [
      paso('cliente', 'POST /api/sedes'),
      paso('ruta', "router.post('/api/sedes')"),
      paso('validador', 'Datos válidos'),
      paso('servicio', 'El nombre no se repite'),
      paso('repositorio', 'INSERT INTO sedes (...) VALUES (?, ?, ...)'),
      paso('mysql', 'insertId = 4'),
    ];
    if (correcta) {
      return { peticion, pasos: [...base, paso('controlador', 'res.status(201).json(sede)')], respuesta: { estado: 201, cuerpo: NUEVA_SEDE } };
    }
    const codigo = Number(respuesta);
    if (Number.isInteger(codigo) && codigo >= 100 && codigo <= 599) {
      return {
        peticion,
        pasos: [...base, paso('controlador', `Responde ${codigo}: el cliente no se entera de que se CREÓ algo`, 'error')],
        respuesta: { estado: codigo, cuerpo: codigo === 204 ? '' : NUEVA_SEDE },
      };
    }
    return {
      peticion,
      pasos: [...base, paso('controlador', `RangeError: Invalid status code: ${respuesta || 'undefined'}`, 'error')],
      respuesta: { estado: 500, cuerpo: { mensaje: 'Error interno del servidor' } },
    };
  },
  pruebas: [
    pruebaEstado('POST /api/sedes responde 201', 201),
    pruebaCuerpo('devuelve la sede con su id nuevo', '{ id: 4, ... }', (c) => esObjeto(c) && c.id === 4),
  ],
};
