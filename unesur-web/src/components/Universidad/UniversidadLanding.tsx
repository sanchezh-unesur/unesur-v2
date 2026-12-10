import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import logoUnesur from '../../assets/logo.jpg';
import { Header } from '../Postgrado/common/Header';
import SocialIcon, { type SocialBrand } from './SocialIcon';
import {
  getContacto,
  getSedes,
  type Contacto as ContactoData,
  type Sede,
  type SedeTipo,
} from '../../lib/strapi';

type LoadState = 'loading' | 'error' | 'ready';

const SECTION_CARD =
  'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm geometric-accent p-6 md:p-10';
const LEAD_CLASSES =
  'text-slate-700 dark:text-slate-200 text-base md:text-lg font-medium leading-relaxed';
const BODY_CLASSES =
  'text-slate-600 dark:text-slate-300 text-sm md:text-base font-medium leading-relaxed';
const LABEL_CLASSES =
  'text-[10px] font-black uppercase tracking-[0.2em] text-primary';

const INSTITUTIONAL_NAME =
  'Universidad Nacional Experimental Sur del Lago «Jesús María Semprúm»';

const EXTRACTO =
  'La Universidad Nacional Experimental Sur del Lago «Jesús María Semprúm» (UNESUR) es una institución pública de educación universitaria creada para contribuir a la formación de profesionales y al desarrollo de la región Sur del Lago de Maracaibo. Su sede administrativa está en Santa Bárbara del Zulia, municipio Colón, estado Zulia.';

const BADGES = ['UNESUR', 'Institución pública', '8 de mayo de 2000'];

const DATOS_GENERALES: ReadonlyArray<{ label: string; value: string }> = [
  { label: 'Nombre completo', value: INSTITUTIONAL_NAME },
  { label: 'Siglas', value: 'UNESUR' },
  {
    label: 'Naturaleza',
    value: 'Institución pública de educación universitaria experimental',
  },
  { label: 'Creación como universidad pública', value: '8 de mayo de 2000' },
  {
    label: 'Ubicación',
    value: 'Santa Bárbara del Zulia, municipio Colón, estado Zulia, Venezuela',
  },
  { label: 'Lema institucional', value: '«Somos la Universidad que Forma y Produce»' },
];

const MISION: ReadonlyArray<string> = [
  'La misión de UNESUR se fundamenta en la formación profesional de calidad, la creación humana, la responsabilidad ética y social y la interacción permanente con las comunidades.',
  'La institución busca contribuir al desarrollo integral de las personas mediante una educación universitaria que promueva el conocimiento científico, el pensamiento crítico y los valores humanos, con una formación pluralista y democrática basada en la justicia, la solidaridad, la libertad, el respeto y la pertinencia social.',
  'En esencia, su misión es formar profesionales integrales, capaces de utilizar sus conocimientos y habilidades para contribuir al progreso de la región y del país, mediante la docencia, la investigación y la participación comunitaria.',
];

const VISION: ReadonlyArray<string> = [
  'La visión de UNESUR es consolidarse como una institución universitaria de referencia nacional en las actividades académicas, científicas y de investigación, especialmente en el sector agropecuario.',
  'Busca mantener una estructura académica flexible, capaz de adaptarse a los cambios sociales, educativos, económicos y tecnológicos, y ofrecer servicios educativos de calidad que promuevan la igualdad de oportunidades, la equidad y la excelencia académica. Proyecta un modelo que integra la formación académica con el desarrollo científico, tecnológico y comunitario.',
];

const OBJETIVOS: ReadonlyArray<string> = [
  'Contribuir a la preparación académica, profesional y humana de los jóvenes, promoviendo valores éticos, responsabilidad social y compromiso ciudadano.',
  'Estimular la investigación científica, la creación intelectual y el desarrollo de conocimientos que contribuyan al progreso de Venezuela.',
  'Participar en el crecimiento de la región Sur del Lago mediante proyectos educativos, productivos y comunitarios.',
  'Promover la conservación, protección y recuperación de los recursos naturales, fomentando una cultura de responsabilidad ambiental.',
  'Impulsar estudios sobre la realidad de las zonas fronterizas y promover la integración entre las comunidades de territorios cercanos.',
  'Establecer relaciones de cooperación con empresas, productores y organizaciones para desarrollar proyectos que contribuyan al crecimiento económico regional.',
  'Trabajar con las comunidades para identificar sus necesidades, limitaciones y potencialidades, promoviendo soluciones mediante la educación y el conocimiento.',
];

