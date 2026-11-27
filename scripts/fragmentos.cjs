// Copia fragmentos REALES del backend al laboratorio, con su número de línea.
// Uso: npm run fragmentos            (backend en ../kodo-motors-expo-backend)
//      node scripts/fragmentos.cjs <backend> --ver   (solo muestra los fragmentos)
const fs = require('fs');
const path = require('path');

const backend = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : path.resolve(__dirname, '../../kodo-motors-expo-backend');
const ver = process.argv.includes('--ver');
const salida = path.resolve(__dirname, '../src/laboratorio/datos/fragmentos.ts');

// [servicio, capa, archivo, desde, hasta, qué decir]
const PASOS = [
  ['contactos', 'ruta', 'src/routes/clientes.routes.js', 12, 16, 'Las 5 puertas del servicio. Antes del controlador, cada una pasa por sus reglas, validar y soloCamposPermitidos.'],
  ['contactos', 'validador', 'src/validators/clientes.validators.js', 17, 21, 'El portero: celular peruano, 9 dígitos que empiezan en 9. Se pide como texto para no perder dígitos.'],
  ['contactos', 'servicio', 'src/services/clientes.service.js', 17, 26, 'LA REGLA: un teléfono, un cliente. Ni siquiera se reutiliza el de un cliente dado de baja → 409.'],
  ['contactos', 'repositorio', 'src/repositories/clientes.repository.js', 29, 33, 'Único lugar con SQL. El valor va con ?: MySQL lo trata como dato, nunca como código (sin inyección SQL).'],
  ['contactos', 'servicio', 'src/services/clientes.service.js', 43, 50, 'No se da de baja a un cliente con autos activos: el auto se quedaría sin dueño.'],
  ['contactos', 'repositorio', 'src/repositories/clientes.repository.js', 50, 53, 'DELETE no borra la fila: pone activo = 0. Así sus cotizaciones y recordatorios no quedan huérfanos.'],

  ['promociones', 'ruta', 'src/routes/promociones.routes.js', 11, 15, 'Cada petición recorre las mismas capas: ruta → validador → controlador → servicio → repositorio.'],
  ['promociones', 'validador', 'src/validators/promociones.validators.js', 6, 12, 'El portero: el código es obligatorio, con formato fijo, y se pasa a mayúsculas. Si no cumple → 400.'],
  ['promociones', 'controlador', 'src/controllers/promociones.controller.js', 17, 19, 'El mesero: no decide nada. Pasa los datos al servicio y responde 201 Created.'],
  ['promociones', 'servicio', 'src/services/promociones.service.js', 36, 44, 'LA REGLA: la fecha de fin no puede ir antes del inicio, ni estar ya vencida.'],
  ['promociones', 'repositorio', 'src/repositories/promociones.repository.js', 37, 44, 'El INSERT con ?: los valores viajan aparte del SQL.'],
  ['promociones', 'servicio', 'src/services/promociones.service.js', 66, 70, 'DELETE desactiva: las órdenes antiguas siguen sabiendo qué promoción usaron.'],

  ['cotizaciones', 'validador', 'src/validators/cotizaciones.validators.js', 6, 11, 'El portero prohíbe precio_lista, estado y fecha: esos datos no los decide el cliente.'],
  ['cotizaciones', 'servicio', 'src/services/cotizaciones.service.js', 41, 58, 'LA REGLA: el precio sale del catálogo, en el servidor. Además: con stock y una sola vigente por cliente y auto.'],
  ['cotizaciones', 'modelo', 'src/models/cotizacion.model.js', 18, 20, 'El precio final se calcula en céntimos: en JavaScript 0.1 + 0.2 no da 0.3.'],
  ['cotizaciones', 'modelo', 'src/models/cotizacion.model.js', 5, 7, 'Máquina de estados: vigente pasa a aceptada o rechazada. Esas dos son finales.'],
  ['cotizaciones', 'servicio', 'src/utils/estados.js', 5, 14, 'Una sola función revisa los cambios de estado de todos los servicios. Cambio no permitido → 409.'],

  ['recordatorios', 'servicio', 'src/services/recordatorios.service.js', 29, 42, 'LA REGLA: solo se avisa por un canal que el cliente aceptó. El mensaje de error dice qué canal usar.'],
  ['recordatorios', 'servicio', 'src/services/recordatorios.service.js', 44, 58, 'Nunca dos veces lo mismo: un solo recordatorio pendiente por auto y servicio.'],
  ['recordatorios', 'modelo', 'src/models/recordatorio.model.js', 5, 9, 'pendiente → enviado → agendado. En cualquier punto se puede descartar.'],
  ['recordatorios', 'repositorio', 'src/repositories/recordatorios.repository.js', 59, 65, '"AND estado = ?": si dos personas cambian el estado a la vez, solo una gana.'],
];

const recortar = (lineas) => {
  const sangria = Math.min(...lineas.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
  return lineas.map((l) => l.slice(sangria));
};

const pasos = PASOS.map(([servicio, capa, archivo, desde, hasta, decir]) => {
  const lineas = fs.readFileSync(path.join(backend, archivo), 'utf8').split(/\r?\n/);
  if (hasta > lineas.length) throw new Error(`${archivo} tiene ${lineas.length} líneas`);
  return { servicio, capa, archivo, desde, hasta, codigo: recortar(lineas.slice(desde - 1, hasta)).join('\n'), decir };
});

if (ver) {
  for (const p of pasos) console.log(`\n### ${p.servicio} · ${p.archivo}:${p.desde}-${p.hasta}\n${p.codigo}`);
} else {
  const ts = `// GENERADO desde kodo-motors-expo-backend con scripts/fragmentos.cjs (npm run fragmentos): no editar a mano.
// Código real del backend, con su archivo y número de línea, para que el expositor lo señale.
import type { PasoCodigo } from '../tipos';

export const FRAGMENTOS: readonly PasoCodigo[] = ${JSON.stringify(pasos, null, 2)};
`;
  fs.writeFileSync(salida, ts);
  console.log('ok', pasos.length, 'fragmentos');
}
