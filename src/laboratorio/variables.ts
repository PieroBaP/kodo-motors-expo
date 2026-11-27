import type { CuerpoJson, Json, Variables } from './tipos';

const dos = (n: number) => String(n).padStart(2, '0');
export const aISO = (d: Date) => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;

function sumarDias(base: Date, dias: number): Date {
  const d = new Date(base);
  d.setDate(d.getDate() + dias);
  return d;
}

/**
 * Datos únicos de cada corrida (teléfonos, placa, código) para poder repetir la demo sin choques,
 * y fechas calculadas desde hoy.
 */
export function crearVariables(ahora: Date): Variables {
  const n = String(ahora.getTime());
  const sufijo = n.slice(-6);
  const ocho = Number(n.slice(-8));
  const codigo = `EXPO${sufijo}`;

  return {
    sufijo,
    telefono: `9${n.slice(-8)}`,
    // Siempre distinto del anterior: el cliente de la expo y el de los retos de contactos no chocan
    telefonoNuevo: `9${String((ocho + 1) % 1e8).padStart(8, '0')}`,
    placa: `E${n.slice(-5, -3)}-${n.slice(-3)}`,
    codigo,
    codigoMin: codigo.toLowerCase(),
    hoy: aISO(ahora),
    enUnMes: aISO(sumarDias(ahora, 30)),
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
