import SectionHeading from './SectionHeading';
import { BODY_CLASSES, LABEL_CLASSES, SECTION_CARD } from './sectionStyles';
import { useSimbolos } from './useSimbolos';

const Simbolos = () => {
  const { simboloNombre, simboloLema, simboloLogo, logoUnesur } = useSimbolos();

  return (
    <section className={SECTION_CARD}>
      <SectionHeading icon="school">Símbolos</SectionHeading>
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h3 className={`${LABEL_CLASSES} mb-3`}>Nombre institucional</h3>
          <p className={BODY_CLASSES}>{simboloNombre}</p>
        </div>
        <div>
          <h3 className={`${LABEL_CLASSES} mb-3`}>Lema institucional</h3>
          <p className={BODY_CLASSES}>{simboloLema}</p>
        </div>
      </div>

      {/* Title, framed logo, description: the logo gets its own full-width
          row so the text never has to share a narrow column with it. */}
      <div className="mt-10">
        <h3 className={`${LABEL_CLASSES} mb-3`}>Logo institucional</h3>
        <div className="border border-slate-200 bg-slate-50 flex items-center justify-center px-6 py-10 md:py-14">
          <img
            src={logoUnesur}
            alt="Logo institucional de la UNESUR"
            loading="lazy"
            className="h-32 md:h-40 w-auto"
          />
        </div>
        <p className={`${BODY_CLASSES} mt-4 max-w-prose`}>{simboloLogo}</p>
      </div>
    </section>
  );
};

export default Simbolos;
