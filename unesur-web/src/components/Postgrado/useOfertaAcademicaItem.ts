import { useState } from 'react';

export function useOfertaAcademicaItem(id: string) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggle = () => {
    setExpanded((prev) => (prev === id ? null : id));
  };

  return {
    isExpanded: expanded === id,
    toggle,
  };
}
