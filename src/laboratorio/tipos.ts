/**
 * Contrato del laboratorio: los 4 servicios del grupo contra la API REAL (no simulada).
 * Cada servicio = recorrido por su código + retos estilo Hack The Box (provocar una respuesta y capturar la bandera).
 */

export type IdServicio = 'contactos' | 'promociones' | 'cotizaciones' | 'recordatorios';

export type CapaLab = 'ruta' | 'validador' | 'controlador' | 'servicio' | 'repositorio' | 'modelo';

/** Fragmento de código real del backend, con su archivo y líneas. */
export interface PasoCodigo {
  servicio: IdServicio;
  capa: CapaLab;
  archivo: string;
  desde: number;
  hasta: number;
  codigo: string;
  decir: string;
}

export type Metodo = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/** Valor JSON; los textos pueden llevar {{variable}}. */
export type Json = string | number | boolean | null | Json[] | { [clave: string]: Json };
export type CuerpoJson = { [clave: string]: Json };

export interface Reto {
  id: string;
  titulo: string;
  /** Qué hay que lograr, en una línea. */
  objetivo: string;
  metodo: Metodo;
  /** Ruta con {{variables}}, p. ej. /api/promociones/{{promocionId}} */
  ruta: string;
  /** Cuerpo con el que arranca la consola. */
  cuerpo?: CuerpoJson;
  /** Cuerpo que resuelve el reto, si hay que editar el inicial. */
  solucion?: CuerpoJson;
  esperado: number;
  /** El mensaje de error debe contener este texto. */
  mensajeIncluye?: string;
  /** El 400 debe señalar este campo en errores[]. */
  campoConError?: string;
  /** Un campo de la respuesta debe valer esto. */
  campoIgual?: { campo: string; valor: Json };
  /** Guarda un campo de la respuesta como variable para los retos siguientes. */
  guardar?: { variable: string; campo: string };
  pista: string;
  /** Por qué respondió así: lo que se explica al público. */
  explicacion: string;
  bandera: string;
}

export interface ServicioLab {
  id: IdServicio;
  nombre: string;
  integrante: number;
  /** Para qué existe el servicio, en una línea. */
  proposito: string;
  /** La regla de negocio principal, en una línea. */
  regla: string;
  ruta: string;
  retos: readonly Reto[];
}

export type Variables = Readonly<Record<string, string | number>>;

export interface RespuestaApi {
  estado: number;
  cuerpo: unknown;
  ms: number;
}

export interface Evaluacion {
  superado: boolean;
  motivo: string;
}
