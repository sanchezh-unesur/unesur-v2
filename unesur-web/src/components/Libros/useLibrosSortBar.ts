import type { SortKey } from './types';

interface SortOption {
  key: SortKey;
  label: string;
}

const SORT_OPTIONS: SortOption[] = [
  { key: 'default', label: 'Predeterminado' },
  { key: 'name', label: 'Nombre' },
  { key: 'date', label: 'Fecha' },
  { key: 'hits', label: 'Hits' },
];

interface LibrosSortBarInput {
  value: SortKey;
  onChange: (key: SortKey) => void;
  totalDownloads: number;
}

export function useLibrosSortBar({ value, onChange, totalDownloads }: LibrosSortBarInput) {
  return {
    options: SORT_OPTIONS.map((option) => ({
      ...option,
      isActive: value === option.key,
    })),
    selectSort: (key: SortKey) => onChange(key),
    downloadsLabel: totalDownloads.toLocaleString('es-VE'),
  };
}
