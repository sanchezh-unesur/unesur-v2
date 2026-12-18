import logoUnesur from '../../assets/logo.jpg';
import SectionHeading from './SectionHeading';
import { BODY_CLASSES, LABEL_CLASSES, SECTION_CARD } from './sectionStyles';

const SIMBOLO_NOMBRE =
  'El nombre «Universidad Nacional Experimental Sur del Lago “Jesús María Semprúm”» representa la naturaleza pública y experimental de la institución, su ubicación geográfica y su denominación distintiva.';

const SIMBOLO_LEMA =
  '«Somos la Universidad que Forma y Produce» — Refleja la relación entre la preparación académica y el desarrollo productivo, y la importancia de vincular el conocimiento universitario con las necesidades económicas y sociales de la región.';

const SIMBOLO_LOGO =
  'Composición gráfica con elementos geométricos en tonos azules y grises, una figura blanca central y franjas verdes en la parte inferior, acompañada por las siglas UNESUR. Se utiliza en documentos, publicaciones, comunicaciones y materiales de las actividades universitarias.';

const Simbolos = () => (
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
);

export default Simbolos;
