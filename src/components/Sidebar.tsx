import { Link } from 'react-router';
import { LibrosCategoryList } from './Libros/LibrosCategoryNav';
import { useLibrosFilter } from './Libros/librosFilterContext';
import { getNavSection } from './navigation/navConfig';

export type SidebarSection =
  | 'universidad'
  | 'academia-pregrado'
  | 'academia-postgrado'
  | 'investigacion'
  | 'extension'
  | 'fondo-editorial'
  | 'campus-virtual';

type SidebarProps = {
  section: SidebarSection;
};

const Sidebar = ({ section }: SidebarProps) => {
  const items = getNavSection(section)?.items ?? [];
  const { categories, selectedCategoryId, selectCategory } = useLibrosFilter();

  return (
    <aside
      aria-label="Navegación principal"
      className="w-72 flex-shrink-0 border-r border-slate-200 bg-white hidden md:flex flex-col z-20"
      style={{ marginTop: '64px' }}
    >
      {section === 'fondo-editorial' ? (
        <div className="flex-1 px-4 mt-4 overflow-y-auto">
          <LibrosCategoryList categories={categories} selectedId={selectedCategoryId} onSelect={selectCategory} />
        </div>
      ) : (
        <nav className="flex-1 px-4 mt-4 space-y-1">
          {items.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className="flex items-center gap-3 px-4 py-3 border-l-4 border-transparent text-slate-600 hover:bg-slate-50 hover:text-primary transition-all font-medium"
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      )}
    </aside>
  );
};

export default Sidebar;