import type { Escena } from '../tipos';
import { paso, pruebaCuerpo, pruebaEstado } from '../motor/ayudas';
import { SEDES } from '../datos/kodo';

const ATAQUE = "' OR '1'='1";

export const s07Repositorio: Escena = {
  id: 's07-repositorio',
  semana: 7,
  titulo: 'Repositorio y placeholders',
  idea: 'El repositorio es el único que habla SQL. Los datos van aparte con ?: así MySQL nunca confunde un dato con una orden.',
  pregunta: `Un atacante busca el distrito  ${ATAQUE}  ¿Qué pones para que no robe nada?`,
  archivo: 'src/repositories/sedes.repository.js',
  codigo: "const [filas] = await pool.query(\n  'SELECT * FROM sedes WHERE distrito = {{hueco}}',\n  [distrito]\n);",
  placeholder: '¿?',
  pista: 'Un solo carácter: el placeholder.',
  respuestasValidas: ['?'],
  pieza: 'repositorio',
  simular: ({ respuesta, correcta }) => {
    const peticion = `GET /api/sedes?distrito=${ATAQUE}`;
    const inicio = [
      paso('cliente', peticion),
      paso('ruta', "req.query.distrito = \"' OR '1'='1\""),
      paso('servicio', 'sedesService.listar({ distrito })'),
    ];
    if (correcta) {
      return {
        peticion,
        pasos: [
          ...inicio,
          paso('repositorio', "WHERE distrito = ?  → el ataque viaja como TEXTO"),
          paso('mysql', `Ningún distrito se llama "${ATAQUE}" → 0 filas`),
        ],
        respuesta: { estado: 200, cuerpo: [] },
      };
    }
    const concatena = respuesta.includes('id') || respuesta.includes('distrito') || respuesta.includes('+') || respuesta.includes('${');
    if (concatena) {
      return {
        peticion,
        pasos: [
          ...inicio,
          paso('repositorio', "WHERE distrito = '' OR '1'='1'  → el texto se volvió SQL"),
          paso('mysql', 'INYECCIÓN SQL: devolvió TODAS las sedes', 'error'),
        ],
        respuesta: { estado: 200, cuerpo: SEDES },
      };
    }
    return {
      peticion,
      pasos: [...inicio, paso('mysql', `ER_PARSE_ERROR cerca de '${respuesta}'`, 'error')],
      respuesta: { estado: 500, cuerpo: { mensaje: 'Error interno del servidor' } },
    };
  },
  pruebas: [
    pruebaEstado('la búsqueda responde 200', 200),
    pruebaCuerpo('el ataque no devuelve ninguna sede', '[]', (c) => Array.isArray(c) && c.length === 0),
  ],
};
