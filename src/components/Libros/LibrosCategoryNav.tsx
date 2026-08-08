import { BookCategory } from './types';

interface LibrosCategoryNavProps {
  categories: BookCategory[];
  selectedId?: string;
  onSelect: (id: string) => void;
  className?: string;
}

const CategoryItem = ({
  category,
  selectedId,
  onSelect,
  depth = 0,
}: {
  category: BookCategory;
  selectedId?: string;
  onSelect: (id: string) => void;
  depth?: number;
}) => {
  const isActive = selectedId === category.id;
  const paddingLeft = depth === 0 ? 'pl-4' : depth === 1 ? 'pl-8' : 'pl-12';

  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(category.id)}
        aria-current={isActive ? 'page' : undefined}
        className={`w-full flex items-center justify-between gap-3 py-2.5 pr-4 ${paddingLeft} border-l-4 text-left transition-all ${
          isActive
            ? 'border-primary bg-primary/5 text-primary font-black'
            : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-primary font-medium'
        }`}
      >
        <span className="flex items-center gap-2 text-sm uppercase tracking-tight">
          {depth > 0 && (
            <span className="material-symbols-outlined text-base text-slate-300" aria-hidden="true">
              subdirectory_arrow_right
            </span>
          )}
          {category.name}
        </span>
        {typeof category.count === 'number' && (
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            {category.count}
          </span>
        )}
      </button>
      {category.children && category.children.length > 0 && (
        <ul>
          {category.children.map((child) => (
            <CategoryItem
              key={child.id}
              category={child}
              selectedId={selectedId}
              onSelect={onSelect}
              depth={depth + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

interface LibrosCategoryListProps {
  categories: BookCategory[];
  selectedId?: string;
  onSelect: (id: string) => void;
}

export function LibrosCategoryList({ categories, selectedId, onSelect }: LibrosCategoryListProps) {
  return (
    <>
      <div className="px-4 py-4 border-b border-slate-200">
        <h2 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
          <span className="w-5 h-0.5 bg-primary" aria-hidden="true" />
          Categorías
        </h2>
      </div>
      <ul>
        {categories.map((cat) => (
          <CategoryItem
            key={cat.id}
            category={cat}
            selectedId={selectedId}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </>
  );
}

const LibrosCategoryNav = ({ categories, selectedId, onSelect, className = '' }: LibrosCategoryNavProps) => {
  return (
    <aside aria-label="Categorías de libros" className={`bg-white border border-slate-200 ${className}`}>
      <LibrosCategoryList categories={categories} selectedId={selectedId} onSelect={onSelect} />
    </aside>
  );
};

export default LibrosCategoryNav;
