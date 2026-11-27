// GENERADO desde kodo-motors-expo-backend con scratchpad/fragmentos.js: no editar a mano.
// Código real del backend, con su archivo y número de línea, para que el expositor lo señale.
import type { PasoCodigo } from '../tipos';

export const FRAGMENTOS: readonly PasoCodigo[] = [
  {
    "servicio": "promociones",
    "capa": "ruta",
    "archivo": "src/routes/promociones.routes.js",
    "desde": 11,
    "hasta": 15,
    "codigo": "enrutador.get('/', reglasFiltrosPromociones(), validar, controlador.listar);\nenrutador.get('/:id', idParam(), validar, controlador.buscarPorId);\nenrutador.post('/', reglasPromocion(), validar, soloCamposPermitidos(CAMPOS_CREAR), controlador.crear);\nenrutador.put('/:id', idParam(), reglasPromocion(true), validar, soloCamposPermitidos(CAMPOS_EDITAR), controlador.actualizar);\nenrutador.delete('/:id', idParam(), validar, controlador.desactivar);",
    "decir": "La puerta: qué URL y método llegan. Antes del controlador pasan las reglas, validar y soloCamposPermitidos."
  },
  {
    "servicio": "promociones",
    "capa": "validador",
    "archivo": "src/validators/promociones.validators.js",
    "desde": 6,
    "hasta": 12,
    "codigo": "// \"mazda20\" y \"MAZDA20\" son el mismo código\nconst codigo = () =>\n  body('codigo')\n    .exists({ values: 'falsy' }).withMessage('El código es obligatorio').bail()\n    .isString().withMessage('El código debe ser texto').bail()\n    .trim().toUpperCase()\n    .matches(FORMATO_CODIGO).withMessage('El código debe tener de 3 a 20 letras o números, sin espacios');",
    "decir": "El portero: el código es obligatorio y se pasa a mayúsculas. Si no cumple el formato → 400 y no llega al servicio."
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
    "decir": "El cerebro. LA REGLA: la fecha de fin no puede ser antes del inicio, ni estar ya en el pasado."
  },
  {
    "servicio": "promociones",
    "capa": "repositorio",
    "archivo": "src/repositories/promociones.repository.js",
    "desde": 37,
    "hasta": 44,
    "codigo": "async function crear({ codigo, descripcion, servicio_id, descuento_pct, fecha_inicio, fecha_fin }) {\n  const [resultado] = await pool.query(\n    `INSERT INTO promociones (codigo, descripcion, servicio_id, descuento_pct, fecha_inicio, fecha_fin)\n     VALUES (?, ?, ?, ?, ?, ?)`,\n    [codigo, descripcion, servicio_id ?? null, descuento_pct, fecha_inicio, fecha_fin],\n  );\n  return resultado.insertId;\n}",
    "decir": "Único lugar con SQL. Los valores van con ? → MySQL los trata como datos, nunca como código (sin inyección SQL)."
  },
  {
    "servicio": "promociones",
    "capa": "servicio",
    "archivo": "src/services/promociones.service.js",
    "desde": 66,
    "hasta": 70,
    "codigo": "// Se desactiva y no se borra: las órdenes antiguas guardan qué promoción usaron\nasync function desactivar(id) {\n  await buscarPorId(id);\n  await repositorio.desactivar(id);\n}",
    "decir": "DELETE no borra: desactiva. Las órdenes antiguas guardan qué promoción usaron."
  },
  {
    "servicio": "cotizaciones",
    "capa": "validador",
    "archivo": "src/validators/cotizaciones.validators.js",
    "desde": 6,
    "hasta": 11,
    "codigo": "const prohibidos = () => [\n  body('id').not().exists().withMessage('El id no se puede enviar'),\n  body('precio_lista').not().exists().withMessage('precio_lista no se envía: se toma del catálogo'),\n  body('estado').not().exists().withMessage('El estado no se envía aquí; usa PATCH /api/cotizaciones/:id'),\n  body('fecha_emision').not().exists().withMessage('La fecha de emisión la pone el sistema'),\n];",
    "decir": "El portero rechaza precio_lista, estado y fecha: el cliente no los decide."
  },
  {
    "servicio": "cotizaciones",
    "capa": "servicio",
    "archivo": "src/services/cotizaciones.service.js",
    "desde": 41,
    "hasta": 58,
    "codigo": "async function crear({ contacto_id, catalogo_id, descuento_pct = 0, forma_pago }) {\n  if (!(await clientesRepositorio.buscarPorId(contacto_id))) {\n    throw new NotFoundError(`El cliente con id ${contacto_id} no existe`);\n  }\n  const auto = await autoDisponible(catalogo_id);\n\n  // Una sola cotización vigente por cliente y auto: evita dos precios distintos para lo mismo\n  const repetida = (await repositorio.vigentesDe(contacto_id, catalogo_id)).find((c) => !estaVencida(c));\n  if (repetida) {\n    throw new ConflictError(`El cliente ya tiene la cotización ${repetida.id} vigente para este auto`);\n  }\n\n  // REGLA: el precio sale del catálogo, nunca del cliente\n  const id = await repositorio.crear({\n    contacto_id, catalogo_id, precio_lista: auto.precioUsd, descuento_pct, forma_pago,\n  });\n  return buscarPorId(id);\n}",
    "decir": "LA REGLA: el precio sale del catálogo, en el servidor. Y una sola cotización vigente por cliente y auto."
  },
  {
    "servicio": "cotizaciones",
    "capa": "modelo",
    "archivo": "src/models/cotizacion.model.js",
    "desde": 18,
    "hasta": 20,
    "codigo": "/** Precio con descuento, calculado en céntimos para no arrastrar errores de decimales. */\nconst precioFinal = (precioLista, descuentoPct) =>\n  Math.round(Math.round(precioLista * 100) * (100 - descuentoPct) / 100) / 100;",
    "decir": "El precio final se calcula en céntimos: en JavaScript 0.1 + 0.2 no es 0.3."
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
    "decir": "La misma función revisa los estados de los 3 servicios que los tienen. Si el cambio no está permitido → 409."
  },
  {
    "servicio": "pruebas-manejo",
    "capa": "validador",
    "archivo": "src/validators/pruebas-manejo.validators.js",
    "desde": 18,
    "hasta": 22,
    "codigo": "body('licencia')\n  .exists({ values: 'falsy' }).withMessage('La licencia de conducir es obligatoria').bail()\n  .isString().withMessage('La licencia debe ser texto').bail()\n  .trim().toUpperCase()\n  .matches(FORMATO_LICENCIA).withMessage('La licencia debe tener una letra y 8 dígitos, por ejemplo Q12345678'),",
    "decir": "Licencia peruana: una letra y 8 dígitos. Se valida con una expresión regular y se guarda en mayúsculas."
  },
  {
    "servicio": "pruebas-manejo",
    "capa": "servicio",
    "archivo": "src/services/pruebas-manejo.service.js",
    "desde": 27,
    "hasta": 48,
    "codigo": "/** Futura, dentro de 30 días, no en domingo si la sede no abre, y dentro del horario de la sede. */\nfunction verificarAgenda({ fecha, hora }, sede) {\n  const inicio = new Date(`${fecha}T${hora}:00`);\n  const ahora = new Date();\n  if (inicio <= ahora) throw new BadRequestError('La prueba de manejo no puede ser en una fecha u hora pasada');\n\n  const limite = new Date(ahora);\n  limite.setDate(limite.getDate() + DIAS_MAXIMOS_ANTICIPACION);\n  if (inicio > limite) {\n    throw new BadRequestError(`Se puede agendar con máximo ${DIAS_MAXIMOS_ANTICIPACION} días de anticipación`);\n  }\n  if (diaDeLaSemana(fecha) === 0 && !sede.atiende_domingo) {\n    throw new BadRequestError(`La sede ${sede.nombre} no atiende los domingos`);\n  }\n  const minuto = minutosDelDia(hora);\n  if (minuto < minutosDelDia(sede.hora_apertura) || minuto + DURACION_MIN > minutosDelDia(sede.hora_cierre)) {\n    throw new BadRequestError(\n      `La prueba dura ${DURACION_MIN} minutos y debe caber en el horario de la sede `\n      + `(${String(sede.hora_apertura).slice(0, 5)} a ${String(sede.hora_cierre).slice(0, 5)})`,\n    );\n  }\n}",
    "decir": "La agenda: futura, máximo 30 días, no en domingo si la sede no abre y la hora completa cabe en el horario."
  },
  {
    "servicio": "pruebas-manejo",
    "capa": "servicio",
    "archivo": "src/services/pruebas-manejo.service.js",
    "desde": 50,
    "hasta": 59,
    "codigo": "/** REGLA: el mismo auto no se presta dos veces a la misma hora, y un cliente no maneja dos autos a la vez. */\nasync function verificarSinChoques(prueba, excluirId) {\n  const choques = await repositorio.buscarChoques({ ...prueba, excluirId });\n  if (choques.some((c) => c.catalogo_id === prueba.catalogo_id && c.sede_id === prueba.sede_id)) {\n    throw new ConflictError(`Ese auto ya tiene una prueba de manejo en esa sede el ${prueba.fecha} a las ${prueba.hora}`);\n  }\n  if (choques.length > 0) {\n    throw new ConflictError(`El cliente ya tiene otra prueba de manejo el ${prueba.fecha} a las ${prueba.hora}`);\n  }\n}",
    "decir": "LA REGLA: el mismo auto no se presta dos veces a la misma hora en la misma sede; un cliente no maneja dos a la vez."
  },
  {
    "servicio": "pruebas-manejo",
    "capa": "repositorio",
    "archivo": "src/repositories/pruebas-manejo.repository.js",
    "desde": 32,
    "hasta": 44,
    "codigo": "/**\n * Pruebas activas que chocan en el mismo horario: el mismo auto en la misma sede, o el mismo cliente.\n * excluirId: al reprogramar, la prueba no choca consigo misma.\n */\nasync function buscarChoques({ catalogo_id, sede_id, contacto_id, fecha, hora, excluirId = 0 }) {\n  const [filas] = await pool.query(\n    `SELECT id, catalogo_id, sede_id, contacto_id FROM pruebas_manejo\n      WHERE fecha = ? AND hora = ? AND estado IN ('solicitada', 'confirmada') AND id <> ?\n        AND ((catalogo_id = ? AND sede_id = ?) OR contacto_id = ?)`,\n    [fecha, hora, excluirId, catalogo_id, sede_id, contacto_id],\n  );\n  return filas;\n}",
    "decir": "El SQL que busca choques. Solo cuentan solicitadas y confirmadas: una cancelada libera el horario."
  },
  {
    "servicio": "pruebas-manejo",
    "capa": "servicio",
    "archivo": "src/services/pruebas-manejo.service.js",
    "desde": 93,
    "hasta": 104,
    "codigo": "async function cambiarEstado(id, estado) {\n  const actual = await buscarFila(id);\n  verificarTransicion(TRANSICIONES, actual.estado, estado, 'La prueba de manejo');\n  // No se marca como realizada algo que todavía no pasó\n  if (estado === 'realizada' && new Date(`${actual.fecha}T${actual.hora}:00`) > new Date()) {\n    throw new ConflictError(`La prueba es el ${actual.fecha} a las ${actual.hora}: aún no se puede marcar como realizada`);\n  }\n  if (!(await repositorio.cambiarEstado(id, actual.estado, estado))) {\n    throw new ConflictError('La prueba de manejo cambió mientras se procesaba: vuelve a consultarla');\n  }\n  return buscarPorId(id);\n}",
    "decir": "No se marca como realizada una prueba que todavía no pasó."
  },
  {
    "servicio": "recordatorios",
    "capa": "servicio",
    "archivo": "src/services/recordatorios.service.js",
    "desde": 29,
    "hasta": 42,
    "codigo": "/** REGLA: solo se avisa por un canal que el cliente puede recibir. */\nasync function verificarCanal(vehiculoId, canal) {\n  const vehiculo = await vehiculosRepositorio.buscarPorId(vehiculoId);\n  if (!vehiculo) throw new NotFoundError(`El vehículo con id ${vehiculoId} no existe o está dado de baja`);\n  const cliente = await clientesRepositorio.buscarPorId(vehiculo.contacto_id);\n  if (!cliente) throw new ConflictError(`El dueño del vehículo ${vehiculo.placa} está dado de baja`);\n\n  if (canal === 'whatsapp' && !cliente.acepta_whatsapp) {\n    throw new ConflictError(`${cliente.nombre} no acepta mensajes por WhatsApp: usa llamada o email`);\n  }\n  if (canal === 'email' && !cliente.email) {\n    throw new ConflictError(`${cliente.nombre} no tiene email registrado: usa WhatsApp o llamada`);\n  }\n}",
    "decir": "LA REGLA: solo se avisa por un canal que el cliente puede recibir. El mensaje dice qué canal usar."
  },
  {
    "servicio": "recordatorios",
    "capa": "servicio",
    "archivo": "src/services/recordatorios.service.js",
    "desde": 44,
    "hasta": 58,
    "codigo": "async function crear(datos) {\n  verificarFecha(datos.fecha_programada);\n  if (!(await serviciosRepositorio.buscarPorId(datos.servicio_id))) {\n    throw new NotFoundError(`El servicio con id ${datos.servicio_id} no existe o está inactivo`);\n  }\n  await verificarCanal(datos.vehiculo_id, datos.canal);\n\n  // REGLA: no se avisa dos veces lo mismo\n  const repetido = await repositorio.buscarPendiente(datos.vehiculo_id, datos.servicio_id);\n  if (repetido) {\n    throw new ConflictError(`Ya hay un recordatorio pendiente (id ${repetido.id}) para ese vehículo y servicio`);\n  }\n  const id = await repositorio.crear(datos);\n  return buscarPorId(id);\n}",
    "decir": "No se avisa dos veces lo mismo: un solo recordatorio pendiente por vehículo y servicio."
  },
  {
    "servicio": "recordatorios",
    "capa": "repositorio",
    "archivo": "src/repositories/recordatorios.repository.js",
    "desde": 59,
    "hasta": 65,
    "codigo": "async function cambiarEstado(id, estadoActual, estadoNuevo) {\n  const [resultado] = await pool.query(\n    'UPDATE recordatorios SET estado = ? WHERE id = ? AND estado = ?',\n    [estadoNuevo, id, estadoActual],\n  );\n  return resultado.affectedRows === 1;\n}",
    "decir": "\"AND estado = ?\": si dos personas cambian el estado a la vez, solo una gana."
  },
  {
    "servicio": "recordatorios",
    "capa": "modelo",
    "archivo": "src/models/recordatorio.model.js",
    "desde": 5,
    "hasta": 9,
    "codigo": "// pendiente → enviado → agendado (el cliente reservó). En cualquier punto se puede descartar.\nconst TRANSICIONES = Object.freeze({\n  pendiente: ['enviado', 'descartado'],\n  enviado: ['agendado', 'descartado'],\n});",
    "decir": "pendiente → enviado → agendado. En cualquier punto se puede descartar."
  }
];
