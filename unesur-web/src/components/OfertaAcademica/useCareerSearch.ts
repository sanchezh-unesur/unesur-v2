import type { ChangeEvent } from 'react';

interface CareerSearchInput {
  onChange: (value: string) => void;
  totalResults: number;
}

export function useCareerSearch({ onChange, totalResults }: CareerSearchInput) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return {
    handleChange,
    resultsLabel: `${totalResults} ${totalResults === 1 ? 'carrera encontrada' : 'carreras encontradas'}`,
  };
}
