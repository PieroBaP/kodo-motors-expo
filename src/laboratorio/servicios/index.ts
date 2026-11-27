import type { ServicioLab } from '../tipos';
import { promociones } from './promociones';
import { cotizaciones } from './cotizaciones';
import { pruebasManejo } from './pruebas-manejo';
import { recordatorios } from './recordatorios';

/** En el orden de la exposición: un servicio por integrante. */
export const SERVICIOS_LAB: readonly ServicioLab[] = [promociones, cotizaciones, pruebasManejo, recordatorios];

/** Variables que crea la preparación (login + cliente + vehículo) antes de cualquier reto. */
export const VARIABLES_INICIALES = [
  'sufijo', 'telefono', 'placa', 'codigo', 'codigoMin', 'licencia', 'hoy', 'enUnMes', 'fechaPrueba', 'horaPrueba',
  'horaOtra', 'clienteId', 'vehiculoId',
] as const;
