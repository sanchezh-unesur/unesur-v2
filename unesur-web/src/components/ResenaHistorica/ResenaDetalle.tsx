import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Header } from '../Postgrado/common/Header';
import {
  getResenaHistorica,
  strapiMediaUrl,
  type ResenaHistorica as ResenaHistoricaData,
} from '../../lib/strapi';
import { renderResenaContenido } from './resenaContenido';

type LoadState = 'loading' | 'error' | 'ready';

const isImageUrl = (url: string): boolean =>
  /\.(png|jpe?g|gif|webp|svg|bmp|avif)(\?.*)?$/i.test(url);

const ResenaDetalle = () => {
  const { slug } = useParams<{ slug: string }>();
  const [entry, setEntry] = useState<ResenaHistoricaData | null>(null);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    if (!slug) {
      setLoadState('ready');
      return;
    }
    const controller = new AbortController();
    const loadEntry = async () => {
      setLoadState('loading');
      try {
        const data = await getResenaHistorica(slug, controller.signal);
        setEntry(data);
        setLoadState('ready');
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setErrorMessage(
          error instanceof Error ? error.message : 'No se pudo cargar la reseña histórica.'
        );
        setLoadState('error');
      }
    };
    void loadEntry();
    return () => controller.abort();
  }, [slug, reloadToken]);

  const retryLoad = () => setReloadToken((token) => token + 1);

  const imageUrl = entry?.imagen ? strapiMediaUrl(entry.imagen.url) : '';
  const showImage = Boolean(imageUrl && isImageUrl(entry?.imagen?.url ?? ''));
  const showDownload = Boolean(imageUrl && !showImage);

  return (
    <div className="flex-1 flex flex-col overflow-y-auto grid-pattern relative">
      <Header
        breadcrumbs={[
          { label: 'Universidad', url: '/' },
          { label: 'Reseña Histórica', url: '/universidad/resena-historica' },
          { label: entry?.titulo || 'Detalle' },
        ]}
        title={entry?.titulo || 'Reseña Histórica'}
        icon="history_edu"
        description="Capítulo de la historia institucional de la UNESUR."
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
              Obteniendo el capítulo. Un momento, por favor.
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
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={retryLoad}
                className="px-8 py-4 bg-primary text-white font-black uppercase text-xs tracking-[0.2em] hover:bg-primary/90 transition-all shadow-lg active:translate-y-0.5"
              >
                Reintentar
              </button>
              <Link
                to="/universidad/resena-historica"
                className="px-8 py-4 border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-black uppercase text-xs tracking-[0.2em] hover:border-primary hover:text-primary transition-all text-center"
              >
                Volver
              </Link>
            </div>
          </div>
        )}

        {loadState === 'ready' && !entry && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm geometric-accent max-w-lg w-full p-12 text-center mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 mb-8">
              <span className="material-symbols-outlined text-primary text-5xl">history_edu</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-3">
              Reseña no encontrada
            </h2>
            <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">
              Este capítulo no existe o aún no se encuentra publicado.
            </p>
            <Link
              to="/universidad/resena-historica"
              className="inline-block px-8 py-4 bg-primary text-white font-black uppercase text-xs tracking-[0.2em] hover:bg-primary/90 transition-all shadow-lg active:translate-y-0.5"
            >
              Volver a la reseña
            </Link>
          </div>
        )}

        {loadState === 'ready' && entry && (
          <div className="space-y-6">
            <Link
              to="/universidad/resena-historica"
              className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-base">arrow_back</span>
              Volver a la reseña histórica
            </Link>

            <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm geometric-accent overflow-hidden">
              {showImage && (
                <figure className="border-b border-slate-200 dark:border-slate-700">
                  <img
                    src={imageUrl}
                    alt={entry.imagen?.alternativeText || entry.titulo}
                    className="w-full h-auto object-contain bg-slate-50 dark:bg-slate-800"
                  />
                </figure>
              )}

              <div className="p-6 md:p-10">
                <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-primary mb-4 flex items-center gap-3">
                  <span className="inline-block w-8 h-0.5 bg-secondary" aria-hidden="true" />
                  Capítulo de la historia institucional
                </h2>
                <div className="space-y-4">
                  {renderResenaContenido(entry.contenido, `resena-${entry.id}`)}
                </div>

                {showDownload && (
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 border border-slate-200 dark:border-slate-700 p-5 mt-8">
                    <span className="material-symbols-outlined p-2 bg-primary/10 text-primary text-3xl">
                      picture_as_pdf
                    </span>
                    <div className="flex-1">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                        Documento adjunto
                      </p>
                      <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">
                        {entry.imagen?.alternativeText || 'Descargue la imagen de esta reseña.'}
                      </p>
                    </div>
                    <a
                      href={imageUrl}
                      target="_blank"
                      rel="noreferrer"
                      download
                      className="px-8 py-4 bg-primary text-white font-black uppercase text-xs tracking-[0.2em] hover:bg-primary/90 transition-all shadow-lg active:translate-y-0.5 text-center"
                    >
                      Descargar
                    </a>
                  </div>
                )}
              </div>
            </article>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResenaDetalle;
