import type { ServicioLab } from '../tipos';
import { contactos } from './contactos';
import { promociones } from './promociones';
import { cotizaciones } from './cotizaciones';
import { recordatorios } from './recordatorios';

/** En el orden de la exposición: primero el cliente, luego lo que se le ofrece, cotiza y avisa. */
export const SERVICIOS_LAB: readonly ServicioLab[] = [contactos, promociones, cotizaciones, recordatorios];

/** Variables que crea la preparación (login + cliente + vehículo) antes de cualquier reto. */
export const VARIABLES_INICIALES = [
  'sufijo', 'telefono', 'telefonoNuevo', 'placa', 'codigo', 'codigoMin', 'hoy', 'enUnMes', 'clienteId', 'vehiculoId',
] as const;
