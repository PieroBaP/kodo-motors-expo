/**
 * Datos de ejemplo tomados del seed real del backend (kodo-motors-backend/database/02_seed.sql).
 */
export interface Sede {
  id: number;
  nombre: string;
  distrito: string;
  telefono: string;
  hora_apertura: string;
  hora_cierre: string;
}

export const SEDES: readonly Sede[] = [
  { id: 1, nombre: 'Kodo Surquillo', distrito: 'Surquillo', telefono: '014445566', hora_apertura: '08:00', hora_cierre: '18:00' },
  { id: 2, nombre: 'Kodo La Molina', distrito: 'La Molina', telefono: '013487788', hora_apertura: '08:30', hora_cierre: '17:30' },
  { id: 3, nombre: 'Kodo San Miguel', distrito: 'San Miguel', telefono: '015661122', hora_apertura: '09:00', hora_cierre: '18:00' },
];

export function buscarSede(id: number): Sede | undefined {
  return SEDES.find((s) => s.id === id);
}