const SIMBOLO_NOMBRE =
  'El nombre «Universidad Nacional Experimental Sur del Lago “Jesús María Semprúm”» representa la naturaleza pública y experimental de la institución, su ubicación geográfica y su denominación distintiva.';

const SIMBOLO_LEMA =
  '«Somos la Universidad que Forma y Produce» — Refleja la relación entre la preparación académica y el desarrollo productivo, y la importancia de vincular el conocimiento universitario con las necesidades económicas y sociales de la región.';

const SIMBOLO_LOGO =
  'Composición gráfica con elementos geométricos en tonos azules y grises, una figura blanca central y franjas verdes en la parte inferior, acompañada por las siglas UNESUR. Se utiliza en documentos, publicaciones, comunicaciones y materiales de las actividades universitarias.';

const IMPORTANCIA: ReadonlyArray<string> = [
  'UNESUR es mucho más que un centro de formación académica: es un espacio de desarrollo, investigación y transformación social para los habitantes del Sur del Lago. Permite que jóvenes y adultos accedan a estudios universitarios, disminuyendo las dificultades de trasladarse a otras ciudades para estudiar.',
  'Su orientación hacia la producción favorece la preparación de profesionales para actividades agrícolas, pecuarias, industriales y administrativas. Mediante la investigación y la producción intelectual genera conocimientos para mejorar los procesos productivos y resolver problemas de la región. Promueve la participación de estudiantes y docentes en actividades comunitarias, con valores de solidaridad, cooperación y responsabilidad social.',
  'Contribuye a incorporar conocimientos y herramientas tecnológicas en los procesos educativos y productivos, favoreciendo la innovación. La relación entre la universidad y su entorno es uno de sus principales aportes: permite aprovechar la formación profesional para responder a las necesidades económicas, tecnológicas y sociales de la región, y preparar profesionales comprometidos con el bienestar colectivo y el desarrollo de Venezuela.',
];

const SEDE_ORDER: ReadonlyArray<SedeTipo> = ['Sede principal', 'Núcleo', 'Sede'];

// Only absolute http(s) values render as links; handles and plain text stay text.
const isUrl = (value: string): boolean => /^https?:\/\/\S+$/i.test(value);

interface SectionHeadingProps {
  icon: string;
  children: ReactNode;
}

const SectionHeading = ({ icon, children }: SectionHeadingProps) => (
  <h2 className="text-lg md:text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white flex items-center gap-3 mb-6">
    <span className="material-symbols-outlined text-primary text-2xl" aria-hidden="true">
      {icon}
    </span>
    {children}
    <span className="flex-1 h-0.5 bg-secondary" aria-hidden="true" />
  </h2>
);

interface ProseColumnProps {
  icon: string;
  title: string;
  paragraphs: ReadonlyArray<string>;
}

