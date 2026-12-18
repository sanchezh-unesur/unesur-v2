import { Header } from '../Postgrado/common/Header';
import { renderDecretoContenido } from './decretoContenido';
import { useDecretoCreacion } from './useDecretoCreacion';

const DecretoSeccion = ({ label, text }: { label: string; text: string }) => (
  <section>
    <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-primary mb-4 flex items-center gap-3">
      <span className="inline-block w-8 h-0.5 bg-secondary" aria-hidden="true" />
      {label}
    </h2>
    <div className="space-y-4">{renderDecretoContenido(text)}</div>
  </section>
);

const DecretoCreacion = () => {
  const { decreto, loadState, errorMessage, retryLoad, imageUrl, showImage, showDownload, fecha } =
    useDecretoCreacion();

  return (
    <div className="flex-1 flex flex-col grid-pattern relative">
      <Header
        breadcrumbs={[{ label: 'Universidad', url: '/' }, { label: 'Decreto de Creación' }]}
        title={decreto?.titulo || 'Decreto de Creación'}
        icon="description"
        description="Fundamento legal de la Universidad Nacional Experimental Sur del Lago «Jesús María Semprúm»."
      />

      <div className="p-6 md:p-10 max-w-5xl mx-auto w-full">
        {loadState === 'loading' && (
          <div className="bg-white border border-slate-200 shadow-sm geometric-accent max-w-lg w-full p-12 text-center mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 mb-8">
              <span className="material-symbols-outlined text-primary text-5xl animate-spin">
                progress_activity
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-3">
              Cargando decreto
            </h2>
            <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">
              Obteniendo el documento fundacional. Un momento, por favor.
            </p>
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
              Cargando
            </span>
          </div>
        )}

        {loadState === 'error' && (
          <div className="bg-white border border-slate-200 shadow-sm geometric-accent max-w-lg w-full p-12 text-center mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-50 mb-8">
              <span className="material-symbols-outlined text-red-600 text-5xl">error</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-3">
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

        {loadState === 'ready' && !decreto && (
          <div className="bg-white border border-slate-200 shadow-sm geometric-accent max-w-lg w-full p-12 text-center mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 mb-8">
              <span className="material-symbols-outlined text-primary text-5xl">description</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-3">
              Documento no disponible
            </h2>
            <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">
              El decreto de creación aún no se encuentra publicado. Vuelva a intentarlo más tarde.
            </p>
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
              Próximamente
            </span>
          </div>
        )}

        {loadState === 'ready' && decreto && (
          <article className="bg-white border border-slate-200 shadow-sm geometric-accent">
            <div className="border-b border-slate-200 p-6 md:p-10">
              <div className="flex flex-wrap gap-3">
                {decreto.numeroDecreto && (
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
                    <span className="material-symbols-outlined text-sm">gavel</span>
                    {decreto.numeroDecreto}
                  </span>
                )}
                {fecha && (
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
                    <span className="material-symbols-outlined text-sm">calendar_month</span>
                    {fecha}
                  </span>
                )}
                {decreto.gacetaOficial && (
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
                    <span className="material-symbols-outlined text-sm">newspaper</span>
                    {decreto.gacetaOficial}
                  </span>
                )}
              </div>
            </div>

            <div className="p-6 md:p-10 space-y-10">
              {showImage && (
                <figure className="border border-slate-200">
                  <img
                    src={imageUrl}
                    alt={decreto.imagen?.alternativeText || decreto.titulo}
                    className="w-full h-auto object-contain bg-slate-50"
                  />
                </figure>
              )}

              <DecretoSeccion label="Texto del decreto" text={decreto.textoCompleto} />

              {decreto.considerandos && (
                <DecretoSeccion label="Considerandos" text={decreto.considerandos} />
              )}

              {decreto.articulos && (
                <DecretoSeccion label="Articulos" text={decreto.articulos} />
              )}

              {showDownload && (
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 border border-slate-200 p-5">
                  <span className="material-symbols-outlined p-2 bg-primary/10 text-primary text-3xl">
                    picture_as_pdf
                  </span>
                  <div className="flex-1">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                      Documento adjunto
                    </p>
                    <p className="text-slate-600 text-sm font-medium">
                      {decreto.imagen?.alternativeText || 'Descargue la imagen del decreto de creación.'}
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
        )}
      </div>
    </div>
  );
};

export default DecretoCreacion;
