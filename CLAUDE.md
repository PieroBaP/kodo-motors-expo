# kodo-motors-expo

Presentación interactiva (15 min) del curso Fundamentos de Desarrollo Back-End (UCAL). Cada semana es una escena:
pregunta → campo en el código → viaje de la petición por las capas → pruebas al estilo Jest. Cada acierto enciende
una pieza del sistema Kodo Motors.

## Stack
Next.js 14 (App Router) · TypeScript estricto · Tailwind 3 · Vitest. Node 20 (`.nvmrc`).

## Comandos
- `npm run dev` → http://localhost:3000
- `npm test` → pruebas del motor y de las escenas
- `npm run check` → tipos + pruebas + build (correr antes de entregar)

## Estructura
- `src/expo/tipos.ts` — contrato de una escena.
- `src/expo/motor/` — normaliza y evalúa respuestas. **El texto del público nunca se ejecuta**, solo se compara.
- `src/expo/escenas/sNN-*.ts` — una escena por semana; registrar en `escenas/index.ts`.
- `src/componentes/presentacion/` — interfaz. `src/componentes/fondo/` — lluvia binaria.

## Reglas
- Escena nueva = archivo nuevo + entrada en `ERRORES_TIPICOS` de `escenas.test.ts`. Sin pruebas no se da por terminada.
- Respuesta correcta → ningún paso en error. Respuesta errónea → al menos un paso en error y una prueba fallida.
- Cifras reales solo desde `src/expo/datos/evidencias.ts` (con su fuente). Nada inventado.
- Estilo: firma Blanca Labz (lluvia de 0 y 1 de arriba hacia abajo, lo blanco es la fórmula). Respeta `prefers-reduced-motion`.
- Git: Claude solo edita archivos; el usuario hace commit y push.
- Memoria entre sesiones: `docs/estado.md`.
