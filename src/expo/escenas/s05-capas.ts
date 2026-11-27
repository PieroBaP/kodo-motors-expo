import type { Escena } from '../tipos';
import { paso, pruebaEstado, pruebaHecho } from '../motor/ayudas';

export const s05Capas: Escena = {
  id: 's05-capas',
  semana: 5,
  titulo: 'Arquitectura por capas',
  idea: 'Ruta = qué URL. Controlador = lee y responde. Servicio = las reglas del negocio. Repositorio = el SQL. Cada uno a lo suyo.',
  pregunta: 'Regla: "no se da de baja una sede con citas pendientes". ¿En qué capa va?',
  archivo: 'src/services/sedes.service.js',
  codigo: '// La tarea nocturna llama directo al servicio, SIN pasar por el controlador:\n//   await sedesService.darDeBaja(1)\n\n// Capa donde vive la regla de negocio → {{hueco}}',
  placeholder: 'capa',
  pista: 'La regla tiene que valer venga de donde venga la orden.',
  respuestasValidas: ['servicio', 'servicios', 'service', 'services', 'sedes.service.js'],
  ignorarMayusculas: true,
  pieza: 'capas',
  simular: ({ respuesta, correcta }) => {
    const peticion = 'Tarea nocturna → sedesService.darDeBaja(1)';
    if (correcta) {
      return {
        peticion,
        pasos: [
          paso('servicio', 'Cuenta citas pendientes de Kodo Surquillo: 2 → ConflictError'),
        ],
        respuesta: { estado: 409, cuerpo: { mensaje: 'No se puede dar de baja la sede: tiene citas generadas pendientes (2)' } },
        hechos: { capaDeLaRegla: 'servicio' },
      };
    }
    return {
      peticion,
      pasos: [
        paso('servicio', `Sin regla: quedó en "${respuesta || '¿?'}" y la tarea no pasa por ahí`, 'error'),
        paso('repositorio', 'UPDATE sedes SET activa = 0 WHERE id = 1'),
        paso('mysql', 'Sede dada de baja con 2 citas huérfanas'),
      ],
      respuesta: { estado: 204, cuerpo: '' },
      hechos: { capaDeLaRegla: respuesta || '(vacío)' },
    };
  },
  pruebas: [
    pruebaEstado('darDeBaja con citas pendientes → 409', 409),
    pruebaHecho('la regla vive en el servicio', 'capaDeLaRegla', 'servicio'),
  ],
};
