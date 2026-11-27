import type { Escena } from '../tipos';
import { esObjeto, paso, pruebaCuerpo, pruebaEstado } from '../motor/ayudas';

export const s06Mysql: Escena = {
  id: 's06-mysql',
  semana: 6,
  titulo: 'MySQL, pool y secretos en .env',
  idea: 'La API se conecta a MySQL con un pool (conexiones reutilizables). Usuario y contraseña viven en .env, nunca en el código ni en GitHub.',
  pregunta: '¿Qué variable del .env lleva la contraseña de la base?',
  archivo: 'src/config/db.js',
  codigo: "const pool = mysql.createPool({\n  host: process.env.DB_HOST,\n  user: process.env.DB_USER,\n  password: process.env.{{hueco}},\n  database: 'kodo_db',\n});",
  placeholder: 'VARIABLE',
  pista: 'Mira el .env.example: DB_HOST, DB_PORT, DB_USER, DB_…',
  respuestasValidas: ['DB_PASSWORD'],
  pieza: 'mysql',
  simular: ({ respuesta, correcta }) => {
    const peticion = 'npm run dev → GET /api/salud';
    if (correcta) {
      return {
        peticion,
        pasos: [
          paso('servidor', 'Lee .env: DB_PASSWORD = ******** (nunca se imprime)'),
          paso('mysql', 'Conectado a MySQL 8.4 · base de datos: kodo_db'),
          paso('cliente', 'GET /api/salud'),
        ],
        respuesta: { estado: 200, cuerpo: { api: 'ok', bd: 'ok' } },
      };
    }
    return {
      peticion,
      pasos: [
        paso('servidor', `process.env.${respuesta || '¿?'} → undefined`),
        paso('mysql', "ER_ACCESS_DENIED_ERROR: Access denied for user 'kodo_api' (using password: NO)", 'error'),
        paso('cliente', 'GET /api/salud'),
      ],
      respuesta: { estado: 503, cuerpo: { api: 'ok', bd: 'caida' } },
    };
  },
  pruebas: [
    pruebaEstado('/api/salud responde 200', 200),
    pruebaCuerpo('la base de datos está conectada', 'bd: "ok"', (c) => esObjeto(c) && c.bd === 'ok'),
  ],
};
