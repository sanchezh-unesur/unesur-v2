import SectionHeading from './SectionHeading';
import {
  BODY_CLASSES,
  LABEL_CLASSES,
  LEAD_CLASSES,
  SECTION_CARD,
} from './sectionStyles';

const MISION: ReadonlyArray<string> = [
  'La misión de UNESUR se fundamenta en la formación profesional de calidad, la creación humana, la responsabilidad ética y social y la interacción permanente con las comunidades.',
  'La institución busca contribuir al desarrollo integral de las personas mediante una educación universitaria que promueva el conocimiento científico, el pensamiento crítico y los valores humanos, con una formación pluralista y democrática basada en la justicia, la solidaridad, la libertad, el respeto y la pertinencia social.',
  'En esencia, su misión es formar profesionales integrales, capaces de utilizar sus conocimientos y habilidades para contribuir al progreso de la región y del país, mediante la docencia, la investigación y la participación comunitaria.',
];

const VISION: ReadonlyArray<string> = [
  'La visión de UNESUR es consolidarse como una institución universitaria de referencia nacional en las actividades académicas, científicas y de investigación, especialmente en el sector agropecuario.',
  'Busca mantener una estructura académica flexible, capaz de adaptarse a los cambios sociales, educativos, económicos y tecnológicos, y ofrecer servicios educativos de calidad que promuevan la igualdad de oportunidades, la equidad y la excelencia académica. Proyecta un modelo que integra la formación académica con el desarrollo científico, tecnológico y comunitario.',
];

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

const MisionYVision = () => (
  <section className={SECTION_CARD}>
    <SectionHeading icon="school">Misión y Visión</SectionHeading>
    <div className="grid gap-10 md:grid-cols-2 md:gap-8">
      <ProseColumn icon="school" title="Misión" paragraphs={MISION} />
      <ProseColumn icon="lightbulb" title="Visión" paragraphs={VISION} />
    </div>
  </section>
);

export default MisionYVision;
