import { useEffect, useState } from 'react';
import { getAutoridades, type Autoridad } from '../../lib/strapi';

type LoadState = 'loading' | 'error' | 'ready';

export function useAutoridades() {
  const [authorities, setAuthorities] = useState<Autoridad[]>([]);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const loadAuthorities = async () => {
      setLoadState('loading');
      try {
        const data = await getAutoridades(controller.signal);
        setAuthorities(data);
        setLoadState('ready');
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setErrorMessage(
          error instanceof Error ? error.message : 'No se pudieron cargar las autoridades.'
        );
        setLoadState('error');
      }
    };
    void loadAuthorities();
    return () => controller.abort();
  }, [reloadToken]);

  const retryLoad = () => setReloadToken((token) => token + 1);

  return { authorities, loadState, errorMessage, retryLoad };
}
