import SectionHeading from './SectionHeading';
import StateCard from './StateCard';
import { LABEL_CLASSES, SECTION_CARD } from './sectionStyles';
import { useSedes } from './useSedes';

// Sedes block: independent fetch/state so a failure never breaks the page.
const Sedes = () => {
  const { loadState, errorMessage, retry, groups } = useSedes();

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
                    className="border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="text-sm md:text-base font-bold text-slate-900">
                      {sede.nombre}
                    </p>
                    {sede.ubicacion && (
                      <p className="text-slate-600 text-sm font-medium mt-1">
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
