import { createContext, useContext, type ReactNode } from 'react';
import { useLibrosFilterProvider, type LibrosFilterContextValue } from './useLibrosFilterProvider';

const LibrosFilterContext = createContext<LibrosFilterContextValue | null>(null);

interface LibrosFilterProviderProps {
  children: ReactNode;
  categories?: LibrosFilterContextValue['categories'];
}

export function LibrosFilterProvider({ children, categories }: LibrosFilterProviderProps) {
  const value = useLibrosFilterProvider(categories);
  return <LibrosFilterContext.Provider value={value}>{children}</LibrosFilterContext.Provider>;
}

export function useLibrosFilter() {
  const ctx = useContext(LibrosFilterContext);
  if (!ctx) throw new Error('useLibrosFilter must be used within LibrosFilterProvider');
  return ctx;
}
