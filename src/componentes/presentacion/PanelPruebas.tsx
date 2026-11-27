import type { ResultadoPrueba } from '@/expo/tipos';

interface Props {
  archivo: string;
  resultados: readonly ResultadoPrueba[];
}

/** Salida al estilo Jest: PASS/FAIL, ✓/✕ y "esperado / recibido" en cada fallo. */
export function PanelPruebas({ archivo, resultados }: Props) {
  const pasadas = resultados.filter((r) => r.ok).length;
  const aprobada = pasadas === resultados.length;

  return (
    <section aria-label="Resultado de las pruebas" aria-live="polite" className="entrada rounded-lg border border-borde bg-panel/90 p-4 font-mono text-sm">
      <p className="mb-2">
        <span className={`mr-2 rounded px-1.5 py-0.5 text-xs font-bold text-fondo ${aprobada ? 'bg-exito' : 'bg-fallo'}`}>
          {aprobada ? 'PASS' : 'FAIL'}
        </span>
        <span className="text-tenue">{archivo}</span>
      </p>
      <ul className="space-y-1.5">
        {resultados.map((r) => (
          <li key={r.nombre}>
            <p className={r.ok ? 'text-exito' : 'text-fallo'}>
              <span aria-hidden="true">{r.ok ? '✓' : '✕'}</span> <span className="text-formula/90">{r.nombre}</span>
            </p>
            {!r.ok && (
              <p className="ml-5 text-xs">
                <span className="text-exito">Esperado: {r.esperado}</span>
                <br />
                <span className="text-fallo">Recibido: {r.recibido}</span>
              </p>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-3 border-t border-borde pt-2 text-xs text-tenue">
        Tests:{' '}
        {!aprobada && <span className="text-fallo">{resultados.length - pasadas} failed, </span>}
        <span className="text-exito">{pasadas} passed</span>, {resultados.length} total
      </p>
    </section>
  );
}
