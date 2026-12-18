import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import type { SidebarSection } from '../Sidebar';
import { useLibrosFilter } from '../Libros/librosFilterContext';
import {
  getNavSection,
  hasNestedContent,
  type NavSection,
} from './navConfig';

export type DrawerLevel =
  | { kind: 'top' }
  | { kind: 'nested'; section: SidebarSection }
  | { kind: 'academia' };

interface UseNavigationDrawerInput {
  open: boolean;
  onClose: () => void;
  activeSection: SidebarSection;
}

export function useNavigationDrawer({
  open,
  onClose,
  activeSection,
}: UseNavigationDrawerInput) {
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

  const isTopLevelActive = (entry: NavSection): boolean => {
    if ('children' in entry) {
      return activeSection === 'academia-pregrado' || activeSection === 'academia-postgrado';
    }
    return entry.id === activeSection;
  };

  const sectionLabelForHeader =
    level.kind === 'top'
      ? 'Secciones'
      : level.kind === 'academia'
        ? 'Academia'
        : getNavSection(level.section)?.label ?? '';

  return {
    pathname,
    categories,
    selectedCategoryId,
    panelRef,
    level,
    isTopLevelActive,
    sectionLabelForHeader,
    goToTop: () => setLevel({ kind: 'top' }),
    openAcademia: () => setLevel({ kind: 'academia' }),
    openNested: (section: SidebarSection) => setLevel({ kind: 'nested', section }),
    selectCategoryAndClose: (id: string) => {
      selectCategory(id);
      onClose();
    },
  };
}
