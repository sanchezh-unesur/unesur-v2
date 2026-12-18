import type { ChangeEvent } from 'react';

interface LibrosToolbarInput {
  search: string;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
  totalResults: number;
  onNavigateUp?: () => void;
}

export function useLibrosToolbar({
  search,
  onSearchChange,
  onClearSearch,
  totalResults,
  onNavigateUp,
}: LibrosToolbarInput) {
  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  const focusSearchInput = () => {
    const el = document.getElementById('libros-search-input');
    el?.focus();
  };

  return {
    overviewActive: !search,
    searchActive: !!search,
    resultsLabel: `${totalResults} ${totalResults === 1 ? 'documento' : 'documentos'}`,
    handleClearSearch: onClearSearch,
    focusSearchInput,
    handleSearchChange,
    handleNavigateUp: onNavigateUp,
  };
}
