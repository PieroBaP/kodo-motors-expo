import { ESCENAS } from '@/expo/escenas';
import { NOMBRE_PIEZA } from '@/expo/piezas';
import type { PiezaSistema } from '@/expo/tipos';

interface Props {
  encendidas: ReadonlySet<PiezaSistema>;
  actual?: PiezaSistema;
}

/** El sistema que se va armando: una pieza por semana, se enciende al pasar sus pruebas. */
export function MapaSistema({ encendidas, actual }: Props) {
  return (
    <nav aria-label={`Sistema armado: ${encendidas.size} de ${ESCENAS.length} piezas`}>
      <ol className="flex flex-wrap gap-1.5">
        {ESCENAS.map((e) => {
          const encendida = encendidas.has(e.pieza);
          const esActual = e.pieza === actual;
          return (
            <li
              key={e.id}
              className={[
                'rounded border px-2 py-1 font-mono text-[11px] transition-colors duration-200',
                encendida ? 'border-formula bg-formula text-fondo' : 'border-borde text-tenue',
                esActual && !encendida ? 'border-formula/70 text-formula' : '',
              ].join(' ')}
            >
              <span className="sr-only">{encendida ? 'Lista: ' : 'Pendiente: '}</span>
              S{e.semana} {NOMBRE_PIEZA[e.pieza]}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
