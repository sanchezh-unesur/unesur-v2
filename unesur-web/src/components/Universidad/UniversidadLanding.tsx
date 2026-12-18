import { Link } from 'react-router';
import { Header } from '../Postgrado/common/Header';
import ContactoFooter from './ContactoFooter';
import SectionHeading from './SectionHeading';
import { LABEL_CLASSES, LEAD_CLASSES, SECTION_CARD } from './sectionStyles';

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
    </div>

    <ContactoFooter />
  </div>
);

export default UniversidadLanding;
