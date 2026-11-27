# Presentación interactiva · semanas 1 a 11

## Resumen
Aplicación web para exponer el curso en 15 minutos. Cada semana es una pregunta: se completa un campo en el código,
se ve qué pasa en el backend y si las pruebas pasan. Cada acierto enciende una pieza del sistema Kodo Motors.

## Qué se hizo
- Motor que compara la respuesta, simula el backend y evalúa las pruebas (sin ejecutar el texto escrito).
- 11 escenas, una por semana, con datos reales del seed de Kodo Motors.
- Interfaz con tubería por capas, salida al estilo Jest, mapa del sistema, modo Kahoot y fondo de lluvia binaria.

## Decisiones y por qué
- **Simulación en el navegador:** la expo no puede depender de que MySQL arranque en la laptop del día.
- **Comparar en lugar de ejecutar:** ejecutar código del público sería un riesgo de seguridad y haría lenta la demo.
- **Enter → Enter:** responder y avanzar con la misma tecla mantiene el ritmo de 1 minuto por semana.

## Verificación
- `npm run typecheck`, `npm test` (93 pruebas en verde) y `npm run build` sin errores.
- Recorrido manual en el navegador: respuesta errónea (FAIL con esperado/recibido) y correcta (PASS y pieza encendida).
- Sin probar: celulares reales, proyector, lector de pantalla.

## Pendientes
QA visual del usuario.

## Siguiente paso
Repo `kodo-motors-api` y combinación de los dos frontends.
