import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, NavLink } from 'react-router';
import type { SidebarSection } from '../Sidebar';
import { LibrosCategoryList } from '../Libros/LibrosCategoryNav';
import { useLibrosFilter } from '../Libros/librosFilterContext';
import { getNavSection, hasNestedContent, navConfig, type NavSection } from './navConfig';

type DrawerLevel =
  | { kind: 'top' }
  | { kind: 'nested'; section: SidebarSection }
  | { kind: 'academia' };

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
  const { pathname } = useLocation();
  const { categories, selectedCategoryId, selectCategory } = useLibrosFilter();
  const panelRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const [level, setLevel] = useState<DrawerLevel>({ kind: 'top' });

  useEffect(() => {
    if (!open) return;
    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setLevel(hasNestedContent(activeSection) ? { kind: 'nested', section: activeSection } : { kind: 'top' });
    panelRef.current?.focus();
  }, [open, activeSection]);

  useEffect(() => {
    if (open) return;
    setLevel({ kind: 'top' });
    previouslyFocusedRef.current?.focus();
    previouslyFocusedRef.current = null;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  const isTopLevelActive = (entry: NavSection): boolean => {
    if ('children' in entry) {
      return activeSection === 'academia-pregrado' || activeSection === 'academia-postgrado';
    }
    return entry.id === activeSection;
  };

  const renderTopLevelEntry = (entry: NavSection) => {
    const active = isTopLevelActive(entry);

    if ('children' in entry) {
      return (
        <button
          type="button"
          onClick={() => setLevel({ kind: 'academia' })}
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
        onClick={() => setLevel({ kind: 'nested', section: entry.id })}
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
        {backButtonRow(() => setLevel({ kind: 'top' }))}
        {sectionLabel(leaf.label, isActiveSection)}
        {section === 'fondo-editorial' ? (
          <div className="py-2">
            <LibrosCategoryList
              categories={categories}
              selectedId={selectedCategoryId}
              onSelect={(id) => {
                selectCategory(id);
                onClose();
              }}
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
        {backButtonRow(() => setLevel({ kind: 'top' }))}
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
                onClick={() => setLevel({ kind: 'nested', section: 'academia-postgrado' })}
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

  const sectionLabelForHeader =
    level.kind === 'top' ? 'Secciones' : level.kind === 'academia' ? 'Academia' : getNavSection(level.section)?.label ?? '';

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