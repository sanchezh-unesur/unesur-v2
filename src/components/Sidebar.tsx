import { Link } from 'react-router';

type SidebarProps = {
  variant: 'pregrado' | 'postgrado';
};

const pregradoItems = [
  { label: 'Oferta Académica', icon: 'school', path: '/academia' },
];

const postgradoItems = [
  { label: 'Creación Intelectual', icon: 'lightbulb', path: '/postgrado/creacion-intelectual' },
  { label: 'Oferta Académica', icon: 'school', path: '/postgrado/oferta-academica' },
  { label: 'Curso no Conducente', icon: 'menu_book', path: '/postgrado/curso-no-conducente' },
  { label: 'Centro de Investigación', icon: 'science', path: '/postgrado/centro-investigacion' },
  { label: 'Ediciones y Publicaciones', icon: 'edit_document', path: '/postgrado/ediciones-publicaciones' },
  { label: 'Jardín Botánico', icon: 'yard', path: '/postgrado/jardin-botanico' },
];

const Sidebar = ({ variant }: SidebarProps) => {
  const items = variant === 'pregrado' ? pregradoItems : postgradoItems;

  return (
    <aside
      aria-label="Navegación principal"
      className="w-72 flex-shrink-0 border-r border-slate-200 bg-white hidden md:flex flex-col z-20"
      style={{ marginTop: '64px' }}
    >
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
    </aside>
  );
};

export default Sidebar;
