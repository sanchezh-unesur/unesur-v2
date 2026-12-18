import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { getContacto, type Contacto as ContactoData } from '../../lib/strapi';
import SectionHeading from './SectionHeading';
import SocialIcon, { type SocialBrand } from './SocialIcon';
import StateCard, { type LoadState } from './StateCard';
import { LABEL_CLASSES } from './sectionStyles';

// Only absolute http(s) values render as links; handles and plain text stay text.
const isUrl = (value: string): boolean => /^https?:\/\/\S+$/i.test(value);

interface ContactItemProps {
  icon?: string;
  brand?: SocialBrand;
  label: string;
  children: ReactNode;
}

// `brand` renders the network's own mark as monochrome SVG; `icon` falls back
// to Material Symbols for the non-brand rows (addresses, phones, email).
const ContactItem = ({ icon, brand, label, children }: ContactItemProps) => (
  <div className="flex items-start gap-4">
    {brand ? (
      <SocialIcon brand={brand} className="w-6 h-6 shrink-0 text-primary mt-0.5" />
    ) : (
      <span
        className="material-symbols-outlined text-primary text-2xl mt-0.5"
        aria-hidden="true"
      >
        {icon}
      </span>
    )}
    <div>
      <p className={`${LABEL_CLASSES} mb-1`}>{label}</p>
      <div className="text-slate-600 dark:text-slate-300 text-sm md:text-base font-medium leading-relaxed">
        {children}
      </div>
    </div>
  </div>
);

// Contact footer: independent fetch/state at the page-layout level. Handles
// render as plain text; only values that already are absolute URLs render as
// links (no URL guessing).
const ContactoFooter = () => {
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
  const socials = contacto ? socialLinks.filter((social) => Boolean(social.value)) : [];

  return (
    <footer className="border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
      <div className="p-6 md:p-10 max-w-5xl mx-auto w-full">
        <SectionHeading icon="call">Contacto</SectionHeading>

        {loadState === 'loading' && (
          <StateCard
            tone="loading"
            icon="progress_activity"
            title="Cargando contacto"
            description="Obteniendo la información de contacto. Un momento, por favor."
            badge="Cargando"
          />
        )}

        {loadState === 'error' && (
          <StateCard
            tone="error"
            icon="error"
            title="No se pudo cargar la información"
            description={errorMessage}
            badge="Error"
            onRetry={retry}
          />
        )}

        {loadState === 'ready' && !contacto && (
          <StateCard
            tone="empty"
            icon="call"
            title="Contacto no disponible"
            description="La información de contacto aún no se encuentra publicada. Vuelva a intentarlo más tarde."
            badge="Próximamente"
          />
        )}

        {loadState === 'ready' && contacto && (
          <div className="space-y-8">
            {(contacto.direccionPrincipal || contacto.direccionRectorado) && (
              <div className="space-y-5">
                {contacto.direccionPrincipal && (
                  <ContactItem icon="place" label="Dirección principal">
                    {contacto.direccionPrincipal}
                  </ContactItem>
                )}
                {contacto.direccionRectorado && (
                  <ContactItem icon="account_balance" label="Rectorado">
                    {contacto.direccionRectorado}
                  </ContactItem>
                )}
              </div>
            )}

            {contacto.telefonos.length > 0 && (
              <ContactItem icon="call" label="Teléfonos">
                <ul className="space-y-1">
                  {contacto.telefonos.map((telefono) => (
                    <li key={telefono}>{telefono}</li>
                  ))}
                </ul>
              </ContactItem>
            )}

            {contacto.email && (
              <ContactItem icon="mail" label="Correo electrónico">
                <a
                  href={`mailto:${contacto.email}`}
                  className="text-primary underline underline-offset-2 hover:text-primary/80 font-semibold"
                >
                  {contacto.email}
                </a>
              </ContactItem>
            )}

            {socials.length > 0 && (
              <div>
                <p className={`${LABEL_CLASSES} mb-4`}>Redes sociales</p>
                <div className="grid gap-5 md:grid-cols-3">
                  {socials.map((social) => (
                    <ContactItem
                      key={social.label}
                      brand={social.brand}
                      label={social.label}
                    >
                      {social.value && isUrl(social.value) ? (
                        <a
                          href={social.value}
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary underline underline-offset-2 hover:text-primary/80 font-semibold"
                        >
                          {social.value}
                        </a>
                      ) : (
                        social.value
                      )}
                    </ContactItem>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </footer>
  );
};

export default ContactoFooter;
