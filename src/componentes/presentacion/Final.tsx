import { ESCENAS } from '@/expo/escenas';
import { EVIDENCIAS_BACKEND } from '@/expo/datos/evidencias';
import type { PiezaSistema } from '@/expo/tipos';
import { MapaSistema } from './MapaSistema';

const PROXIMO = ['Seguridad básica', 'TypeScript y documentación', 'Autenticación con JWT', 'Integración front + back', 'Despliegue'];

export function Final({ encendidas, alReiniciar }: { encendidas: ReadonlySet<PiezaSistema>; alReiniciar: () => void }) {
  const completas = encendidas.size === ESCENAS.length;
  return (
    <div className="entrada mx-auto flex max-w-4xl flex-1 flex-col justify-center gap-8 py-10">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-tenue">
        {completas ? 'Sistema armado' : `${encendidas.size} de ${ESCENAS.length} piezas`}
      </p>
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Sistema de gestión Kodo Motors</h1>
      <MapaSistema encendidas={encendidas} />
      <dl className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-borde bg-panel/90 p-4">
          <dt className="font-mono text-xs text-tenue">Pruebas del backend real</dt>
          <dd className="text-3xl font-bold text-exito">{EVIDENCIAS_BACKEND.pruebasEnVerde}</dd>
        </div>
        <div className="rounded-lg border border-borde bg-panel/90 p-4">
          <dt className="font-mono text-xs text-tenue">Suites de Jest</dt>
          <dd className="text-3xl font-bold">{EVIDENCIAS_BACKEND.suites}</dd>
        </div>
        <div className="rounded-lg border border-borde bg-panel/90 p-4">
          <dt className="font-mono text-xs text-tenue">Piezas armadas hoy</dt>
          <dd className="text-3xl font-bold">
            {encendidas.size}/{ESCENAS.length}
          </dd>
        </div>
      </dl>
      <p className="font-mono text-xs text-tenue">Fuente: {EVIDENCIAS_BACKEND.fuente}</p>
      <div>
        <h2 className="mb-2 font-mono text-sm text-tenue">Lo que sigue (semanas 13 a 15)</h2>
        <ul className="flex flex-wrap gap-2">
          {PROXIMO.map((tema) => (
            <li key={tema} className="rounded border border-dashed border-borde px-2 py-1 font-mono text-xs text-tenue">
              {tema}
            </li>
          ))}
        </ul>
      </div>
      <button type="button" onClick={alReiniciar} className="self-start rounded-md border border-borde px-4 py-2 font-mono text-sm text-tenue hover:text-formula">
        Volver a empezar
      </button>
    </div>
  );
}
