import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { BookCategory } from './types';
import { SAMPLE_CATEGORIES } from './sampleData';

interface LibrosFilterContextValue {
  categories: BookCategory[];
  selectedCategoryId: string;
  selectCategory: (id: string) => void;
}

const LibrosFilterContext = createContext<LibrosFilterContextValue | null>(null);

interface LibrosFilterProviderProps {
  children: ReactNode;
  categories?: BookCategory[];
}

export function LibrosFilterProvider({ children, categories = SAMPLE_CATEGORIES }: LibrosFilterProviderProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('libros');

  const selectCategory = useCallback((id: string) => {
    setSelectedCategoryId(id);
  }, []);

  const value = useMemo(
    () => ({ categories, selectedCategoryId, selectCategory }),
    [categories, selectedCategoryId, selectCategory]
  );

  return <LibrosFilterContext.Provider value={value}>{children}</LibrosFilterContext.Provider>;
}

export function useLibrosFilter() {
  const ctx = useContext(LibrosFilterContext);
  if (!ctx) throw new Error('useLibrosFilter must be used within LibrosFilterProvider');
  return ctx;
}
