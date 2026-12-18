import SectionHeading from './SectionHeading';
import {
  BODY_CLASSES,
  LABEL_CLASSES,
  LEAD_CLASSES,
  SECTION_CARD,
} from './sectionStyles';
import { useMisionYVision } from './useMisionYVision';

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

const MisionYVision = () => {
  const { mision, vision } = useMisionYVision();

  return (
    <section className={SECTION_CARD}>
      <SectionHeading icon="school">Misión y Visión</SectionHeading>
      <div className="grid gap-10 md:grid-cols-2 md:gap-8">
        <ProseColumn icon="school" title="Misión" paragraphs={mision} />
        <ProseColumn icon="lightbulb" title="Visión" paragraphs={vision} />
      </div>
    </section>
  );
};

export default MisionYVision;
