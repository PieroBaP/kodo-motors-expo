import type { Escena } from '../tipos';
import { esObjeto, paso, pruebaCuerpo, pruebaEstado } from '../motor/ayudas';

const MENSAJE = 'Ya existe una reserva en Kodo Surquillo el 2026-12-02 a las 10:00';

export const s10Errores: Escena = {
  id: 's10-errores',
  semana: 10,
  titulo: 'Manejo de errores',
  idea: '400 = datos mal escritos. 404 = no existe. 409 = choca con algo que ya existe. 500 = se rompió algo nuestro. Un solo manejador central responde todos, sin filtrar detalles internos.',
  pregunta: 'Alguien reserva la misma sede, fecha y hora que otra cita. ¿Qué código lanzas?',
  archivo: 'src/services/reserva.service.js',
  codigo: "if (await reservaRepository.existeChoque(sede_id, fecha, hora)) {\n  throw new AppError({{hueco}}, '" + MENSAJE + "');\n}",
  placeholder: 'código',
  pista: 'No está mal escrita ni falta nada: CHOCA con otra.',
  respuestasValidas: ['409'],
  pieza: 'errores',
  simular: ({ respuesta, correcta }) => {
    const peticion = 'POST /api/reservas  { "sede_id": 1, "fecha": "2026-12-02", "hora": "10:00", ... }';
    const inicio = [
      paso('cliente', 'POST /api/reservas'),
      paso('validador', 'Formato correcto'),
      paso('repositorio', 'SELECT 1 FROM reservas WHERE sede_id = ? AND fecha = ? AND hora = ? AND estado IN (...)'),
      paso('mysql', '1 fila: ya hay una cita'),
    ];
    if (correcta) {
      return {
        peticion,
        pasos: [...inicio, paso('servicio', 'throw AppError(409) → manejarErrores responde')],
        respuesta: { estado: 409, cuerpo: { estado: 409, tipo: 'CONFLICTO', mensaje: MENSAJE, idTraza: 'e112f708' } },
      };
    }
    const codigo = Number(respuesta);
    const valido = Number.isInteger(codigo) && codigo >= 400 && codigo <= 599;
    const estado = valido ? codigo : 500;
    return {
      peticion,
      pasos: [
        ...inicio,
        paso('servicio', valido ? `${codigo} no describe un choque: el front mostrará el mensaje equivocado` : 'Código inválido → el manejador cae en 500', 'error'),
      ],
      respuesta: { estado, cuerpo: { estado, mensaje: valido ? MENSAJE : 'Error interno del servidor' } },
    };
  },
  pruebas: [
    pruebaEstado('reserva repetida → 409', 409),
    pruebaCuerpo('explica el choque sin detalles internos', 'mensaje "Ya existe una reserva..."', (c) => esObjeto(c) && c.mensaje === MENSAJE),
  ],
};
