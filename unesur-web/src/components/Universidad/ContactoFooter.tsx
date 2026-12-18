import type { ReactNode } from 'react';
import SectionHeading from './SectionHeading';
import SocialIcon, { type SocialBrand } from './SocialIcon';
import StateCard from './StateCard';
import { LABEL_CLASSES } from './sectionStyles';
import { useContactoFooter } from './useContactoFooter';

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
      <div className="text-slate-600 text-sm md:text-base font-medium leading-relaxed">
        {children}
      </div>
    </div>
  </div>
);

// General contact footer: rendered at the end of the app's scrollable content
// so it appears when the page ends and sits at the bottom on short pages.
const ContactoFooter = () => {
  const { contacto, loadState, errorMessage, retry, socials } = useContactoFooter();

  return (
    <footer className="border-t border-slate-200 bg-white">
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
          <div className="grid gap-8 md:grid-cols-3">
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

            <div className="space-y-5">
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
            </div>

            <div className="space-y-5">
              {socials.map((social) => (
                <ContactItem
                  key={social.label}
                  brand={social.brand}
                  label={social.label}
                >
                  {social.isLink ? (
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
    </footer>
  );
};

export default ContactoFooter;
