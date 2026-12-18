import SectionHeading from './SectionHeading';
import { BODY_CLASSES, SECTION_CARD } from './sectionStyles';

const IMPORTANCIA: ReadonlyArray<string> = [
  'UNESUR es mucho más que un centro de formación académica: es un espacio de desarrollo, investigación y transformación social para los habitantes del Sur del Lago. Permite que jóvenes y adultos accedan a estudios universitarios, disminuyendo las dificultades de trasladarse a otras ciudades para estudiar.',
  'Su orientación hacia la producción favorece la preparación de profesionales para actividades agrícolas, pecuarias, industriales y administrativas. Mediante la investigación y la producción intelectual genera conocimientos para mejorar los procesos productivos y resolver problemas de la región. Promueve la participación de estudiantes y docentes en actividades comunitarias, con valores de solidaridad, cooperación y responsabilidad social.',
  'Contribuye a incorporar conocimientos y herramientas tecnológicas en los procesos educativos y productivos, favoreciendo la innovación. La relación entre la universidad y su entorno es uno de sus principales aportes: permite aprovechar la formación profesional para responder a las necesidades económicas, tecnológicas y sociales de la región, y preparar profesionales comprometidos con el bienestar colectivo y el desarrollo de Venezuela.',
];

const ImportanciaSurDelLago = () => (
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
);

export default ImportanciaSurDelLago;
