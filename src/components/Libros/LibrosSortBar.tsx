import { SortKey } from './types';

interface SortOption {
  key: SortKey;
  label: string;
}

interface LibrosSortBarProps {
  value: SortKey;
  onChange: (key: SortKey) => void;
  totalDownloads: number;
  className?: string;
}

const SORT_OPTIONS: SortOption[] = [
  { key: 'default', label: 'Predeterminado' },
  { key: 'name', label: 'Nombre' },
  { key: 'date', label: 'Fecha' },
  { key: 'hits', label: 'Hits' },
];

const LibrosSortBar = ({ value, onChange, totalDownloads, className = '' }: LibrosSortBarProps) => {
  return (
    <div className={`flex flex-wrap items-center justify-between gap-4 py-2 ${className}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mr-2">
          Ordenar por:
        </span>
        {SORT_OPTIONS.map((opt) => {
          const isActive = value === opt.key;
          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => onChange(opt.key)}
              className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] border-b-2 transition-all ${
                isActive
                  ? 'text-primary border-primary'
                  : 'text-slate-500 border-transparent hover:text-primary hover:border-primary/40'
              }`}
              aria-pressed={isActive}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
      <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
        <span className="material-symbols-outlined text-base text-primary" aria-hidden="true">
          download
        </span>
        <span>
          descargas: <span className="text-primary">{totalDownloads.toLocaleString('es-VE')}</span>
        </span>
      </div>
    </div>
  );
};

export default LibrosSortBar;
