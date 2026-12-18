import { useCallback, useMemo, useState } from 'react';
import type { BookCategory } from './types';
import { SAMPLE_CATEGORIES } from './sampleData';

export interface LibrosFilterContextValue {
  categories: BookCategory[];
  selectedCategoryId: string;
  selectCategory: (id: string) => void;
}

export function useLibrosFilterProvider(
  categories: BookCategory[] = SAMPLE_CATEGORIES
): LibrosFilterContextValue {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('libros');

  const selectCategory = useCallback((id: string) => {
    setSelectedCategoryId(id);
  }, []);

  return useMemo(
    () => ({ categories, selectedCategoryId, selectCategory }),
    [categories, selectedCategoryId, selectCategory]
  );
}
