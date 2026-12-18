import SectionHeading from './SectionHeading';
import { SECTION_CARD } from './sectionStyles';
import { useObjetivosInstitucionales } from './useObjetivosInstitucionales';

const ObjetivosInstitucionales = () => {
  const { objetivos } = useObjetivosInstitucionales();

  return (
    <section className={SECTION_CARD}>
      <SectionHeading icon="groups">Objetivos institucionales</SectionHeading>
      <ol className="space-y-5">
        {objetivos.map((objetivo, index) => (
          <li key={objetivo} className="flex items-start gap-5">
            <span
              className="text-3xl md:text-4xl font-black tracking-tighter text-primary leading-none"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className="text-slate-600 text-sm md:text-base font-medium leading-relaxed pt-1">
              {objetivo}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default ObjetivosInstitucionales;
