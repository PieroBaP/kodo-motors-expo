import type { Evaluacion, Reto, RespuestaApi, Variables } from './tipos';
import { interpolarCuerpo } from './variables';

const esObjeto = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** ¿La respuesta real de la API cumple el objetivo del reto? Solo compara: nunca ejecuta nada. */
export function evaluarReto(reto: Reto, respuesta: RespuestaApi, variables: Variables = {}): Evaluacion {
  if (respuesta.estado !== reto.esperado) {
    return { superado: false, motivo: `Se esperaba ${reto.esperado} y la API respondió ${respuesta.estado || 'sin conexión'}` };
  }
  const cuerpo = esObjeto(respuesta.cuerpo) ? respuesta.cuerpo : {};

  if (reto.mensajeIncluye) {
    const mensaje = typeof cuerpo.mensaje === 'string' ? cuerpo.mensaje : '';
    if (!mensaje.includes(reto.mensajeIncluye)) {
      return { superado: false, motivo: `El código es ${reto.esperado}, pero por otra razón: "${mensaje}"` };
    }
  }
  if (reto.campoConError) {
    const errores = Array.isArray(cuerpo.errores) ? cuerpo.errores : [];
    const campos = errores.map((e) => (esObjeto(e) ? e.campo : null));
    if (!campos.includes(reto.campoConError)) {
      return { superado: false, motivo: `Es 400, pero no por ${reto.campoConError}` };
    }
  }
  if (reto.campoIgual) {
    const { campo } = reto.campoIgual;
    const valor = interpolarCuerpo({ v: reto.campoIgual.valor }, variables).v;
    if (cuerpo[campo] !== valor) {
      return { superado: false, motivo: `${campo} debía ser ${JSON.stringify(valor)} y llegó ${JSON.stringify(cuerpo[campo])}` };
    }
  }
  return { superado: true, motivo: reto.explicacion };
}