const ProseColumn = ({ icon, title, paragraphs }: ProseColumnProps) => {
  const [lead, ...rest] = paragraphs;
  return (
    <div>
      <h3 className={`${LABEL_CLASSES} flex items-center gap-2 mb-4`}>
        <span className="material-symbols-outlined text-xl" aria-hidden="true">
          {icon}
        </span>
        {title}
      </h3>
      <p className={LEAD_CLASSES}>{lead}</p>
      <div className="space-y-4 mt-4">
        {rest.map((paragraph) => (
          <p key={paragraph} className={BODY_CLASSES}>
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
};

type StateCardTone = 'loading' | 'error' | 'empty';

interface StateCardProps {
  tone: StateCardTone;
  icon: string;
  title: string;
  description: string;
  badge: string;
  onRetry?: () => void;
}

const StateCard = ({ tone, icon, title, description, badge, onRetry }: StateCardProps) => (
  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm geometric-accent max-w-lg w-full p-12 text-center mx-auto">
    <div
      className={`inline-flex items-center justify-center w-20 h-20 mb-8 ${
        tone === 'error' ? 'bg-red-50 dark:bg-red-950' : 'bg-primary/10'
      }`}
    >
      <span
        className={`material-symbols-outlined text-5xl ${
          tone === 'error' ? 'text-red-600' : 'text-primary'
        } ${tone === 'loading' ? 'animate-spin' : ''}`}
        aria-hidden="true"
      >
        {icon}
      </span>
    </div>
    <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-3">
      {title}
    </h3>
    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed mb-8">
      {description}
    </p>
    {tone === 'error' && onRetry ? (
      <button
        type="button"
        onClick={onRetry}
        className="px-8 py-4 bg-primary text-white font-black uppercase text-xs tracking-[0.2em] hover:bg-primary/90 transition-all shadow-lg active:translate-y-0.5"
      >
        Reintentar
      </button>
    ) : (
      <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
        {badge}
      </span>
    )}
  </div>
);

// Sedes block: independent fetch/state so a failure never breaks the page or
// the contact block. Groups entries by `tipo` in the institutional order.
const SedesBlock = () => {
  const [sedes, setSedes] = useState<Sede[]>([]);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      setLoadState('loading');
      try {
        const data = await getSedes(controller.signal);
        setSedes(data);
        setLoadState('ready');
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setErrorMessage(
          error instanceof Error ? error.message : 'No se pudieron cargar las sedes.'
        );
        setLoadState('error');
      }
    };
    void load();
    return () => controller.abort();
  }, [reloadToken]);

  const retry = () => setReloadToken((token) => token + 1);

  // Unknown `tipo` values (e.g. a value removed from the enum in the CMS) fall
  // into a trailing group instead of silently vanishing from the page.
  const unknown = sedes.filter((sede) => !SEDE_ORDER.includes(sede.tipo));
  const groups = [
    ...SEDE_ORDER.map((tipo) => ({
      tipo,
      items: sedes.filter((sede) => sede.tipo === tipo),
    })),
    ...(unknown.length > 0 ? [{ tipo: 'Otras sedes', items: unknown }] : []),
  ].filter((group) => group.items.length > 0);

  return (
    <section className={SECTION_CARD}>
      <SectionHeading icon="place">Sedes</SectionHeading>

      {loadState === 'loading' && (
        <StateCard
          tone="loading"
          icon="progress_activity"
          title="Cargando sedes"
          description="Obteniendo la información de las sedes. Un momento, por favor."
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

      {loadState === 'ready' && groups.length === 0 && (
        <StateCard
          tone="empty"
          icon="place"
          title="Sedes no publicadas"
          description="La información de las sedes aún no se encuentra publicada. Vuelva a intentarlo más tarde."
          badge="Próximamente"
        />
      )}

      {loadState === 'ready' && groups.length > 0 && (
        <div className="space-y-8">
          {groups.map((group) => (
            <div key={group.tipo}>
              <p className={`${LABEL_CLASSES} mb-3`}>{group.tipo}</p>
              <ul className="grid gap-3 md:grid-cols-2">
                {group.items.map((sede) => (
                  <li
                    key={sede.id || sede.nombre}
                    className="border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-4"
                  >
                    <p className="text-sm md:text-base font-bold text-slate-900 dark:text-white">
                      {sede.nombre}
                    </p>
                    {sede.ubicacion && (
                      <p className="text-slate-600 dark:text-slate-300 text-sm font-medium mt-1">
                        {sede.ubicacion}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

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

// Contact block: independent fetch/state. Handles render as plain text; only
// values that already are absolute URLs render as links (no URL guessing).
const ContactoBlock = () => {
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
    <section className={SECTION_CARD}>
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
    </section>
  );
};

const UniversidadLanding = () => (
  // Block flow, not a fixed-height flex column: a flex column lets children
  // shrink, which collapsed the Header (overflow-hidden => min-height 0) once
  // the page grew past one viewport.
  <div className="flex-1 overflow-y-auto grid-pattern relative">
    <Header
      title="Universidad"
      icon="account_balance"
      description="«Somos la Universidad que Forma y Produce»"
    />

    <div className="p-6 md:p-10 max-w-5xl mx-auto w-full space-y-8">
      {/* Identity band */}
      <section className={SECTION_CARD}>
        <div className="flex flex-wrap gap-2 mb-5">
          {BADGES.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em]"
            >
              {badge}
            </span>
          ))}
        </div>
        <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-slate-900 dark:text-white leading-tight">
          {INSTITUTIONAL_NAME}
        </h2>
        <p className={`${LEAD_CLASSES} mt-5`}>{EXTRACTO}</p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-8">
          <Link
            to="/universidad/resena-historica"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white font-black uppercase text-xs tracking-[0.2em] hover:bg-primary/90 transition-all shadow-lg active:translate-y-0.5"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              history_edu
            </span>
            Leer la reseña histórica
          </Link>
          <Link
            to="/universidad/decreto-creacion"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-primary text-primary font-black uppercase text-xs tracking-[0.2em] hover:bg-primary/5 transition-all active:translate-y-0.5"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              description
            </span>
            Decreto de creación
          </Link>
        </div>
      </section>

      {/* Datos generales */}
      <section className={SECTION_CARD}>
        <SectionHeading icon="account_balance">Datos generales</SectionHeading>
        <dl className="divide-y divide-slate-200 dark:divide-slate-700">
          {DATOS_GENERALES.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 md:grid-cols-[220px_1fr] md:gap-6 py-3 first:pt-0 last:pb-0"
            >
              <dt className={`${LABEL_CLASSES} md:pt-0.5`}>{row.label}</dt>
              <dd className="text-slate-700 dark:text-slate-200 text-sm md:text-base font-medium leading-relaxed">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Misión y Visión */}
      <section className={SECTION_CARD}>
        <SectionHeading icon="school">Misión y Visión</SectionHeading>
        <div className="grid gap-10 md:grid-cols-2 md:gap-8">
          <ProseColumn icon="school" title="Misión" paragraphs={MISION} />
          <ProseColumn icon="lightbulb" title="Visión" paragraphs={VISION} />
        </div>
      </section>

      {/* Objetivos institucionales */}
      <section className={SECTION_CARD}>
        <SectionHeading icon="groups">Objetivos institucionales</SectionHeading>
        <ol className="space-y-5">
          {OBJETIVOS.map((objetivo, index) => (
            <li key={objetivo} className="flex items-start gap-5">
              <span
                className="text-3xl md:text-4xl font-black tracking-tighter text-primary leading-none"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base font-medium leading-relaxed pt-1">
                {objetivo}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Símbolos */}
      <section className={SECTION_CARD}>
        <SectionHeading icon="school">Símbolos</SectionHeading>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className={`${LABEL_CLASSES} mb-3`}>Nombre institucional</h3>
            <p className={BODY_CLASSES}>{SIMBOLO_NOMBRE}</p>
          </div>
          <div>
            <h3 className={`${LABEL_CLASSES} mb-3`}>Lema institucional</h3>
            <p className={BODY_CLASSES}>{SIMBOLO_LEMA}</p>
          </div>
        </div>

        {/* Title, framed logo, description: the logo gets its own full-width
            row so the text never has to share a narrow column with it. */}
        <div className="mt-10">
          <h3 className={`${LABEL_CLASSES} mb-3`}>Logo institucional</h3>
          <div className="border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-center px-6 py-10 md:py-14">
            <img
              src={logoUnesur}
              alt="Logo institucional de la UNESUR"
              loading="lazy"
              className="h-32 md:h-40 w-auto"
            />
          </div>
          <p className={`${BODY_CLASSES} mt-4 max-w-prose`}>{SIMBOLO_LOGO}</p>
        </div>
      </section>

      {/* Importancia para el Sur del Lago */}
      <section className={SECTION_CARD}>
        <SectionHeading icon="place">Importancia para el Sur del Lago</SectionHeading>
        <div className="space-y-4">
          {IMPORTANCIA.map((paragraph) => (
            <p key={paragraph} className={BODY_CLASSES}>
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <SedesBlock />
      <ContactoBlock />
    </div>
  </div>
);

export default UniversidadLanding;
