import SectionHeading from './SectionHeading';
import { BODY_CLASSES, SECTION_CARD } from './sectionStyles';
import { useImportanciaSurDelLago } from './useImportanciaSurDelLago';

const ImportanciaSurDelLago = () => {
  const { importancia } = useImportanciaSurDelLago();

  return (
    <section className={SECTION_CARD}>
      <SectionHeading icon="place">Importancia para el Sur del Lago</SectionHeading>
      <div className="space-y-4">
        {importancia.map((paragraph) => (
          <p key={paragraph} className={BODY_CLASSES}>
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
};

export default ImportanciaSurDelLago;
