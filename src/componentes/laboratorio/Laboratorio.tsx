'use client';

import Link from 'next/link';
import { useCallback, useRef, useState } from 'react';
import { API_POR_DEFECTO, campoDe, enviar, iniciarSesion, prepararDatos, renovarSesion } from '@/laboratorio/api';
import { FRAGMENTOS } from '@/laboratorio/datos/fragmentos';
import { SERVICIOS_LAB } from '@/laboratorio/servicios';
import type { Reto, RespuestaApi, Variables } from '@/laboratorio/tipos';
import { crearVariables } from '@/laboratorio/variables';
import { LluviaBinaria } from '../fondo/LluviaBinaria';
import type { Llamar } from './ConsolaReto';
import { ListaRetos } from './ListaRetos';
import { PanelConexion } from './PanelConexion';
import { RecorridoCodigo } from './RecorridoCodigo';

const TOTAL_RETOS = SERVICIOS_LAB.reduce((n, s) => n + s.retos.length, 0);

/** Laboratorio de los 4 servicios del grupo: código real a la izquierda, API real a la derecha. */
export function Laboratorio() {
  const [base, setBase] = useState(API_POR_DEFECTO);
  const [usuario, setUsuario] = useState<string | null>(null);
  const [variables, setVariables] = useState<Variables>({});
  const [capturadas, setCapturadas] = useState<ReadonlySet<string>>(new Set());
  const [activo, setActivo] = useState(0);
  const [conectando, setConectando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // El pase vive solo en memoria: al recargar la página hay que volver a entrar
  const token = useRef<string | null>(null);

  const conectar = async (email: string, password: string) => {
    setConectando(true);
    setError(null);
    try {
      const sesion = await iniciarSesion(base, email, password);
      token.current = sesion.token;
      const nuevas = crearVariables(new Date());
      const ids = await prepararDatos(base, sesion.token, nuevas);
      setVariables({ ...nuevas, ...ids });
      setCapturadas(new Set());
      setUsuario(sesion.usuario);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo conectar');
    } finally {
      setConectando(false);
    }
  };

  // Si el pase de 15 minutos venció, se renueva con la cookie y se reintenta una vez
  const llamar: Llamar = useCallback(async (metodo, ruta, cuerpo) => {
    const res = await enviar({ base, token: token.current ?? undefined, metodo, ruta, cuerpo });
    if (res.estado !== 401) return res;
    const nuevo = await renovarSesion(base);
    if (!nuevo) return res;
    token.current = nuevo;
    return enviar({ base, token: nuevo, metodo, ruta, cuerpo });
  }, [base]);

  const alSuperar = (reto: Reto, respuesta: RespuestaApi) => {
    setCapturadas((previas) => new Set(previas).add(reto.id));
    if (reto.guardar) {
      const valor = campoDe(respuesta.cuerpo, reto.guardar.campo);
      if (typeof valor === 'number' || typeof valor === 'string') {
        setVariables((previas) => ({ ...previas, [reto.guardar!.variable]: valor }));
      }
    }
  };

  const servicio = SERVICIOS_LAB[activo];

  return (
    <>
      <LluviaBinaria intensidad={0.06} />
      <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-5 px-4 py-6 sm:px-8">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <Link href="/" className="font-mono text-xs text-tenue hover:text-formula">← Presentación</Link>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Laboratorio · nuestros 4 servicios</h1>
            <p className="text-sm text-formula/70">A la izquierda, el código real capa por capa. A la derecha, lo probamos en vivo contra la API.</p>
          </div>
          {usuario && (
            <p className="font-mono text-xs text-tenue">
              <span className="text-exito">●</span> {usuario} · cliente #{variables.clienteId} · vehículo #{variables.vehiculoId} ·{' '}
              <span className="text-formula">🏁 {capturadas.size}/{TOTAL_RETOS}</span>
            </p>
          )}
        </header>

        {!usuario || !servicio ? (
          <PanelConexion base={base} conectando={conectando} error={error} alCambiarBase={setBase} alConectar={(e, p) => void conectar(e, p)} />
        ) : (
          <>
            <nav aria-label="Servicios" className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              {SERVICIOS_LAB.map((s, i) => {
                const hechos = s.retos.filter((r) => capturadas.has(r.id)).length;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActivo(i)}
                    aria-current={i === activo ? 'page' : undefined}
                    className={`rounded-lg border px-3 py-2 text-left transition-colors ${i === activo ? 'border-formula bg-formula text-fondo' : 'border-borde bg-panel/90 hover:border-formula/50'}`}
                  >
                    <span className={`block font-mono text-[11px] ${i === activo ? 'text-fondo/70' : 'text-tenue'}`}>
                      Integrante {s.integrante} · {hechos}/{s.retos.length}
                    </span>
                    <span className="font-semibold">{s.nombre}</span>
                  </button>
                );
              })}
            </nav>

            <section key={servicio.id} className="entrada grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
              <div className="space-y-1">
                <p className="font-mono text-xs text-tenue">Para qué sirve · {servicio.ruta}</p>
                <p className="text-base text-formula/85">{servicio.proposito}</p>
              </div>
              <div className="space-y-1 border-borde sm:border-l sm:pl-4">
                <p className="font-mono text-xs text-tenue">La regla que defendemos</p>
                <p className="text-lg font-medium sm:text-xl">{servicio.regla}</p>
              </div>
            </section>

            <div key={`vista-${servicio.id}`} className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
              <RecorridoCodigo pasos={FRAGMENTOS.filter((f) => f.servicio === servicio.id)} />
              <ListaRetos servicio={servicio} variables={variables} capturadas={capturadas} llamar={llamar} alSuperar={alSuperar} />
            </div>
          </>
        )}
      </main>
    </>
  );
}
