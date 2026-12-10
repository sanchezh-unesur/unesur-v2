import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Header } from '../Postgrado/common/Header';
import {
  getResenasHistoricas,
  strapiMediaUrl,
  type ResenaHistorica as ResenaHistoricaData,
} from '../../lib/strapi';

type LoadState = 'loading' | 'error' | 'ready';

const isImageUrl = (url: string): boolean =>
  /\.(png|jpe?g|gif|webp|svg|bmp|avif)(\?.*)?$/i.test(url);

// Timeline card: number floating over a banner whose background is the entry
// image faded left-to-right (or a white-to-blue gradient when there is no
// image). The number always keeps the same size, color and left alignment.
const ResenaTimelineCard = ({
  entry,
  position,
}: {
  entry: ResenaHistoricaData;
  position: number;
}) => {
  const imageUrl = entry.imagen ? strapiMediaUrl(entry.imagen.url) : '';
  const showImage = Boolean(imageUrl && isImageUrl(entry.imagen?.url ?? ''));
  const badge = String(position).padStart(2, '0');
  const detailPath = `/universidad/resena-historica/${entry.slug || entry.id}`;

  return (
    <Link
      to={detailPath}
      aria-label={`Leer reseña: ${entry.titulo}`}
      className="block group"
    >
      <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm geometric-accent overflow-hidden transition-all group-hover:border-primary/60 group-hover:shadow-lg">
        <div
          className={`relative overflow-hidden h-28 md:h-32 ${
            showImage
              ? 'bg-slate-100 dark:bg-slate-800'
              : 'bg-gradient-to-r from-white via-white to-primary dark:from-slate-900 dark:via-slate-900 dark:to-primary'
          }`}
        >
          {showImage && (
            <>
              <img
                src={imageUrl}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* Fade: image strength grows left-to-right so the number
                  always sits on a calm surface. */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-white/0 dark:from-slate-900 dark:via-slate-900/80 dark:to-slate-900/0"
              />
            </>
          )}
          <div className="relative z-10 flex items-center h-full px-6 md:px-8">
            <span className="text-6xl md:text-7xl font-black tracking-tighter text-primary leading-none">
              {badge}
            </span>
          </div>
          <span
            aria-hidden="true"
            className="material-symbols-outlined absolute right-5 top-1/2 -translate-y-1/2 z-10 text-primary opacity-60 transition-transform group-hover:translate-x-1.5 group-hover:opacity-100"
          >
            arrow_forward
          </span>
        </div>

        <div className="p-6 md:px-8 md:py-6">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary flex items-center gap-2 mb-1.5">
            <span className="inline-block w-6 h-0.5 bg-secondary" aria-hidden="true" />
            Capítulo {badge}
          </p>
          <h2 className="text-lg md:text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white leading-tight group-hover:text-primary transition-colors">
            {entry.titulo}
          </h2>
        </div>
      </article>
    </Link>
  );
};

const ResenaHistorica = () => {
  const [entries, setEntries] = useState<ResenaHistoricaData[]>([]);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const loadEntries = async () => {
      setLoadState('loading');
      try {
        const data = await getResenasHistoricas(controller.signal);
        setEntries(data);
        setLoadState('ready');
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setErrorMessage(
          error instanceof Error ? error.message : 'No se pudo cargar la reseña histórica.'
        );
        setLoadState('error');
      }
    };
    void loadEntries();
    return () => controller.abort();
  }, [reloadToken]);

  const retryLoad = () => setReloadToken((token) => token + 1);

  return (
    <div className="flex-1 flex flex-col overflow-y-auto grid-pattern relative">
      <Header
        breadcrumbs={[{ label: 'Universidad', url: '/' }, { label: 'Reseña Histórica' }]}
        title="Reseña Histórica"
        icon="history_edu"
        description="Orígenes, hitos y crecimiento de la Universidad Nacional Experimental Sur del Lago «Jesús María Semprúm»."
      />

      <div className="p-6 md:p-10 max-w-5xl mx-auto w-full">
        {loadState === 'loading' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm geometric-accent max-w-lg w-full p-12 text-center mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 mb-8">
              <span className="material-symbols-outlined text-primary text-5xl animate-spin">
                progress_activity
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-3">
              Cargando reseña
            </h2>
            <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">
              Obteniendo la historia institucional. Un momento, por favor.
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

        {loadState === 'ready' && entries.length === 0 && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm geometric-accent max-w-lg w-full p-12 text-center mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 mb-8">
              <span className="material-symbols-outlined text-primary text-5xl">history_edu</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-3">
              Historia en construcción
            </h2>
            <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">
              La reseña histórica aún no se encuentra publicada. Vuelva a intentarlo más tarde.
            </p>
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
              Próximamente
            </span>
          </div>
        )}

        {loadState === 'ready' && entries.length > 0 && (
          <div className="relative pl-6 md:pl-8">
            {/* Timeline rail */}
            <div
              aria-hidden="true"
              className="absolute left-1.5 md:left-2.5 top-2 bottom-2 w-1 bg-primary/20"
            />
            <div className="space-y-8">
              {entries.map((entry, index) => (
                <div key={entry.id || entry.slug || index} className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 md:-left-8 top-8 h-4 w-4 bg-primary border-2 border-white dark:border-slate-900 shadow"
                  />
                  <ResenaTimelineCard
                    entry={entry}
                    position={index + 1}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResenaHistorica;
