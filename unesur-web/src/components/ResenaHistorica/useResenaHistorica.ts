import { useEffect, useState } from 'react';
import {
  getResenasHistoricas,
  type ResenaHistorica as ResenaHistoricaData,
} from '../../lib/strapi';

type LoadState = 'loading' | 'error' | 'ready';

export function useResenaHistorica() {
  const [entries, setEntries] = useState<ResenaHistoricaData[]>([]);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const loadEntries = async () => {
      setLoadState('loading');
      try {
        const data = await getResenasHistoricas(controller.signal);
        setEntries(data);
        setLoadState('ready');
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setErrorMessage(
          error instanceof Error ? error.message : 'No se pudo cargar la reseña histórica.'
        );
        setLoadState('error');
      }
    };
    void loadEntries();
    return () => controller.abort();
  }, [reloadToken]);

  const retryLoad = () => setReloadToken((token) => token + 1);

  return { entries, loadState, errorMessage, retryLoad };
}
