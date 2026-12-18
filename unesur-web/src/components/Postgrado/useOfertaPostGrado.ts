import { useState } from 'react';
import type { OfertaPostGrado as OfertaPostGradoType } from '../../types/postgrado';

const ICONO_TIPO: Record<string, string> = {
  doctorado: 'school',
  maestria: 'workspace_premium',
  especialidad: 'emoji_events',
};

const ETIQUETA_TIPO: Record<string, string> = {
  doctorado: 'Doctorado',
  maestria: 'Maestría',
  especialidad: 'Especialidad',
};

export function useOfertaPostGrado(programa: OfertaPostGradoType) {
  const [seccionExpandida, setSeccionExpandida] = useState<string | null>(null);

  const toggleSeccion = (id: string) => {
    setSeccionExpandida((prev) => (prev === id ? null : id));
  };

  return {
    seccionExpandida,
    toggleSeccion,
    iconoTipo: ICONO_TIPO[programa.tipo],
    etiquetaTipo: ETIQUETA_TIPO[programa.tipo],
  };
}
