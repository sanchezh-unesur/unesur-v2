import { useCareerSearch } from './useCareerSearch';

interface CareerSearchProps {
  value: string;
  onChange: (value: string) => void;
  totalResults: number;
}

const CareerSearch = ({ value, onChange, totalResults }: CareerSearchProps) => {
  const { handleChange, resultsLabel } = useCareerSearch({ onChange, totalResults });

  return (
    <div className="mb-8">
      <div className="bg-white   border border-slate-200  p-6 md:p-8">
        <label className="text-xs font-black text-slate-500  uppercase tracking-widest mb-3 block">
          Busca por los datos de la carrera
        </label>
        <div className="relative max-w-xl">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            search
          </span>
          <input
            type="text"
            value={value}
            onChange={handleChange}
            placeholder="Buscar..."
            className="w-full pl-12 pr-4 py-3 bg-slate-100  border border-slate-200  text-sm font-medium text-slate-900   placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/40 outline-none transition-all"
          />
        </div>
      </div>
      <p className="text-xs text-slate-500 font-bold mt-3 uppercase tracking-wider">
        {resultsLabel}
      </p>
    </div>
  );
};

export default CareerSearch;
