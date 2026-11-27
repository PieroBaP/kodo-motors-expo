# Handoff · kodo-motors-expo

Para retomar en otra sesión (nube o local). Fecha: 2026-11-27.

## Dónde está todo
- Este repo: `PieroBaP/kodo-motors-expo`, rama `main`. Presentación interactiva + laboratorio.
- API: `PieroBaP/kodo-motors-expo-backend` (carpeta hermana `../kodo-motors-expo-backend`). Su `HANDOFF.md` y
  `docs/MANUAL.md` explican el backend y cómo levantar todo.

## Qué hay
- `/` → presentación de 11 escenas (semanas 1–11), sin backend: la simulación corre en el navegador.
- `/laboratorio` → los 4 servicios del grupo (contactos, promociones, cotizaciones, recordatorios):
  - Izquierda: código real del backend por capas (`src/laboratorio/datos/fragmentos.ts`, se regenera con
    `npm run fragmentos` si cambian las líneas del backend).
  - Derecha: 19 retos contra la API real con banderas `KODO{…}` (`src/laboratorio/servicios/*.ts`).
  - El token vive solo en memoria; ante 401 se renueva con la cookie y se reintenta una vez.

## Comprobado
- `tsc` OK · Vitest 105 en verde (1 omitida) · `next build` OK.
- `LAB_API=1 npx vitest run src/laboratorio/retos.api.test.ts` juega los 19 retos contra la API real: en verde.
  Lee `ADMIN_EMAIL`/`ADMIN_PASSWORD` del `.env` del backend sin imprimirlos.

## Para arrancar
`npm ci && npm run check` (tipos + pruebas + build). `npm run dev` → http://localhost:3000.
No correr `next build` con `npm run dev` encendido: deja `.next` inconsistente ("Cannot find module './NN.js'").

## Siguiente paso
1. Sistema de gestión completo con la idea "Hack The Box" sobre los 8 servicios (el laboratorio es la base).
2. Combinar `jcondori-ucal/frontend` y `jcondori-ucal/backoffice` aquí (`/` cliente, `/taller` personal).
3. Deploy: aún no, el usuario quiere solo local.

## Reglas
- La portada va sin nombres. Cifras solo desde `src/expo/datos/evidencias.ts`.
- El texto del público nunca se ejecuta, solo se compara. Ver `CLAUDE.md` y `docs/estado.md`.
