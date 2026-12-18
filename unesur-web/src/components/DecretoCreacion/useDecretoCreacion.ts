import { useEffect, useState } from 'react';
import {
  getDecretoCreacion,
  strapiMediaUrl,
  type DecretoCreacion as DecretoCreacionData,
} from '../../lib/strapi';

type LoadState = 'loading' | 'error' | 'ready';

// Format a Strapi date-only value (YYYY-MM-DD) for Venezuelan readers.
const formatFecha = (value?: string): string => {
  if (!value) return '';
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString('es-VE');
};

const isImageUrl = (url: string): boolean =>
  /\.(png|jpe?g|gif|webp|svg|bmp|avif)(\?.*)?$/i.test(url);

export function useDecretoCreacion() {
  const [decreto, setDecreto] = useState<DecretoCreacionData | null>(null);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const loadDecreto = async () => {
      setLoadState('loading');
      try {
        const data = await getDecretoCreacion(controller.signal);
        setDecreto(data);
        setLoadState('ready');
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setErrorMessage(
          error instanceof Error ? error.message : 'No se pudo cargar el decreto de creación.'
        );
        setLoadState('error');
      }
    };
    void loadDecreto();
    return () => controller.abort();
  }, [reloadToken]);

  const retryLoad = () => setReloadToken((token) => token + 1);

  const imageUrl = decreto?.imagen ? strapiMediaUrl(decreto.imagen.url) : '';
  const showImage = Boolean(imageUrl && isImageUrl(decreto?.imagen?.url ?? ''));
  const showDownload = Boolean(imageUrl && !showImage);
  const fecha = formatFecha(decreto?.fechaPublicacion);

  return {
    decreto,
    loadState,
    errorMessage,
    retryLoad,
    imageUrl,
    showImage,
    showDownload,
    fecha,
  };
}
