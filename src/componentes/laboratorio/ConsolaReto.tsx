'use client';

import { useState } from 'react';
import { evaluarReto } from '@/laboratorio/evaluar';
import type { CuerpoJson, Evaluacion, Metodo, Reto, RespuestaApi, Variables } from '@/laboratorio/tipos';
import { interpolarCuerpo, interpolarTexto } from '@/laboratorio/variables';

export type Llamar = (metodo: Metodo, ruta: string, cuerpo?: CuerpoJson) => Promise<RespuestaApi>;

interface Props {
  reto: Reto;
  variables: Variables;
  capturado: boolean;
  llamar: Llamar;
  alSuperar: (reto: Reto, respuesta: RespuestaApi) => void;
}

const formatear = (cuerpo: CuerpoJson | undefined, variables: Variables) =>
  cuerpo ? JSON.stringify(interpolarCuerpo(cuerpo, variables), null, 2) : '';

const colorEstado = (estado: number) => (estado >= 200 && estado < 300 ? 'text-exito' : estado === 0 ? 'text-alerta' : 'text-fallo');

/** Consola del reto: se edita el JSON, se envía a la API real y se compara con el objetivo. */
export function ConsolaReto({ reto, variables, capturado, llamar, alSuperar }: Props) {
  const [texto, setTexto] = useState(() => formatear(reto.cuerpo, variables));
  const [respuesta, setRespuesta] = useState<RespuestaApi | null>(null);
  const [evaluacion, setEvaluacion] = useState<Evaluacion | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [verPista, setVerPista] = useState(false);
  const [errorJson, setErrorJson] = useState<string | null>(null);

  const ruta = interpolarTexto(reto.ruta, variables);

  const enviarReto = async () => {
    let cuerpo: CuerpoJson | undefined;
    if (reto.cuerpo) {
      try {
        const leido: unknown = JSON.parse(texto);
        if (typeof leido !== 'object' || leido === null || Array.isArray(leido)) throw new Error('El cuerpo debe ser un objeto { }');
        cuerpo = leido as CuerpoJson;
      } catch (e) {
        setErrorJson(e instanceof Error ? e.message : 'JSON inválido');
        return;
      }
    }
    setErrorJson(null);
    setEnviando(true);
    const res = await llamar(reto.metodo, ruta, cuerpo);
    const resultado = evaluarReto(reto, res, variables);
    setRespuesta(res);
    setEvaluacion(resultado);
    setEnviando(false);
    if (resultado.superado) alSuperar(reto, res);
  };

  return (
    <div className="entrada space-y-3">
      <p className="text-sm text-formula/80">🎯 {reto.objetivo}</p>

      <div className="overflow-hidden rounded-lg border border-borde bg-fondo">
        <p className="border-b border-borde px-3 py-2 font-mono text-xs">
          <span className="font-bold text-formula">{reto.metodo}</span> <span className="text-formula/70">{ruta}</span>
        </p>
        {reto.cuerpo ? (
          <textarea
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) void enviarReto();
            }}
            spellCheck={false}
            aria-label="Cuerpo JSON de la petición"
            rows={Math.min(10, texto.split('\n').length + 1)}
            className="block w-full resize-y bg-transparent p-3 font-mono text-[13px] leading-relaxed text-formula/90 focus:outline-none"
          />
        ) : (
          <p className="p-3 font-mono text-xs text-tenue">Sin cuerpo</p>
        )}
      </div>
      {errorJson && <p className="font-mono text-xs text-fallo">✕ JSON inválido: {errorJson}</p>}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => void enviarReto()}
          disabled={enviando}
          className="rounded-md bg-formula px-4 py-2 font-mono text-sm font-semibold text-fondo transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-50"
        >
          {enviando ? 'Enviando…' : 'Enviar ⌃⏎'}
        </button>
        {reto.solucion && (
          <button type="button" onClick={() => setTexto(formatear(reto.solucion, variables))} className="rounded-md border border-borde px-3 py-2 font-mono text-xs text-tenue hover:text-formula">
            Cargar solución
          </button>
        )}
        <button type="button" onClick={() => setVerPista(true)} className="rounded-md border border-borde px-3 py-2 font-mono text-xs text-tenue hover:text-formula">
          Pista
        </button>
        {verPista && <p className="font-mono text-xs text-alerta">💡 {interpolarTexto(reto.pista, variables)}</p>}
      </div>

      {respuesta && evaluacion && (
        <div aria-live="polite" className="entrada space-y-2">
          <div className="overflow-hidden rounded-lg border border-borde bg-panel/95">
            <p className="flex justify-between border-b border-borde px-3 py-2 font-mono text-xs">
              <span className={`font-bold ${colorEstado(respuesta.estado)}`}>HTTP {respuesta.estado || '—'}</span>
              <span className="text-tenue">{respuesta.ms} ms</span>
            </p>
            <pre className="max-h-56 overflow-auto p-3 font-mono text-xs leading-relaxed text-formula/80">
              {respuesta.cuerpo === null ? '(sin cuerpo)' : JSON.stringify(respuesta.cuerpo, null, 2)}
            </pre>
          </div>
          {evaluacion.superado ? (
            <div className="rounded-lg border border-exito/60 bg-exito/10 p-3">
              <p className="font-mono text-sm font-bold text-exito">🏁 Bandera capturada · {reto.bandera}</p>
              <p className="mt-1 text-sm text-formula/85">{evaluacion.motivo}</p>
            </div>
          ) : (
            <p className="rounded-lg border border-fallo/50 bg-fallo/10 p-3 font-mono text-sm text-fallo">✕ {evaluacion.motivo}</p>
          )}
        </div>
      )}
      {capturado && !respuesta && <p className="font-mono text-xs text-exito">✓ Ya capturaste esta bandera</p>}
    </div>
  );
}
