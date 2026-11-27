import type { Escena } from '../tipos';
import { s01Http } from './s01-http';
import { s02Node } from './s02-node';
import { s03Express } from './s03-express';
import { s04Crud } from './s04-crud';
import { s05Capas } from './s05-capas';
import { s06Mysql } from './s06-mysql';
import { s07Repositorio } from './s07-repositorio';
import { s08Frontend } from './s08-frontend';
import { s09Validacion } from './s09-validacion';
import { s10Errores } from './s10-errores';
import { s11Pruebas } from './s11-pruebas';

// La semana 12 no tuvo clase con material. Pendiente: semanas 13-15 (seguridad, JWT, integración, despliegue).
export const ESCENAS: readonly Escena[] = [
  s01Http,
  s02Node,
  s03Express,
  s04Crud,
  s05Capas,
  s06Mysql,
  s07Repositorio,
  s08Frontend,
  s09Validacion,
  s10Errores,
  s11Pruebas,
];
