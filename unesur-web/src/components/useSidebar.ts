import { useLibrosFilter } from './Libros/librosFilterContext';
import { getNavSection } from './navigation/navConfig';
import type { SidebarSection } from './Sidebar';

export function useSidebar(section: SidebarSection) {
  const items = getNavSection(section)?.items ?? [];
  const { categories, selectedCategoryId, selectCategory } = useLibrosFilter();

  return {
    items,
    categories,
    selectedCategoryId,
    selectCategory,
    isFondoEditorial: section === 'fondo-editorial',
  };
}
