import { Link, NavLink } from 'react-router';
import type { SidebarSection } from '../Sidebar';
import { LibrosCategoryList } from '../Libros/LibrosCategoryNav';
import { useNavigationDrawer } from './useNavigationDrawer';
import { getNavSection, navConfig, type NavSection } from './navConfig';

type NavigationDrawerProps = {
  open: boolean;
  onClose: () => void;
  activeSection: SidebarSection;
  id?: string;
};

const itemClass = (active: boolean) =>
  `flex w-full items-center justify-between gap-3 px-4 py-3 border-l-4 transition-all font-medium ${
    active
      ? 'border-primary bg-slate-50 text-primary'
      : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-primary'
  }`;

const backButtonClass =
  'flex w-full items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-600 transition-colors hover:text-primary';

const backButtonRow = (onBack: () => void) => (
  <button type="button" onClick={onBack} className={backButtonClass}>
    <span className="material-symbols-outlined" aria-hidden="true">
      chevron_left
    </span>
    Volver a Secciones
  </button>
);

const sectionLabel = (label: string, active: boolean) => (
  <div className="border-y border-slate-100 px-4 py-3">
    <span
      className={`text-xs font-black uppercase tracking-[0.2em] ${active ? 'text-primary' : 'text-slate-500'}`}
    >
      {label}
    </span>
  </div>
);

const NavigationDrawer = ({
  open,
  onClose,
  activeSection,
  id,
}: NavigationDrawerProps) => {
  const {
    pathname,
    categories,
    selectedCategoryId,
    panelRef,
    level,
    isTopLevelActive,
    sectionLabelForHeader,
    goToTop,
    openAcademia,
    openNested,
    selectCategoryAndClose,
  } = useNavigationDrawer({ open, onClose, activeSection });

  if (!open) return null;

  const renderTopLevelEntry = (entry: NavSection) => {
    const active = isTopLevelActive(entry);

    if ('children' in entry) {
      return (
        <button
          type="button"
          onClick={openAcademia}
          className={itemClass(active)}
        >
          <span className="flex items-center gap-3 text-sm font-bold uppercase tracking-wider">
            {entry.label}
          </span>
          <span className="material-symbols-outlined" aria-hidden="true">
            chevron_right
          </span>
        </button>
      );
    }

    const leaf = getNavSection(entry.id);
    const hasDrillDown = leaf ? leaf.items.length > 0 : false;

    if (!hasDrillDown) {
      return (
        <NavLink
          to={entry.path}
          end={entry.path === '/'}
          onClick={onClose}
          className={itemClass(active)}
        >
          <span className="flex items-center gap-3 text-sm font-bold uppercase tracking-wider">
            {entry.label}
          </span>
        </NavLink>
      );
    }

    return (
      <button
        type="button"
        onClick={() => openNested(entry.id)}
        className={itemClass(active)}
      >
        <span className="flex items-center gap-3 text-sm font-bold uppercase tracking-wider">
          {entry.label}
        </span>
        <span className="material-symbols-outlined" aria-hidden="true">
          chevron_right
        </span>
      </button>
    );
  };

  const renderTopLevel = () => (
    <nav aria-label="Secciones" className="p-2">
      <ul className="space-y-1">
        {navConfig.map((entry) => (
          <li key={entry.id}>{renderTopLevelEntry(entry)}</li>
        ))}
      </ul>
    </nav>
  );

  const renderNested = (section: SidebarSection) => {
    const leaf = getNavSection(section);
    if (!leaf) return null;
    const isActiveSection = leaf.id === activeSection;

    return (
      <>
        {backButtonRow(goToTop)}
        {sectionLabel(leaf.label, isActiveSection)}
        {section === 'fondo-editorial' ? (
          <div className="py-2">
            <LibrosCategoryList
              categories={categories}
              selectedId={selectedCategoryId}
              onSelect={selectCategoryAndClose}
            />
          </div>
        ) : (
          <nav aria-label={leaf.label} className="p-2">
            <ul className="space-y-1">
              {leaf.items.map((item) => {
                const active = item.path === pathname;
                return (
                  <li key={item.label}>
                    <Link to={item.path} onClick={onClose} className={itemClass(active)}>
                      <span className="flex items-center gap-3">
                        <span className="material-symbols-outlined" aria-hidden="true">
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </>
    );
  };

  const renderAcademia = () => {
    const pregradoActive = activeSection === 'academia-pregrado';
    const postgradoActive = activeSection === 'academia-postgrado';
    const academiaActive = pregradoActive || postgradoActive;

    return (
      <>
        {backButtonRow(goToTop)}
        {sectionLabel('Academia', academiaActive)}
        <nav aria-label="Academia" className="p-2">
          <ul className="space-y-1">
            <li>
              <Link to="/academia" onClick={onClose} className={itemClass(pregradoActive)}>
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    school
                  </span>
                  <span>Pregrado</span>
                </span>
                <span className="material-symbols-outlined" aria-hidden="true">
                  chevron_right
                </span>
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={() => openNested('academia-postgrado')}
                className={itemClass(postgradoActive)}
              >
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    school
                  </span>
                  <span>Postgrado</span>
                </span>
                <span className="material-symbols-outlined" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </li>
          </ul>
        </nav>
      </>
    );
  };

  return (
    <div
      id={id}
      className="fixed inset-0 z-[60]"
      role="dialog"
      aria-modal="true"
      aria-label="Navegación"
    >
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        tabIndex={-1}
        className="absolute left-0 top-0 flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-xl transition-transform translate-x-0"
      >
        <div className="flex flex-shrink-0 items-center justify-between border-b border-slate-200 px-4 py-3">
          <span className="text-xs font-black uppercase tracking-widest text-slate-500">
            {sectionLabelForHeader}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="flex h-9 w-9 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-100 hover:text-primary"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {level.kind === 'top' && renderTopLevel()}
          {level.kind === 'academia' && renderAcademia()}
          {level.kind === 'nested' && renderNested(level.section)}
        </div>
      </div>
    </div>
  );
};

export default NavigationDrawer;