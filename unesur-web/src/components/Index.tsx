import { NavLink, Outlet, useLocation } from 'react-router';
import { useState, useRef, useEffect } from 'react';
import Sidebar from './Sidebar';
import ContactoFooter from './Universidad/ContactoFooter';
import { LibrosFilterProvider } from './Libros/librosFilterContext';
import NavigationDrawer from './navigation/NavigationDrawer';
import { getActiveSection, navConfig, type NavSection, type NavSectionGroup } from './navigation/navConfig';

const isNavSectionGroup = (section: NavSection): section is NavSectionGroup =>
  'children' in section;

const Index = () => {
  const { pathname } = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const academiaSection = navConfig.find(isNavSectionGroup);
  const isAcademiaActive =
    academiaSection?.children.some((child) => 'path' in child && pathname === child.path) ?? false;

  const activeSection = getActiveSection(pathname);

  return (
    <LibrosFilterProvider>
      <div className="flex h-screen flex-col overflow-hidden">
      {/* Horizontal Menu - Top */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 h-16 flex items-center px-6">
        <div className="flex items-center gap-8">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={drawerOpen}
            aria-controls="navigation-drawer"
            className="md:hidden p-2 -ml-2 text-slate-600 hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              menu
            </span>
          </button>
          <div className="flex items-center gap-3">
            <img
              alt="Logo UNESUR"
              className="h-10 w-auto"
              src="data:image/png;base64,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"
            />
            <div>
              <h1 className="text-xl font-black tracking-tighter text-primary leading-none">UNESURWEB</h1>

            </div>
          </div>
          <nav className="hidden md:flex items-center gap-1 ml-8">
            {navConfig.map((entry) =>
              'path' in entry ? (
                <NavLink
                  key={entry.id}
                  to={entry.path}
                  end={entry.path === '/'}
                  className={({ isActive }) =>
                    `px-4 py-2 text-sm font-bold uppercase tracking-wider transition-all ${isActive
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-slate-600 border-b-2 border-transparent hover:text-primary hover:border-primary/50'
                    }`
                  }
                >
                  {entry.label}
                </NavLink>
              ) : (
                <div key={entry.id} className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className={`px-4 py-2 text-sm font-bold uppercase tracking-wider transition-all border-b-2 ${isAcademiaActive || dropdownOpen
                        ? 'text-primary border-primary'
                        : 'text-slate-600 border-transparent hover:text-primary hover:border-primary/50'
                      }`}
                  >
                    {entry.label}
                  </button>
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 mt-0 bg-white border border-slate-200 shadow-lg rounded min-w-[180px] py-1">
                      {entry.children.map((child) =>
                        'path' in child ? (
                          <NavLink
                            key={child.label}
                            to={child.path}
                            end
                            onClick={() => setDropdownOpen(false)}
                            className={({ isActive }) =>
                              `block px-4 py-2 text-sm font-bold uppercase tracking-wider transition-all ${isActive
                                ? 'text-primary bg-slate-50'
                                : 'text-slate-600 hover:text-primary hover:bg-slate-50'
                              }`
                            }
                          >
                            {child.label}
                          </NavLink>
                        ) : null
                      )}
                    </div>
                  )}
                </div>
              )
            )}
          </nav>
        </div>
      </div>

      <div className="flex flex-1 min-h-0" style={{ marginTop: '64px' }}>
        <Sidebar section={activeSection} />

        {/* Main Content Area: the only scroll container, content then footer */}
        <main className="flex-1 min-w-0 min-h-0 overflow-y-auto relative">
          <div className="min-h-full flex flex-col">
            <div className="flex-1 flex flex-col">
              <Outlet />
            </div>
            <ContactoFooter />
          </div>
        </main>
      </div>

      <NavigationDrawer
          id="navigation-drawer"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          activeSection={activeSection}
        />
      </div>
    </LibrosFilterProvider>
  );
};

export default Index;