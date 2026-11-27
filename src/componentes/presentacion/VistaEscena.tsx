'use client';

import { useEffect, useRef, useState } from 'react';
import { ejecutarEscena } from '@/expo/motor/ejecutar';
import type { Escena, ResultadoEscena } from '@/expo/tipos';
import { CodigoConHueco } from './CodigoConHueco';
import { Cronometro } from './Cronometro';
import { PanelPruebas } from './PanelPruebas';
import { Tuberia } from './Tuberia';

const SEGUNDOS_KAHOOT = 20;
const FALLOS_PARA_PISTA = 2;

type Fase = 'esperando' | 'animando' | 'listo';

interface Props {
  escena: Escena;
  total: number;
  modoKahoot: boolean;
  alAprobar: () => void;
  alSiguiente: () => void;
}

export function VistaEscena({ escena, total, modoKahoot, alAprobar, alSiguiente }: Props) {
  const [texto, setTexto] = useState('');
  const [resultado, setResultado] = useState<ResultadoEscena | null>(null);
  const [intento, setIntento] = useState(0);
  const [fallos, setFallos] = useState(0);
  const [fase, setFase] = useState<Fase>('esperando');
  const [verPista, setVerPista] = useState(false);
  const [temblar, setTemblar] = useState(false);
  const campo = useRef<HTMLInputElement>(null);
  const botonSiguiente = useRef<HTMLButtonElement>(null);

  const aprobada = fase === 'listo' && resultado?.aprobada === true;

  useEffect(() => {
    campo.current?.focus();
  }, []);

  useEffect(() => {
    if (aprobada) botonSiguiente.current?.focus();
  }, [aprobada]);

  const comprobar = () => {
    if (aprobada) {
      alSiguiente();
      return;
    }
    if (fase === 'animando') return;
    if (texto.trim() === '') {
      setTemblar(true);
      window.setTimeout(() => setTemblar(false), 300);
      return;
    }
    setResultado(ejecutarEscena(escena, texto));
    setIntento((n) => n + 1);
    setFase('animando');
  };

  const alTerminarTuberia = () => {
    setFase('listo');
    if (!resultado) return;
    if (resultado.aprobada) {
      alAprobar();
    } else {
      const nuevos = fallos + 1;
      setFallos(nuevos);
      if (nuevos >= FALLOS_PARA_PISTA) setVerPista(true);
      campo.current?.select();
    }
  };

  const estadoCampo = fase !== 'listo' || !resultado ? 'neutro' : resultado.aprobada ? 'ok' : 'error';

  return (
    <div className="grid min-h-0 flex-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex min-w-0 flex-col gap-5">
        <header className="entrada space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-tenue">
            Semana {escena.semana} <span aria-hidden="true">·</span> {escena.semana}/{total}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{escena.titulo}</h1>
          <p className="max-w-prose text-base text-formula/70">{escena.idea}</p>
        </header>

        <p className="entrada text-lg font-medium sm:text-xl">{escena.pregunta}</p>

        <div className={temblar ? 'temblor' : ''}>
          <CodigoConHueco
            ref={campo}
            archivo={escena.archivo}
            codigo={escena.codigo}
            valor={texto}
            placeholder={escena.placeholder}
            estado={estadoCampo}
            bloqueado={aprobada}
            alCambiar={setTexto}
            alEnviar={comprobar}
          />
        </div>

        <Cronometro segundos={SEGUNDOS_KAHOOT} activo={modoKahoot && !aprobada} alAgotarse={() => setVerPista(true)} />

        <div className="flex flex-wrap items-center gap-3">
          {aprobada ? (
            <button
              ref={botonSiguiente}
              type="button"
              onClick={alSiguiente}
              className="rounded-md bg-formula px-5 py-2.5 font-mono text-sm font-semibold text-fondo transition-transform duration-200 hover:-translate-y-0.5"
            >
              Siguiente pieza →
            </button>
          ) : (
            <button
              type="button"
              onClick={comprobar}
              disabled={fase === 'animando'}
              className="rounded-md bg-formula px-5 py-2.5 font-mono text-sm font-semibold text-fondo transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-50"
            >
              Correr pruebas ⏎
            </button>
          )}
          {!aprobada && !verPista && (
            <button
              type="button"
              onClick={() => setVerPista(true)}
              className="rounded-md border border-borde px-4 py-2.5 font-mono text-sm text-tenue hover:text-formula"
            >
              Pista
            </button>
          )}
          {verPista && !aprobada && <p className="entrada font-mono text-sm text-alerta">💡 {escena.pista}</p>}
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        {resultado ? (
          <>
            <Tuberia simulacion={resultado.simulacion} intento={intento} alTerminar={alTerminarTuberia} />
            {fase === 'listo' && <PanelPruebas archivo={`${escena.id}.test.js`} resultados={resultado.resultados} />}
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-borde p-8 text-center font-mono text-sm text-tenue">
            Escribe la respuesta y pulsa Enter.
            <br />
            Aquí verás qué pasa en el backend y si las pruebas pasan.
          </div>
        )}
      </div>
    </div>
  );
}
