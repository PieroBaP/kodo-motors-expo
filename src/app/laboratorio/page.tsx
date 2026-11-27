import type { Metadata } from 'next';
import { Laboratorio } from '@/componentes/laboratorio/Laboratorio';

export const metadata: Metadata = {
  title: 'Kodo Motors · Laboratorio',
  description: 'Los 4 servicios nuevos: su código real y retos contra la API.',
};

export default function PaginaLaboratorio() {
  return <Laboratorio />;
}
