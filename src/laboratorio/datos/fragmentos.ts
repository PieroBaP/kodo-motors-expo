// GENERADO desde kodo-motors-expo-backend con scripts/fragmentos.cjs (npm run fragmentos): no editar a mano.
// Código real del backend, con su archivo y número de línea, para que el expositor lo señale.
import type { PasoCodigo } from '../tipos';

export const FRAGMENTOS: readonly PasoCodigo[] = [
  {
    "servicio": "contactos",
    "capa": "ruta",
    "archivo": "src/routes/clientes.routes.js",
    "desde": 12,
    "hasta": 16,
    "codigo": "enrutador.get('/', reglasFiltrosClientes(), validar, controlador.listar);\nenrutador.get('/:id', idParam(), validar, controlador.buscarPorId);\nenrutador.post('/', reglasCliente(), validar, camposDeCliente, controlador.crear);\nenrutador.put('/:id', idParam(), reglasCliente(true), validar, camposDeCliente, controlador.actualizar);\nenrutador.delete('/:id', idParam(), validar, controlador.darDeBaja);",
    "decir": "Las 5 puertas del servicio. Antes del controlador, cada una pasa por sus reglas, validar y soloCamposPermitidos."
  },
  {
    "servicio": "contactos",
    "capa": "validador",
    "archivo": "src/validators/clientes.validators.js",
    "desde": 17,
    "hasta": 21,
    "codigo": "// Se exige texto: enviado como número, un 0 inicial se perdería\n(parcial ? body('telefono').optional() : body('telefono'))\n  .isString().withMessage('El teléfono debe enviarse como texto de 9 dígitos').bail()\n  .trim()\n  .matches(FORMATO_CELULAR).withMessage('El teléfono debe tener 9 dígitos y empezar en 9'),",
    "decir": "El portero: celular peruano, 9 dígitos que empiezan en 9. Se pide como texto para no perder dígitos."
  },
  {
    "servicio": "contactos",
    "capa": "servicio",
    "archivo": "src/services/clientes.service.js",
    "desde": 17,
    "hasta": 26,
    "codigo": "// El teléfono identifica al cliente (WhatsApp): único también frente a los dados de baja\nasync function verificarTelefonoLibre(telefono, idActual = null) {\n  const otro = await repositorio.buscarPorTelefono(telefono);\n  if (!otro || otro.id === idActual) return;\n  throw new ConflictError(\n    otro.activo\n      ? `Ya existe un cliente con el teléfono ${telefono}`\n      : `El teléfono ${telefono} pertenece a un cliente dado de baja (id ${otro.id})`,\n  );\n}",
    "decir": "LA REGLA: un teléfono, un cliente. Ni siquiera se reutiliza el de un cliente dado de baja → 409."
  },
  {
    "servicio": "contactos",
    "capa": "repositorio",
    "archivo": "src/repositories/clientes.repository.js",
    "desde": 29,
    "hasta": 33,
    "codigo": "// Sin filtro de activo: el teléfono es UNIQUE también para los clientes dados de baja\nasync function buscarPorTelefono(telefono) {\n  const [filas] = await pool.query('SELECT id, activo FROM contactos WHERE telefono = ?', [telefono]);\n  return filas[0] || null;\n}",
    "decir": "Único lugar con SQL. El valor va con ?: MySQL lo trata como dato, nunca como código (sin inyección SQL)."
  },
  {
    "servicio": "contactos",
    "capa": "servicio",
    "archivo": "src/services/clientes.service.js",
    "desde": 43,
    "hasta": 50,
    "codigo": "async function darDeBaja(id) {\n  await buscarPorId(id);\n  const vehiculos = await vehiculosRepositorio.contarActivosDeCliente(id);\n  if (vehiculos > 0) {\n    throw new ConflictError(`No se puede dar de baja al cliente: tiene ${vehiculos} vehículo(s) activo(s)`);\n  }\n  await repositorio.darDeBaja(id);\n}",
    "decir": "No se da de baja a un cliente con autos activos: el auto se quedaría sin dueño."
  },
  {
    "servicio": "contactos",
    "capa": "repositorio",
    "archivo": "src/repositories/clientes.repository.js",
    "desde": 50,
    "hasta": 53,
    "codigo": "async function darDeBaja(id) {\n  const [resultado] = await pool.query('UPDATE contactos SET activo = 0 WHERE id = ? AND activo = 1', [id]);\n  return resultado.affectedRows > 0;\n}",
    "decir": "DELETE no borra la fila: pone activo = 0. Así sus cotizaciones y recordatorios no quedan huérfanos."
  },
  {
    "servicio": "promociones",
    "capa": "ruta",
    "archivo": "src/routes/promociones.routes.js",
    "desde": 11,
    "hasta": 15,
    "codigo": "enrutador.get('/', reglasFiltrosPromociones(), validar, controlador.listar);\nenrutador.get('/:id', idParam(), validar, controlador.buscarPorId);\nenrutador.post('/', reglasPromocion(), validar, soloCamposPermitidos(CAMPOS_CREAR), controlador.crear);\nenrutador.put('/:id', idParam(), reglasPromocion(true), validar, soloCamposPermitidos(CAMPOS_EDITAR), controlador.actualizar);\nenrutador.delete('/:id', idParam(), validar, controlador.desactivar);",
    "decir": "Cada petición recorre las mismas capas: ruta → validador → controlador → servicio → repositorio."
  },
  {
    "servicio": "promociones",
    "capa": "validador",
    "archivo": "src/validators/promociones.validators.js",
    "desde": 6,
    "hasta": 12,
    "codigo": "// \"mazda20\" y \"MAZDA20\" son el mismo código\nconst codigo = () =>\n  body('codigo')\n    .exists({ values: 'falsy' }).withMessage('El código es obligatorio').bail()\n    .isString().withMessage('El código debe ser texto').bail()\n    .trim().toUpperCase()\n    .matches(FORMATO_CODIGO).withMessage('El código debe tener de 3 a 20 letras o números, sin espacios');",
    "decir": "El portero: el código es obligatorio, con formato fijo, y se pasa a mayúsculas. Si no cumple → 400."
  },
  {
    "servicio": "promociones",
    "capa": "controlador",
    "archivo": "src/controllers/promociones.controller.js",
    "desde": 17,
    "hasta": 19,
    "codigo": "const crear = asyncHandler(async (req, res) => {\n  res.status(201).json(await servicio.crear(req.body));\n});",
    "decir": "El mesero: no decide nada. Pasa los datos al servicio y responde 201 Created."
  },
  {
    "servicio": "promociones",
    "capa": "servicio",
    "archivo": "src/services/promociones.service.js",
    "desde": 36,
    "hasta": 44,
    "codigo": "/** REGLA: la promoción no puede terminar antes de empezar, ni haber terminado ya. */\nfunction verificarFechas({ fecha_inicio, fecha_fin }) {\n  if (fecha_fin < fecha_inicio) {\n    throw new BadRequestError(`La fecha de fin (${fecha_fin}) no puede ser anterior a la de inicio (${fecha_inicio})`);\n  }\n  if (fecha_fin < hoyISO()) {\n    throw new BadRequestError(`La fecha de fin (${fecha_fin}) ya pasó: la promoción nacería vencida`);\n  }\n}",
    "decir": "LA REGLA: la fecha de fin no puede ir antes del inicio, ni estar ya vencida."
  },
  {
    "servicio": "promociones",
    "capa": "repositorio",
    "archivo": "src/repositories/promociones.repository.js",
    "desde": 37,
    "hasta": 44,
    "codigo": "async function crear({ codigo, descripcion, servicio_id, descuento_pct, fecha_inicio, fecha_fin }) {\n  const [resultado] = await pool.query(\n    `INSERT INTO promociones (codigo, descripcion, servicio_id, descuento_pct, fecha_inicio, fecha_fin)\n     VALUES (?, ?, ?, ?, ?, ?)`,\n    [codigo, descripcion, servicio_id ?? null, descuento_pct, fecha_inicio, fecha_fin],\n  );\n  return resultado.insertId;\n}",
    "decir": "El INSERT con ?: los valores viajan aparte del SQL."
  },
  {
    "servicio": "promociones",
    "capa": "servicio",
    "archivo": "src/services/promociones.service.js",
    "desde": 66,
    "hasta": 70,
    "codigo": "// Se desactiva y no se borra: las órdenes antiguas guardan qué promoción usaron\nasync function desactivar(id) {\n  await buscarPorId(id);\n  await repositorio.desactivar(id);\n}",
    "decir": "DELETE desactiva: las órdenes antiguas siguen sabiendo qué promoción usaron."
  },
  {
    "servicio": "cotizaciones",
    "capa": "validador",
    "archivo": "src/validators/cotizaciones.validators.js",
    "desde": 6,
    "hasta": 11,
    "codigo": "const prohibidos = () => [\n  body('id').not().exists().withMessage('El id no se puede enviar'),\n  body('precio_lista').not().exists().withMessage('precio_lista no se envía: se toma del catálogo'),\n  body('estado').not().exists().withMessage('El estado no se envía aquí; usa PATCH /api/cotizaciones/:id'),\n  body('fecha_emision').not().exists().withMessage('La fecha de emisión la pone el sistema'),\n];",
    "decir": "El portero prohíbe precio_lista, estado y fecha: esos datos no los decide el cliente."
  },
  {
    "servicio": "cotizaciones",
    "capa": "servicio",
    "archivo": "src/services/cotizaciones.service.js",
    "desde": 41,
    "hasta": 58,
    "codigo": "async function crear({ contacto_id, catalogo_id, descuento_pct = 0, forma_pago }) {\n  if (!(await clientesRepositorio.buscarPorId(contacto_id))) {\n    throw new NotFoundError(`El cliente con id ${contacto_id} no existe`);\n  }\n  const auto = await autoDisponible(catalogo_id);\n\n  // Una sola cotización vigente por cliente y auto: evita dos precios distintos para lo mismo\n  const repetida = (await repositorio.vigentesDe(contacto_id, catalogo_id)).find((c) => !estaVencida(c));\n  if (repetida) {\n    throw new ConflictError(`El cliente ya tiene la cotización ${repetida.id} vigente para este auto`);\n  }\n\n  // REGLA: el precio sale del catálogo, nunca del cliente\n  const id = await repositorio.crear({\n    contacto_id, catalogo_id, precio_lista: auto.precioUsd, descuento_pct, forma_pago,\n  });\n  return buscarPorId(id);\n}",
    "decir": "LA REGLA: el precio sale del catálogo, en el servidor. Además: con stock y una sola vigente por cliente y auto."
  },
  {
    "servicio": "cotizaciones",
    "capa": "modelo",
    "archivo": "src/models/cotizacion.model.js",
    "desde": 18,
    "hasta": 20,
    "codigo": "/** Precio con descuento, calculado en céntimos para no arrastrar errores de decimales. */\nconst precioFinal = (precioLista, descuentoPct) =>\n  Math.round(Math.round(precioLista * 100) * (100 - descuentoPct) / 100) / 100;",
    "decir": "El precio final se calcula en céntimos: en JavaScript 0.1 + 0.2 no da 0.3."
  },
  {
    "servicio": "cotizaciones",
    "capa": "modelo",
    "archivo": "src/models/cotizacion.model.js",
    "desde": 5,
    "hasta": 7,
    "codigo": "const ESTADOS = Object.freeze(['vigente', 'aceptada', 'rechazada']);\n// Solo una cotización vigente cambia de estado; aceptada y rechazada son finales\nconst TRANSICIONES = Object.freeze({ vigente: ['aceptada', 'rechazada'] });",
    "decir": "Máquina de estados: vigente pasa a aceptada o rechazada. Esas dos son finales."
  },
  {
    "servicio": "cotizaciones",
    "capa": "servicio",
    "archivo": "src/utils/estados.js",
    "desde": 5,
    "hasta": 14,
    "codigo": "/** Lanza 409 si el cambio no está permitido. Un estado sin salidas es final. */\nfunction verificarTransicion(transiciones, actual, nuevo, etiqueta) {\n  const permitidos = transiciones[actual] || [];\n  if (permitidos.length === 0) {\n    throw new ConflictError(`${etiqueta} está ${actual} y ya no puede cambiar de estado`);\n  }\n  if (!permitidos.includes(nuevo)) {\n    throw new ConflictError(`${etiqueta} está ${actual}: solo puede pasar a ${permitidos.join(' o ')}`);\n  }\n}",
    "decir": "Una sola función revisa los cambios de estado de todos los servicios. Cambio no permitido → 409."
  },
  {
    "servicio": "recordatorios",
    "capa": "servicio",
    "archivo": "src/services/recordatorios.service.js",
    "desde": 29,
    "hasta": 42,
    "codigo": "/** REGLA: solo se avisa por un canal que el cliente puede recibir. */\nasync function verificarCanal(vehiculoId, canal) {\n  const vehiculo = await vehiculosRepositorio.buscarPorId(vehiculoId);\n  if (!vehiculo) throw new NotFoundError(`El vehículo con id ${vehiculoId} no existe o está dado de baja`);\n  const cliente = await clientesRepositorio.buscarPorId(vehiculo.contacto_id);\n  if (!cliente) throw new ConflictError(`El dueño del vehículo ${vehiculo.placa} está dado de baja`);\n\n  if (canal === 'whatsapp' && !cliente.acepta_whatsapp) {\n    throw new ConflictError(`${cliente.nombre} no acepta mensajes por WhatsApp: usa llamada o email`);\n  }\n  if (canal === 'email' && !cliente.email) {\n    throw new ConflictError(`${cliente.nombre} no tiene email registrado: usa WhatsApp o llamada`);\n  }\n}",
    "decir": "LA REGLA: solo se avisa por un canal que el cliente aceptó. El mensaje de error dice qué canal usar."
  },
  {
    "servicio": "recordatorios",
    "capa": "servicio",
    "archivo": "src/services/recordatorios.service.js",
    "desde": 44,
    "hasta": 58,
    "codigo": "async function crear(datos) {\n  verificarFecha(datos.fecha_programada);\n  if (!(await serviciosRepositorio.buscarPorId(datos.servicio_id))) {\n    throw new NotFoundError(`El servicio con id ${datos.servicio_id} no existe o está inactivo`);\n  }\n  await verificarCanal(datos.vehiculo_id, datos.canal);\n\n  // REGLA: no se avisa dos veces lo mismo\n  const repetido = await repositorio.buscarPendiente(datos.vehiculo_id, datos.servicio_id);\n  if (repetido) {\n    throw new ConflictError(`Ya hay un recordatorio pendiente (id ${repetido.id}) para ese vehículo y servicio`);\n  }\n  const id = await repositorio.crear(datos);\n  return buscarPorId(id);\n}",
    "decir": "Nunca dos veces lo mismo: un solo recordatorio pendiente por auto y servicio."
  },
  {
    "servicio": "recordatorios",
    "capa": "modelo",
    "archivo": "src/models/recordatorio.model.js",
    "desde": 5,
    "hasta": 9,
    "codigo": "// pendiente → enviado → agendado (el cliente reservó). En cualquier punto se puede descartar.\nconst TRANSICIONES = Object.freeze({\n  pendiente: ['enviado', 'descartado'],\n  enviado: ['agendado', 'descartado'],\n});",
    "decir": "pendiente → enviado → agendado. En cualquier punto se puede descartar."
  },
  {
    "servicio": "recordatorios",
    "capa": "repositorio",
    "archivo": "src/repositories/recordatorios.repository.js",
    "desde": 59,
    "hasta": 65,
    "codigo": "async function cambiarEstado(id, estadoActual, estadoNuevo) {\n  const [resultado] = await pool.query(\n    'UPDATE recordatorios SET estado = ? WHERE id = ? AND estado = ?',\n    [estadoNuevo, id, estadoActual],\n  );\n  return resultado.affectedRows === 1;\n}",
    "decir": "\"AND estado = ?\": si dos personas cambian el estado a la vez, solo una gana."
  }
];
