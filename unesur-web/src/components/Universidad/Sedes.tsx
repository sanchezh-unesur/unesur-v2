import { useEffect, useState } from 'react';
import { getSedes, type Sede, type SedeTipo } from '../../lib/strapi';
import SectionHeading from './SectionHeading';
import StateCard, { type LoadState } from './StateCard';
import { LABEL_CLASSES, SECTION_CARD } from './sectionStyles';

const SEDE_ORDER: ReadonlyArray<SedeTipo> = ['Sede principal', 'Núcleo', 'Sede'];

// Sedes block: independent fetch/state so a failure never breaks the page.
// Groups entries by `tipo` in the institutional order.
const Sedes = () => {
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

  // Unknown `tipo` values (e.g. a value removed from the enum in the CMS) fall
  // into a trailing group instead of silently vanishing from the page.
  const unknown = sedes.filter((sede) => !SEDE_ORDER.includes(sede.tipo));
  const groups = [
    ...SEDE_ORDER.map((tipo) => ({
      tipo,
      items: sedes.filter((sede) => sede.tipo === tipo),
    })),
    ...(unknown.length > 0 ? [{ tipo: 'Otras sedes', items: unknown }] : []),
  ].filter((group) => group.items.length > 0);

  return (
    <section className={SECTION_CARD}>
      <SectionHeading icon="place">Sedes</SectionHeading>

      {loadState === 'loading' && (
        <StateCard
          tone="loading"
          icon="progress_activity"
          title="Cargando sedes"
          description="Obteniendo la información de las sedes. Un momento, por favor."
          badge="Cargando"
        />
      )}

      {loadState === 'error' && (
        <StateCard
          tone="error"
          icon="error"
          title="No se pudo cargar la información"
          description={errorMessage}
          badge="Error"
          onRetry={retry}
        />
      )}

      {loadState === 'ready' && groups.length === 0 && (
        <StateCard
          tone="empty"
          icon="place"
          title="Sedes no publicadas"
          description="La información de las sedes aún no se encuentra publicada. Vuelva a intentarlo más tarde."
          badge="Próximamente"
        />
      )}

      {loadState === 'ready' && groups.length > 0 && (
        <div className="space-y-8">
          {groups.map((group) => (
            <div key={group.tipo}>
              <p className={`${LABEL_CLASSES} mb-3`}>{group.tipo}</p>
              <ul className="grid gap-3 md:grid-cols-2">
                {group.items.map((sede) => (
                  <li
                    key={sede.id || sede.nombre}
                    className="border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-4"
                  >
                    <p className="text-sm md:text-base font-bold text-slate-900 dark:text-white">
                      {sede.nombre}
                    </p>
                    {sede.ubicacion && (
                      <p className="text-slate-600 dark:text-slate-300 text-sm font-medium mt-1">
                        {sede.ubicacion}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Sedes;
