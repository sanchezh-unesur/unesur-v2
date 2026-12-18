import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import {
  getResenaHistorica,
  strapiMediaUrl,
  type ResenaHistorica as ResenaHistoricaData,
} from '../../lib/strapi';

type LoadState = 'loading' | 'error' | 'ready';

const isImageUrl = (url: string): boolean =>
  /\.(png|jpe?g|gif|webp|svg|bmp|avif)(\?.*)?$/i.test(url);

export function useResenaDetalle() {
  const { slug } = useParams<{ slug: string }>();
  const [entry, setEntry] = useState<ResenaHistoricaData | null>(null);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    if (!slug) {
      setLoadState('ready');
      return;
    }
    const controller = new AbortController();
    const loadEntry = async () => {
      setLoadState('loading');
      try {
        const data = await getResenaHistorica(slug, controller.signal);
        setEntry(data);
        setLoadState('ready');
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setErrorMessage(
          error instanceof Error ? error.message : 'No se pudo cargar la reseña histórica.'
        );
        setLoadState('error');
      }
    };
    void loadEntry();
    return () => controller.abort();
  }, [slug, reloadToken]);

  const retryLoad = () => setReloadToken((token) => token + 1);

  const imageUrl = entry?.imagen ? strapiMediaUrl(entry.imagen.url) : '';
  const showImage = Boolean(imageUrl && isImageUrl(entry?.imagen?.url ?? ''));
  const showDownload = Boolean(imageUrl && !showImage);

  return {
    entry,
    loadState,
    errorMessage,
    retryLoad,
    imageUrl,
    showImage,
    showDownload,
  };
}
