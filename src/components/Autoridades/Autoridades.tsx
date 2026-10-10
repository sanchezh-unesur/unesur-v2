import { useEffect, useState } from 'react';
import { Header } from '../Postgrado/common/Header';
import { getAutoridades, type Autoridad } from '../../lib/strapi';
import AutoridadCard from './AutoridadCard';

type LoadState = 'loading' | 'error' | 'ready';

const Autoridades = () => {
  const [authorities, setAuthorities] = useState<Autoridad[]>([]);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const loadAuthorities = async () => {
      setLoadState('loading');
      try {
        const data = await getAutoridades(controller.signal);
        setAuthorities(data);
        setLoadState('ready');
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setErrorMessage(
          error instanceof Error ? error.message : 'No se pudieron cargar las autoridades.'
        );
        setLoadState('error');
      }
    };
    void loadAuthorities();
    return () => controller.abort();
  }, [reloadToken]);

  const retryLoad = () => setReloadToken((token) => token + 1);

  return (
    <div className="flex-1 flex flex-col overflow-y-auto grid-pattern relative">
      <Header
        breadcrumbs={[{ label: 'Universidad', url: '/' }, { label: 'Autoridades' }]}
        title="Autoridades Universitarias"
        icon="groups"
        description="Rector, Vicerrectores, Secretario General, Directores y Coordinadores de la UNESUR."
      />

      <div className="p-6 md:p-10 max-w-7xl mx-auto w-full">
        {loadState === 'loading' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm geometric-accent max-w-lg w-full p-12 text-center mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 mb-8">
              <span className="material-symbols-outlined text-primary text-5xl animate-spin">
                progress_activity
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-3">
              Cargando autoridades
            </h2>
            <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">
              Obteniendo la información institucional. Un momento, por favor.
            </p>
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
              Cargando
            </span>
          </div>
        )}

        {loadState === 'error' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm geometric-accent max-w-lg w-full p-12 text-center mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-50 dark:bg-red-950 mb-8">
              <span className="material-symbols-outlined text-red-600 text-5xl">error</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-3">
              No se pudo cargar la información
            </h2>
            <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">{errorMessage}</p>
            <button
              type="button"
              onClick={retryLoad}
              className="px-8 py-4 bg-primary text-white font-black uppercase text-xs tracking-[0.2em] hover:bg-primary/90 transition-all shadow-lg active:translate-y-0.5"
            >
              Reintentar
            </button>
          </div>
        )}

        {loadState === 'ready' && authorities.length === 0 && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm geometric-accent max-w-lg w-full p-12 text-center mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 mb-8">
              <span className="material-symbols-outlined text-primary text-5xl">groups</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-3">
              Sin autoridades registradas
            </h2>
            <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">
              No hay autoridades activas publicadas en este momento. Vuelva a intentarlo más tarde.
            </p>
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
              Próximamente
            </span>
          </div>
        )}

        {loadState === 'ready' && authorities.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {authorities.map((authority) => (
              <AutoridadCard key={authority.id} authority={authority} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Autoridades;
