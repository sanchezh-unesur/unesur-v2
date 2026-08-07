import imgDoc from '../../assets/img/doc.jpg';
import imgMaes from '../../assets/img/maes.jpg';
import imgEsp from '../../assets/img/esp.jpg';
import { programasPostgrado } from '../../data/programasPostgrado';
import { Header } from './common/Header';
import { OfertaAcademicaItem } from './OfertaAcademicaItem';

const PROGRAMS = [
  {
    id: 'doctorados',
    title: 'Doctorados',
    icon: 'school',
    image: imgDoc,
    description:
      'Los Doctorados en Ciencias Gerenciales; mención Agropecuarias, Desarrollo Local y Fronterizo, y Finanza Internacionales, está dentro del Plan de Estudios de Postgrado de la Universidad Nacional Experimental Sur del Lago "Jesús María Semprum" (UNESUR), concebido como un programa de carácter inter-transdisciplinario, teniendo como misión: formar investigadores en materia de ciencias gerenciales, con un elevado nivel de excelencia nacional e internacional, aportando los conocimientos al desarrollo en las líneas de investigación del programa, en la búsqueda de soluciones para el entorno agropecuarios, en el planteamiento de modelos alternativos, que permitan una mejor comprensión de la complejidad desde la realidad económico, financiera, de las organizaciones, de esta manera proporcionando herramientas teórico-prácticas, a los participantes que desean instruirse en la gerencia, o continuar su formación de investigadores en la consolidación de la comunidad científica de la Sub Región del Sur del Lago de Maracaibo.',
    items: [
      { label: programasPostgrado[0].nombre, id: programasPostgrado[0].id },
      { label: programasPostgrado[1].nombre, id: programasPostgrado[1].id },
      { label: programasPostgrado[2].nombre, id: programasPostgrado[2].id },
    ],
  },
  {
    id: 'maestrias',
    title: 'Maestrías',
    icon: 'workspace_premium',
    image: imgMaes,
    description:
      'Concebido como un programa de carácter inter-transdisciplinario, teniendo como misión: formar Profesionales en materia de ciencias contables, con un elevado nivel de excelencia nacional e internacional, aportando los conocimientos al desarrollo en las líneas de investigación del programa, en la búsqueda de soluciones para el entorno contable, en el planteamiento de modelos alternativos, que permitan una mejor comprensión de la complejidad desde las áreas contable, tributos, auditorias, económica social, financiera, ciencia y tecnología, ambiental, gerencial, mercadotecnia, capital humano entre otros, este programa ofrece a sus participantes la posibilidad de abordar desde diferentes enfoques epistemológicos, el tema del hombre como sujeto y objeto del desarrollo agropecuario.',
    items: [
      { label: programasPostgrado[3].nombre, id: programasPostgrado[3].id },
      { label: programasPostgrado[4].nombre, id: programasPostgrado[4].id },
      { label: programasPostgrado[5].nombre, id: programasPostgrado[5].id },
    ],
  },
  {
    id: 'especialidad',
    title: 'Especialidad',
    icon: 'emoji_events',
    image: imgEsp,
    description:
      'El programa de la Especialización en Tributos tiene como propósito preparar profesionales de alto nivel para realizar funciones de asesoría, planificación, dirección y supervisión del área tributaria, capacitándolos para la correcta utilización de las norma legales que regulan el ámbito tributario en rentas a nivel internacional, nacional, estadal y municipal, atendiendo así a las necesidades actuales de las organizaciones pública y privadas.',
    items: [
      { label: programasPostgrado[6].nombre, id: programasPostgrado[6].id },
      { label: programasPostgrado[7].nombre, id: programasPostgrado[7].id },
      { label: programasPostgrado[8].nombre, id: programasPostgrado[8].id },
    ],
  },
];

const OfertaAcademica = () => {
  return (
    <div className="flex-1 flex flex-col overflow-y-auto grid-pattern relative">
      <Header
        breadcrumbs={[{ label: 'Academia' }, { label: 'Postgrado', url: '/postgrado' }, { label: 'Oferta Académica' }]}
        title='Oferta Académica'
        icon='school'
        description='Programas de Doctorado, Maestría y Especialidad ofrecidos por la UNESUR.'
      />

      <div className="p-6 md:p-10 max-w-7xl mx-auto w-full space-y-8">
        {PROGRAMS.map((program) => (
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
