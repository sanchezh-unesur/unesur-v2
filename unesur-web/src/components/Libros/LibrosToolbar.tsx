import { useLibrosToolbar } from './useLibrosToolbar';

interface LibrosToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
  totalResults: number;
  onNavigateUp?: () => void;
}

const IconButton = ({
  label,
  icon,
  onClick,
  active,
}: {
  label: string;
  icon: string;
  onClick: () => void;
  active?: boolean;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    title={label}
    className={`h-11 w-11 flex items-center justify-center border-2 transition-all ${
      active
        ? 'bg-primary text-white border-primary'
        : 'bg-white text-slate-600 border-slate-200 hover:border-primary hover:text-primary'
    }`}
  >
    <span className="material-symbols-outlined text-xl" aria-hidden="true">
      {icon}
    </span>
  </button>
);

const LibrosToolbar = (props: LibrosToolbarProps) => {
  const {
    overviewActive,
    searchActive,
    resultsLabel,
    handleClearSearch,
    focusSearchInput,
    handleSearchChange,
    handleNavigateUp,
  } = useLibrosToolbar(props);

  return (
    <section aria-label="Acciones de listado" className="bg-white border border-slate-200 p-4 md:p-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <IconButton
              label="Visión general"
              icon="view_module"
              onClick={handleClearSearch}
              active={overviewActive}
            />
            <IconButton
              label="Buscar"
              icon="search"
              onClick={focusSearchInput}
              active={searchActive}
            />
            {handleNavigateUp && (
              <IconButton label="Subir nivel" icon="arrow_upward" onClick={handleNavigateUp} />
            )}
          </div>
          <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">
            {resultsLabel}
          </p>
        </div>

        <div className="relative max-w-2xl">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true">
            search
          </span>
          <input
            id="libros-search-input"
            type="text"
            value={props.search}
            onChange={handleSearchChange}
            placeholder="Buscar por título, autor o categoría..."
            className="w-full pl-12 pr-4 py-3 bg-slate-100 border-2 border-slate-200 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/40 outline-none transition-all"
          />
        </div>
      </div>
    </section>
  );
};

export default LibrosToolbar;
