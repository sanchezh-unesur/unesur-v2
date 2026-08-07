interface LibrosHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

const LibrosHeader = ({ title, subtitle, breadcrumbs = [] }: LibrosHeaderProps) => {
  return (
    <header className="bg-primary border-b-2 border-secondary px-8 py-10">
      <div className="max-w-7xl mx-auto w-full">
        {breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-2 text-[10px] font-black text-white/60 uppercase tracking-wider mb-4" aria-label="Ruta de navegación">
            {breadcrumbs.map((crumb, i) => {
              const isLast = i === breadcrumbs.length - 1;
              return (
                <span key={`${crumb.label}-${i}`} className="flex items-center gap-2">
                  {crumb.href && !isLast ? (
                    <a href={crumb.href} className="hover:text-white transition-colors">
                      {crumb.label}
                    </a>
                  ) : (
                    <span className={isLast ? 'text-white' : 'text-white/60'}>{crumb.label}</span>
                  )}
                  {!isLast && <span className="text-white/40">/</span>}
                </span>
              );
            })}
          </nav>
        )}
        <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">{title}</h1>
        {subtitle && (
          <p className="text-white/70 font-medium mt-2 max-w-2xl">{subtitle}</p>
        )}
      </div>
    </header>
  );
};

export default LibrosHeader;
