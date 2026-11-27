import type { Escena } from '../tipos';
import { esObjeto, paso, pruebaCuerpo, pruebaEstado } from '../motor/ayudas';

export const s09Validacion: Escena = {
  id: 's09-validacion',
  semana: 9,
  titulo: 'Validación de datos',
  idea: 'Nunca confíes en el cliente. El validador revisa cada campo ANTES del controlador y, si algo está mal, corta con 400 y dice qué campo falló.',
  pregunta: 'Un cliente manda el teléfono 98765432 (8 dígitos). ¿Qué regla exige 9?',
  archivo: 'src/validators/contactos.validators.js',
  codigo: "body('telefono')\n  .isString()\n  .{{hueco}}(/^\\d{9}$/)\n  .withMessage('El teléfono debe tener 9 dígitos')",
  placeholder: 'regla',
  pista: 'La regla que compara contra una expresión regular.',
  respuestasValidas: ['matches'],
  pieza: 'validacion',
  simular: ({ respuesta, correcta }) => {
    const peticion = 'POST /api/contactos  { "nombre": "Ana", "telefono": "98765432" }';
    if (correcta) {
      return {
        peticion,
        pasos: [
          paso('cliente', 'POST /api/contactos'),
          paso('ruta', "router.post('/api/contactos', reglas, validar, crear)"),
          paso('validador', '"98765432" no cumple /^\\d{9}$/ → corta aquí, el controlador ni se entera'),
        ],
        respuesta: { estado: 400, cuerpo: { mensaje: 'Datos inválidos', errores: [{ campo: 'telefono', mensaje: 'El teléfono debe tener 9 dígitos' }] } },
      };
    }
    return {
      peticion,
      pasos: [
        paso('cliente', 'POST /api/contactos'),
        paso('validador', `.${respuesta || '¿?'}(/^\\d{9}$/) no revisa el formato → deja pasar`, 'error'),
        paso('controlador', 'contactosController.crear'),
        paso('repositorio', 'INSERT INTO contactos ...'),
        paso('mysql', 'Se guardó un teléfono de 8 dígitos: nadie podrá llamar a Ana'),
      ],
      respuesta: { estado: 201, cuerpo: { id: 12, nombre: 'Ana', telefono: '98765432' } },
    };
  },
  pruebas: [
    pruebaEstado('teléfono de 8 dígitos → 400', 400),
    pruebaCuerpo('el error señala el campo telefono', 'errores[0].campo = "telefono"', (c) => {
      if (!esObjeto(c) || !Array.isArray(c.errores)) return false;
      const primero: unknown = c.errores[0];
      return esObjeto(primero) && primero.campo === 'telefono';
    }),
  ],
};
