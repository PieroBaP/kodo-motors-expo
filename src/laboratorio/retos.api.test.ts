/**
 * Juega TODOS los retos contra la API real, en orden, con su cuerpo o su solución.
 * Solo corre con LAB_API=1 (API levantada y .env del backend con ADMIN_EMAIL / ADMIN_PASSWORD):
 *   LAB_API=1 npx vitest run src/laboratorio/retos.api.test.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, test } from 'vitest';
import { enviar, iniciarSesion, prepararDatos, API_POR_DEFECTO } from './api';
import { evaluarReto } from './evaluar';
import { SERVICIOS_LAB } from './servicios';
import { crearVariables, interpolarCuerpo, interpolarTexto } from './variables';

const ACTIVO = process.env.LAB_API === '1';
const ENV_BACKEND = process.env.LAB_ENV ?? path.resolve(__dirname, '../../../kodo-motors-expo-backend/.env');

function credenciales() {
  const lineas = fs.readFileSync(ENV_BACKEND, 'utf8').split(/\r?\n/);
  const leer = (clave: string) => lineas.find((l) => l.startsWith(`${clave}=`))?.slice(clave.length + 1) ?? '';
  return { email: leer('ADMIN_EMAIL'), password: leer('ADMIN_PASSWORD') };
}

describe.skipIf(!ACTIVO)('retos contra la API real', () => {
  test('cada reto se supera con su cuerpo o su solución', async () => {
    const { email, password } = credenciales();
    const { token } = await iniciarSesion(API_POR_DEFECTO, email, password);
    const base = crearVariables(new Date());
    const variables: Record<string, string | number> = { ...base, ...(await prepararDatos(API_POR_DEFECTO, token, base)) };

    const fallas: string[] = [];
    for (const servicio of SERVICIOS_LAB) {
      for (const reto of servicio.retos) {
        // Como en la demo: primero se envía el cuerpo inicial, que NO debe ganar la bandera
        if (reto.solucion && reto.cuerpo) {
          const inicial = await enviar({
            base: API_POR_DEFECTO, token, metodo: reto.metodo,
            ruta: interpolarTexto(reto.ruta, variables), cuerpo: interpolarCuerpo(reto.cuerpo, variables),
          });
          if (evaluarReto(reto, inicial, variables).superado) fallas.push(`${reto.id}: el cuerpo inicial ya gana la bandera`);
        }
        const cuerpo = reto.solucion ?? reto.cuerpo;
        const res = await enviar({
          base: API_POR_DEFECTO, token, metodo: reto.metodo,
          ruta: interpolarTexto(reto.ruta, variables),
          cuerpo: cuerpo ? interpolarCuerpo(cuerpo, variables) : undefined,
        });
        const resultado = evaluarReto(reto, res, variables);
        if (!resultado.superado) fallas.push(`${reto.id}: ${resultado.motivo} · ${JSON.stringify(res.cuerpo)}`);
        if (reto.guardar && resultado.superado) {
          variables[reto.guardar.variable] = (res.cuerpo as Record<string, number>)[reto.guardar.campo] as number;
        }
      }
    }
    expect(fallas).toEqual([]);
  }, 60000);
});
