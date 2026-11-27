import type { PiezaSistema } from './tipos';

/** Nombre corto de cada pieza en el mapa del sistema que se va armando. */
export const NOMBRE_PIEZA: Readonly<Record<PiezaSistema, string>> = {
  http: 'HTTP',
  node: 'Node',
  express: 'Express',
  crud: 'CRUD',
  capas: 'Capas',
  mysql: 'MySQL',
  repositorio: 'Repositorio',
  frontend: 'Front',
  validacion: 'Validación',
  errores: 'Errores',
  pruebas: 'Pruebas',
};
