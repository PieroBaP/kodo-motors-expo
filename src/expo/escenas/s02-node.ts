import type { Escena } from '../tipos';
import { esObjeto, paso, pruebaCuerpo, pruebaEstado } from '../motor/ayudas';

export const s02Node: Escena = {
  id: 's02-node',
  semana: 2,
  titulo: 'Node.js: JavaScript fuera del navegador',
  idea: 'Node ejecuta JavaScript en el servidor. npm instala librerías y corre los scripts de package.json.',
  pregunta: '¿Qué script levanta la API y la reinicia sola cada vez que guardas?',
  archivo: 'terminal',
  codigo: '// package.json → "scripts"\n//   "start": "node src/server.js"\n//   "dev":   "nodemon src/server.js"\n\n$ npm run {{hueco}}',
  placeholder: 'script',
  pista: 'Es el script que usa nodemon.',
  respuestasValidas: ['dev'],
  pieza: 'node',
  simular: ({ respuesta, correcta }) => {
    const peticion = `npm run ${respuesta || '(vacío)'}`;
    if (correcta) {
      return {
        peticion,
        pasos: [
          paso('terminal', 'nodemon src/server.js'),
          paso('servidor', 'API de Kodo Motors en http://localhost:4000 · vigilando cambios'),
          paso('cliente', 'GET /api/salud'),
        ],
        respuesta: { estado: 200, cuerpo: { estado: 'ok', recargaAutomatica: true } },
      };
    }
    if (respuesta === 'start') {
      return {
        peticion,
        pasos: [
          paso('terminal', 'node src/server.js'),
          paso('servidor', 'Levanta, pero sin nodemon: guardas un cambio y nadie reinicia', 'error'),
          paso('cliente', 'GET /api/salud'),
        ],
        respuesta: { estado: 200, cuerpo: { estado: 'ok', recargaAutomatica: false } },
      };
    }
    return {
      peticion,
      pasos: [paso('terminal', `npm error Missing script: "${respuesta}"`, 'error')],
      respuesta: { estado: 0, cuerpo: 'Sin servidor: nadie escucha en el puerto 4000' },
    };
  },
  pruebas: [
    pruebaEstado('la API responde en /api/salud', 200),
    pruebaCuerpo('se reinicia sola al guardar', 'recargaAutomatica: true', (c) => esObjeto(c) && c.recargaAutomatica === true),
  ],
};
