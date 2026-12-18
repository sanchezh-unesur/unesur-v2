import SectionHeading from './SectionHeading';
import { SECTION_CARD } from './sectionStyles';

const OBJETIVOS: ReadonlyArray<string> = [
  'Contribuir a la preparación académica, profesional y humana de los jóvenes, promoviendo valores éticos, responsabilidad social y compromiso ciudadano.',
  'Estimular la investigación científica, la creación intelectual y el desarrollo de conocimientos que contribuyan al progreso de Venezuela.',
  'Participar en el crecimiento de la región Sur del Lago mediante proyectos educativos, productivos y comunitarios.',
  'Promover la conservación, protección y recuperación de los recursos naturales, fomentando una cultura de responsabilidad ambiental.',
  'Impulsar estudios sobre la realidad de las zonas fronterizas y promover la integración entre las comunidades de territorios cercanos.',
  'Establecer relaciones de cooperación con empresas, productores y organizaciones para desarrollar proyectos que contribuyan al crecimiento económico regional.',
  'Trabajar con las comunidades para identificar sus necesidades, limitaciones y potencialidades, promoviendo soluciones mediante la educación y el conocimiento.',
];

const ObjetivosInstitucionales = () => (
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
);

export default ObjetivosInstitucionales;
