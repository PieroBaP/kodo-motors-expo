import type { Escena } from '../tipos';
import { paso, pruebaEstado, pruebaHecho } from '../motor/ayudas';
import { SEDES } from '../datos/kodo';

const ORIGEN_FRONT = 'http://localhost:3001';

export const s08Frontend: Escena = {
  id: 's08-frontend',
  semana: 8,
  titulo: 'Frontend + backend: fetch y CORS',
  idea: 'El front (puerto 3001) y la API (puerto 4000) son "sitios distintos". El navegador bloquea la respuesta salvo que la API diga: "a este origen sí le hablo" (CORS).',
  pregunta: 'El portal pide las sedes con fetch. ¿Qué middleware deja pasar la respuesta?',
  archivo: 'src/app.js',
  codigo: "const app = express();\napp.use({{hueco}}({ origin: 'http://localhost:3001' }));\napp.use(express.json());",
  placeholder: 'middleware',
  pista: 'Se llama igual que la política del navegador.',
  respuestasValidas: ['cors'],
  pieza: 'frontend',
  simular: ({ correcta }) => {
    const peticion = `fetch('http://localhost:4000/api/sedes')  desde ${ORIGEN_FRONT}`;
    const servidor = [
      paso('ruta', 'GET /api/sedes'),
      paso('repositorio', 'SELECT * FROM sedes WHERE activa = 1'),
      paso('mysql', '3 filas'),
    ];
    if (correcta) {
      return {
        peticion,
        pasos: [...servidor, paso('cliente', `Access-Control-Allow-Origin: ${ORIGEN_FRONT} → el navegador entrega los datos`)],
        respuesta: { estado: 200, cuerpo: SEDES, cabeceras: { 'access-control-allow-origin': ORIGEN_FRONT } },
        hechos: { navegadorEntrega: true },
      };
    }
    return {
      peticion,
      pasos: [...servidor, paso('cliente', 'Blocked by CORS policy: falta Access-Control-Allow-Origin', 'error')],
      respuesta: { estado: 200, cuerpo: SEDES },
      hechos: { navegadorEntrega: false },
    };
  },
  pruebas: [
    pruebaEstado('la API responde 200', 200),
    pruebaHecho('el navegador entrega las sedes al portal', 'navegadorEntrega', true),
  ],
};
