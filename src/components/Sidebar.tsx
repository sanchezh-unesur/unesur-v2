import { Link } from 'react-router';
import { LibrosCategoryList } from './Libros/LibrosCategoryNav';
import { useLibrosFilter } from './Libros/librosFilterContext';

export type SidebarSection =
  | 'universidad'
  | 'academia-pregrado'
  | 'academia-postgrado'
  | 'investigacion'
  | 'extension'
  | 'fondo-editorial'
  | 'campus-virtual';

type SidebarItem = {
  label: string;
  icon: string;
  path: string;
};

type SidebarProps = {
  section: SidebarSection;
};

const pregradoItems: SidebarItem[] = [
  { label: 'Oferta Académica', icon: 'school', path: '/academia' },
];

const postgradoItems: SidebarItem[] = [
  { label: 'Creación Intelectual', icon: 'lightbulb', path: '/postgrado/creacion-intelectual' },
  { label: 'Oferta Académica', icon: 'school', path: '/postgrado/oferta-academica' },
  { label: 'Curso no Conducente', icon: 'menu_book', path: '/postgrado/curso-no-conducente' },
  { label: 'Centro de Investigación', icon: 'science', path: '/postgrado/centro-investigacion' },
  { label: 'Ediciones y Publicaciones', icon: 'edit_document', path: '/postgrado/ediciones-publicaciones' },
  { label: 'Jardín Botánico', icon: 'yard', path: '/postgrado/jardin-botanico' },
];

const sidebarItems: Record<SidebarSection, SidebarItem[]> = {
  universidad: [],
  'academia-pregrado': pregradoItems,
  'academia-postgrado': postgradoItems,
  investigacion: [],
  extension: [],
  'fondo-editorial': [],
  'campus-virtual': [],
};

const Sidebar = ({ section }: SidebarProps) => {
  const items = sidebarItems[section] ?? [];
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
