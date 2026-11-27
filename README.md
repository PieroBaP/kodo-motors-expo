# Kodo Motors · Expo Back-End

El backend de Kodo Motors, pieza por pieza. Una pregunta por semana del curso: escribes la respuesta en el código,
ves el viaje de la petición por las capas (ruta → validador → controlador → servicio → repositorio → MySQL) y las
pruebas pasan o fallan en vivo, con "esperado / recibido" como en Jest.

## Uso
```bash
npm install
npm run dev        # http://localhost:3000
```

| Tecla | Acción |
|---|---|
| Enter | Correr pruebas · si pasaron, siguiente escena |
| → / ← | Siguiente / anterior (fuera del campo) |
| K | Modo Kahoot: 20 s por pregunta |
| Esc | Salir del campo |

## Pruebas
```bash
npm test           # motor y escenas
npm run check      # tipos + pruebas + build
```

## Agregar una semana
1. Crear `src/expo/escenas/sNN-tema.ts` siguiendo `src/expo/tipos.ts`.
2. Registrarla en `src/expo/escenas/index.ts`.
3. Agregar sus errores típicos en `src/expo/escenas/escenas.test.ts`.
