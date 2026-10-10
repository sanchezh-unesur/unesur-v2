import { strapiMediaUrl, type Autoridad } from '../../lib/strapi';

interface AutoridadCardProps {
  authority: Autoridad;
}

// Initials fallback shown when the authority has no photo.
function getInitials(authority: Autoridad): string {
  const first = authority.nombre.trim().charAt(0);
  const last = authority.apellido.trim().charAt(0);
  return `${first}${last}`.toUpperCase() || 'UN';
}

// Plain-text biography preview; collapses runs of whitespace.
function getBiographyPreview(biography?: string): string {
  if (!biography) return '';
  return biography.replace(/\s+/g, ' ').trim();
}

const AutoridadCard = ({ authority }: AutoridadCardProps) => {
  const fullName = `${authority.nombre} ${authority.apellido}`.trim();
  const photoUrl = authority.foto ? strapiMediaUrl(authority.foto.url) : '';
  const biography = getBiographyPreview(authority.biografia);

  return (
    <article className="bg-white dark:bg-slate-900 p-8 border border-slate-200 dark:border-slate-700 shadow-sm geometric-accent flex flex-col">
      <div className="flex items-start gap-5 mb-6">
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={authority.foto?.alternativeText || fullName}
            className="h-24 w-24 object-cover border-2 border-primary flex-shrink-0"
            loading="lazy"
          />
        ) : (
          <div
            aria-hidden="true"
            className="h-24 w-24 flex items-center justify-center bg-primary/10 text-primary text-3xl font-black flex-shrink-0"
          >
            {getInitials(authority)}
          </div>
        )}
        <div className="min-w-0">
          <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight leading-tight">
            {fullName}
          </h3>
          <span className="inline-block mt-2 px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
            {authority.cargo}
          </span>
          {authority.dependencia && (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
              {authority.dependencia}
            </p>
          )}
        </div>
      </div>

      {biography && (
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium mb-6 line-clamp-4">
          {biography}
        </p>
      )}

      <dl className="mt-auto space-y-3 border-t border-slate-100 dark:border-slate-700 pt-5">
        {authority.email && (
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined p-2 bg-primary/10 text-primary text-sm">
              mail
            </span>
            <div className="min-w-0">
              <dt className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                Correo electrónico
              </dt>
              <dd className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate">
                {authority.email}
              </dd>
            </div>
          </div>
        )}
        {authority.telefono && (
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined p-2 bg-primary/10 text-primary text-sm">
              call
            </span>
            <div className="min-w-0">
              <dt className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                Teléfono
              </dt>
              <dd className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {authority.telefono}
              </dd>
            </div>
          </div>
        )}
        {authority.cargoGaceta && (
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined p-2 bg-primary/10 text-primary text-sm">
              badge
            </span>
            <div className="min-w-0">
              <dt className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                Designación segun Gaceta oficial
              </dt>
              <dd className="text-xs font-bold text-slate-700 dark:text-slate-200">
                N° {authority.cargoGaceta}
              </dd>
            </div>
          </div>
        )}
        {(authority.fechaInicio || authority.fechaFin) && (
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined p-2 bg-primary/10 text-primary text-sm">
              event
            </span>
            <div className="min-w-0">
              <dt className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                De fecha
              </dt>
              <dd className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {authority.fechaInicio || '—'}
                {authority.fechaFin ? ` — ${authority.fechaFin}` : ''}
              </dd>
            </div>
          </div>
        )}
      </dl>
    </article>
  );
};

export default AutoridadCard;
