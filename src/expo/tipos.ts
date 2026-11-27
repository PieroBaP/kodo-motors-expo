/**
 * Contrato de una escena de la presentación.
 * Una escena = una semana del curso: pregunta → campo en el código → simulación del backend → pruebas.
 */

export const CAPAS = [
  'terminal',
  'servidor',
  'cliente',
  'ruta',
  'validador',
  'controlador',
  'servicio',
  'repositorio',
  'mysql',
] as const;

export type Capa = (typeof CAPAS)[number];

export type EstadoPaso = 'ok' | 'error';

/** Un salto de la petición por una capa del backend. */
export interface Paso {
  capa: Capa;
  nota: string;
  estado: EstadoPaso;
}

export interface RespuestaHttp {
  estado: number;
  cuerpo: unknown;
  cabeceras?: Readonly<Record<string, string>>;
}

/** Lo que "ocurrió en el backend" con la respuesta que escribió el público. */
export interface Simulacion {
  peticion: string;
  pasos: readonly Paso[];
  respuesta: RespuestaHttp;
  /** Datos internos que las pruebas pueden revisar además del HTTP (p. ej. en qué capa quedó una regla). */
  hechos?: Readonly<Record<string, string | number | boolean>>;
}

export interface ResultadoPrueba {
  nombre: string;
  ok: boolean;
  esperado: string;
  recibido: string;
}

export interface Prueba {
  nombre: string;
  evaluar: (simulacion: Simulacion) => Omit<ResultadoPrueba, 'nombre'>;
}

/** Piezas del sistema Kodo Motors que se van encendiendo. */
export type PiezaSistema =
  | 'http'
  | 'node'
  | 'express'
  | 'crud'
  | 'capas'
  | 'mysql'
  | 'repositorio'
  | 'frontend'
  | 'validacion'
  | 'errores'
  | 'pruebas';

export interface EntradaSimulacion {
  /** Respuesta ya normalizada. */
  respuesta: string;
  /** Si coincide con alguna respuesta válida. */
  correcta: boolean;
}

export interface Escena {
  id: string;
  semana: number;
  titulo: string;
  /** Explicación para dummies: dos líneas como máximo. */
  idea: string;
  pregunta: string;
  archivo: string;
  /** Código con el marcador {{hueco}} donde va el campo. */
  codigo: string;
  placeholder: string;
  pista: string;
  respuestasValidas: readonly string[];
  /** Si true, "GET" y "get" valen igual. */
  ignorarMayusculas?: boolean;
  pieza: PiezaSistema;
  simular: (entrada: EntradaSimulacion) => Simulacion;
  pruebas: readonly Prueba[];
}

export interface ResultadoEscena {
  correcta: boolean;
  aprobada: boolean;
  simulacion: Simulacion;
  resultados: readonly ResultadoPrueba[];
}
