import type { CuerpoJson, Metodo, RespuestaApi, Variables } from './tipos';

export const API_POR_DEFECTO = 'http://localhost:4000';

type Fetch = typeof fetch;

interface Peticion {
  base: string;
  token?: string;
  metodo: Metodo;
  ruta: string;
  cuerpo?: CuerpoJson;
}

/** Llama a la API real. Si no hay conexión, responde estado 0 en vez de lanzar. */
export async function enviar({ base, token, metodo, ruta, cuerpo }: Peticion, hacerFetch: Fetch = fetch): Promise<RespuestaApi> {
  const inicio = performance.now();
  try {
    const res = await hacerFetch(`${base.replace(/\/$/, '')}${ruta}`, {
      method: metodo,
      // La cookie de renovación viaja sola (HttpOnly): el JavaScript de la página nunca la lee
      credentials: 'include',
      headers: {
        ...(cuerpo ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      ...(cuerpo ? { body: JSON.stringify(cuerpo) } : {}),
    });
    const texto = await res.text();
    let datos: unknown = null;
    try {
      datos = texto ? JSON.parse(texto) : null;
    } catch {
      datos = texto;
    }
    return { estado: res.status, cuerpo: datos, ms: Math.round(performance.now() - inicio) };
  } catch {
    return {
      estado: 0,
      cuerpo: { mensaje: `No hay conexión con ${base}. ¿Está corriendo "npm run dev" en el backend?` },
      ms: Math.round(performance.now() - inicio),
    };
  }
}

const leer = (cuerpo: unknown, campo: string): unknown =>
  typeof cuerpo === 'object' && cuerpo !== null ? (cuerpo as Record<string, unknown>)[campo] : undefined;

export interface Sesion {
  token: string;
  usuario: string;
}

/** Inicia sesión. La contraseña no se guarda: solo viaja en esta petición. */
export async function iniciarSesion(base: string, email: string, password: string, hacerFetch?: Fetch): Promise<Sesion> {
  const res = await enviar({ base, metodo: 'POST', ruta: '/api/auth/login', cuerpo: { email, password } }, hacerFetch);
  const token = leer(res.cuerpo, 'accessToken');
  if (res.estado !== 200 || typeof token !== 'string') {
    throw new Error(String(leer(res.cuerpo, 'mensaje') ?? `No se pudo iniciar sesión (${res.estado})`));
  }
  const usuario = leer(res.cuerpo, 'usuario');
  return { token, usuario: String(leer(usuario, 'nombre') ?? email) };
}

/** Crea el cliente (sin WhatsApp ni email, para los retos de recordatorios) y su vehículo. */
export async function prepararDatos(base: string, token: string, variables: Variables, hacerFetch?: Fetch) {
  const cliente = await enviar({
    base, token, metodo: 'POST', ruta: '/api/clientes',
    cuerpo: { nombre: 'Cliente de la Expo', telefono: String(variables.telefono), acepta_whatsapp: false },
  }, hacerFetch);
  const clienteId = leer(cliente.cuerpo, 'id');
  if (cliente.estado !== 201 || typeof clienteId !== 'number') {
    throw new Error(`No se pudo crear el cliente: ${String(leer(cliente.cuerpo, 'mensaje') ?? cliente.estado)}`);
  }
  const vehiculo = await enviar({
    base, token, metodo: 'POST', ruta: '/api/vehiculos',
    cuerpo: { placa: String(variables.placa), modelo: 'CX-30', anio: 2025, kilometraje: 500, contacto_id: clienteId },
  }, hacerFetch);
  const vehiculoId = leer(vehiculo.cuerpo, 'id');
  if (vehiculo.estado !== 201 || typeof vehiculoId !== 'number') {
    throw new Error(`No se pudo crear el vehículo: ${String(leer(vehiculo.cuerpo, 'mensaje') ?? vehiculo.estado)}`);
  }
  return { clienteId, vehiculoId };
}

/** Pide un pase nuevo con la cookie de renovación (el de 15 minutos venció). */
export async function renovarSesion(base: string, hacerFetch?: Fetch): Promise<string | null> {
  const res = await enviar({ base, metodo: 'POST', ruta: '/api/auth/renovar' }, hacerFetch);
  const token = leer(res.cuerpo, 'accessToken');
  return res.estado === 200 && typeof token === 'string' ? token : null;
}

export const campoDe = leer;
