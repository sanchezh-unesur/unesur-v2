import { useEffect, useState } from 'react';
import { getSedes, type Sede, type SedeTipo } from '../../lib/strapi';
import type { LoadState } from './StateCard';

const SEDE_ORDER: ReadonlyArray<SedeTipo> = ['Sede principal', 'Núcleo', 'Sede'];

export interface SedeGroup {
  tipo: string;
  items: Sede[];
}

// Sedes block logic: independent fetch/state and grouping by `tipo` in the
// institutional order. Unknown `tipo` values (e.g. a value removed from the
// enum in the CMS) fall into a trailing group instead of silently vanishing.
export function useSedes() {
  const [sedes, setSedes] = useState<Sede[]>([]);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      setLoadState('loading');
      try {
        const data = await getSedes(controller.signal);
        setSedes(data);
        setLoadState('ready');
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setErrorMessage(
          error instanceof Error ? error.message : 'No se pudieron cargar las sedes.'
        );
        setLoadState('error');
      }
    };
    void load();
    return () => controller.abort();
  }, [reloadToken]);

  const retry = () => setReloadToken((token) => token + 1);

  const unknown = sedes.filter((sede) => !SEDE_ORDER.includes(sede.tipo));
  const groups: SedeGroup[] = [
    ...SEDE_ORDER.map((tipo) => ({
      tipo,
      items: sedes.filter((sede) => sede.tipo === tipo),
    })),
    ...(unknown.length > 0 ? [{ tipo: 'Otras sedes', items: unknown }] : []),
  ].filter((group) => group.items.length > 0);

  return { loadState, errorMessage, retry, groups };
}
