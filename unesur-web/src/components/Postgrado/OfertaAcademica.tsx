import { Header } from './common/Header';
import { OfertaAcademicaItem } from './OfertaAcademicaItem';
import { useOfertaAcademica } from './useOfertaAcademica';

const OfertaAcademica = () => {
  const { programs } = useOfertaAcademica();

  return (
    <div className="flex-1 flex flex-col grid-pattern relative">
      <Header
        breadcrumbs={[{ label: 'Academia' }, { label: 'Postgrado', url: '/postgrado' }, { label: 'Oferta Académica' }]}
        title='Oferta Académica'
        icon='school'
        description='Programas de Doctorado, Maestría y Especialidad ofrecidos por la UNESUR.'
      />

      <div className="p-6 md:p-10 max-w-7xl mx-auto w-full space-y-8">
        {programs.map((program) => (
          <OfertaAcademicaItem
            key={program.id}
            id={program.id}
            image={program.image}
            title={program.title}
            icon={program.icon}
            description={program.description}
            items={program.items}
          />
        ))}
      </div>
    </div>
  );
};

export default OfertaAcademica;
