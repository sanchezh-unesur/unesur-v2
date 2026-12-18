import { useEffect, useState } from 'react';
import { getContacto, type Contacto as ContactoData } from '../../lib/strapi';
import type { SocialBrand } from './SocialIcon';
import type { LoadState } from './StateCard';

export interface ContactoSocialItem {
  brand: SocialBrand;
  label: string;
  value: string;
  isLink: boolean;
}

// Only absolute http(s) values render as links; handles and plain text stay text.
const isUrl = (value: string): boolean => /^https?:\/\/\S+$/i.test(value);

// Contact footer logic: independent fetch/state plus the social network list.
// Handles stay plain text; only values that already are absolute URLs become links.
export function useContactoFooter() {
  const [contacto, setContacto] = useState<ContactoData | null>(null);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      setLoadState('loading');
      try {
        const data = await getContacto(controller.signal);
        setContacto(data);
        setLoadState('ready');
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'No se pudo cargar la información de contacto.'
        );
        setLoadState('error');
      }
    };
    void load();
    return () => controller.abort();
  }, [reloadToken]);

  const retry = () => setReloadToken((token) => token + 1);

  // Typed literal first: contextual typing keeps `brand` as SocialBrand
  // instead of widening it to string.
  const socialLinks: ReadonlyArray<{ brand: SocialBrand; label: string; value?: string }> = [
    { brand: 'instagram', label: 'Instagram', value: contacto?.instagram },
    { brand: 'facebook', label: 'Facebook', value: contacto?.facebook },
    { brand: 'youtube', label: 'YouTube', value: contacto?.youtube },
  ];
  const socials: ContactoSocialItem[] = contacto
    ? socialLinks
        .filter((social): social is { brand: SocialBrand; label: string; value: string } =>
          Boolean(social.value)
        )
        .map((social) => ({
          ...social,
          isLink: isUrl(social.value),
        }))
    : [];

  return { contacto, loadState, errorMessage, retry, socials };
}
