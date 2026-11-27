# Estado

**Fase:** presentación (semanas 1 a 11) y laboratorio `/laboratorio` de los 4 servicios del grupo, listos.

## En curso
—

## Siguiente paso
1. QA visual del usuario (`npm run dev`, recorrer las 11 escenas).
2. Repo `kodo-motors-api`: migrar el backend y agregar auth, órdenes, clientes, vehículos y pagos.
3. Combinar `jcondori-ucal/frontend` y `jcondori-ucal/backoffice` en este repo (`/` cliente, `/taller` staff).

## Hecho
### 2026-11-27 · Laboratorio
- Servicios del grupo: contactos, promociones, cotizaciones y recordatorios (pruebas de manejo salió del laboratorio;
  su API sigue en el backend). Generador de fragmentos en `scripts/fragmentos.cjs`.
- `/laboratorio`: código real por capas + 19 retos contra la API real con banderas `KODO{…}`.
- Vitest 105 en verde; los 19 retos pasan contra MySQL real (`LAB_API=1`). Ver `HANDOFF.md`.

### 2026-11-26 · Presentación
- Motor de escenas con pruebas (93 en verde): cada respuesta se simula y se evalúa como Jest.
- 11 escenas basadas en los PDF de las semanas 1 a 11, con datos del seed real.
- Interfaz: código con campo, tubería por capas, panel PASS/FAIL, mapa del sistema, modo Kahoot (tecla K), lluvia binaria.

## Roto / bloqueado
—

## Decisiones
- La simulación corre en el navegador, sin backend: la expo no depende de que MySQL esté encendido.
- Las respuestas se comparan, nunca se ejecutan (seguridad).
- Un acierto bloquea el campo; Enter de nuevo pasa a la siguiente escena (ritmo de presentación).

## Pendientes
- La portada va sin nombres (decisión del usuario, 2026-11-26). La semana 12 no tiene material.
- ? Cifra de pruebas actualizada si se regeneran las evidencias del backend.

## Cómo retomar
`npm install && npm run check`, luego leer `CLAUDE.md`.
