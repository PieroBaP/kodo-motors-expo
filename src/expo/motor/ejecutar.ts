import type { Escena, ResultadoEscena } from '../tipos';
import { esRespuestaValida, normalizarRespuesta } from './normalizar';

/**
 * Corre una escena: simula el backend con la respuesta del público y evalúa sus pruebas.
 * La escena queda aprobada solo si todas las pruebas pasan, igual que en Jest.
 */
export function ejecutarEscena(escena: Escena, texto: string): ResultadoEscena {
  const respuesta = normalizarRespuesta(texto);
  const correcta = esRespuestaValida(texto, escena.respuestasValidas, escena.ignorarMayusculas);
  const simulacion = escena.simular({ respuesta, correcta });
  const resultados = escena.pruebas.map((prueba) => ({
    nombre: prueba.nombre,
    ...prueba.evaluar(simulacion),
  }));
  return {
    correcta,
    aprobada: resultados.every((r) => r.ok),
    simulacion,
    resultados,
  };
}
