import { useParams } from 'react-router';
import { programasPostgrado } from '../../data/programasPostgrado';

export function useProgramaDetalle() {
  const { id } = useParams<{ id: string }>();
  const programa = programasPostgrado.find((p) => p.id === id);

  return { id, programa };
}
