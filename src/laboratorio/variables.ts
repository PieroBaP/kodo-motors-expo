import type { CuerpoJson, Json, Variables } from './tipos';

const dos = (n: number) => String(n).padStart(2, '0');
export const aISO = (d: Date) => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;

function sumarDias(base: Date, dias: number): Date {
  const d = new Date(base);
  d.setDate(d.getDate() + dias);
  return d;
}

/**
 * Datos únicos de cada corrida (teléfono, placa, código) para poder repetir la demo sin choques,
 * y fechas calculadas desde hoy. La prueba de manejo cae en un día hábil y en horario de la sede (08:00 a 16:00).
 */
export function crearVariables(ahora: Date, azar: () => number = Math.random): Variables {
  const n = String(ahora.getTime());
  const sufijo = n.slice(-6);

  const fecha = sumarDias(ahora, 2 + Math.floor(azar() * 20));
  if (fecha.getDay() === 0) fecha.setDate(fecha.getDate() + 1);
  const hora = 8 + Math.floor(azar() * 8); // 08 a 15: deja otra hora libre después
  const codigo = `EXPO${sufijo}`;

  return {
    sufijo,
    telefono: `9${n.slice(-8)}`,
    placa: `E${n.slice(-5, -3)}-${n.slice(-3)}`,
    codigo,
    codigoMin: codigo.toLowerCase(),
    licencia: `q${sufijo}00`,
    hoy: aISO(ahora),
    enUnMes: aISO(sumarDias(ahora, 30)),
    fechaPrueba: aISO(fecha),
    horaPrueba: `${dos(hora)}:00`,
    horaOtra: `${dos(hora + 1)}:00`,
  };
}

const MARCA = /\{\{(\w+)\}\}/g;
const SOLO_MARCA = /^\{\{(\w+)\}\}$/;

/** Variables que usa un texto o un cuerpo. */
export function variablesUsadas(valor: Json | undefined): string[] {
  const texto = JSON.stringify(valor ?? '');
  return [...texto.matchAll(MARCA)].map((m) => m[1] as string);
}

/** "{{clienteId}}" solo → conserva el tipo (número). Dentro de un texto → se reemplaza como texto. */
function interpolarValor(valor: Json, variables: Variables): Json {
  if (typeof valor === 'string') {
    const sola = valor.match(SOLO_MARCA);
    if (sola && sola[1] && sola[1] in variables) return variables[sola[1]] as Json;
    return valor.replace(MARCA, (marca, nombre: string) => (nombre in variables ? String(variables[nombre]) : marca));
  }
  if (Array.isArray(valor)) return valor.map((v) => interpolarValor(v, variables));
  if (valor && typeof valor === 'object') {
    return Object.fromEntries(Object.entries(valor).map(([k, v]) => [k, interpolarValor(v, variables)]));
  }
  return valor;
}

export const interpolarTexto = (texto: string, variables: Variables) => interpolarValor(texto, variables) as string;

export const interpolarCuerpo = (cuerpo: CuerpoJson, variables: Variables) =>
  interpolarValor(cuerpo, variables) as CuerpoJson;

/** Nombres de variables que todavía no tienen valor. */
export const faltantes = (usadas: readonly string[], variables: Variables) =>
  [...new Set(usadas)].filter((nombre) => !(nombre in variables));
