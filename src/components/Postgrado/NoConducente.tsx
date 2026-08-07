import { useState } from 'react';
import imgNoConducente from '../../assets/img/noconduce.jpg';
import { Header } from './common/Header';

const PROGRAMS_NOCONDUCENTE = [
  {
    id: 'diplomados',
    title: 'Diplomados',
    icon: 'school',
    description:
      'Son cursos de estudios no conducentes a la obtención de títulos o de grados académicos, curriculares dinámicos y flexibles, que profundizan y actualizan conocimientos en diferentes áreas y que satisfacen necesidades específicas en el ámbito social nacional e internacional.',
    items: [
      'Diplomado en Gestión Municipal',
      'Diplomado en Derecho Municipal',
      'Diplomado en Estructura de Acero',
      'Diplomado en Gestión de Empresas Agropecuarias',
      'Diplomado en Integración Ciudadana y Desarrollo Fronterizo',
      'Diplomado en Derecho Agrario',
      'Diplomado en Construcción de Obras Civiles',
      'Diplomado en Derecho Agrario y Ambiental',
    ],
  },
  {
    id: 'ampliacion',
    title: 'Ampliación',
    icon: 'expand_more',
    description:
      'Son modalidades didácticas orientadas a desarrollar, extender y aumentar los conocimientos específicos en un área a fin de que los destinatarios mejoren y aumenten el dominio de los mismos.',
    items: [],
  },
  {
    id: 'actualizacion',
    title: 'Actualización Profesional',
    icon: 'update',
    description:
      'Están orientados a desarrollar las capacidades profesionales, en nuevas competencias, aptitudes y paradigmas para el saber hacer, transferibles a contextos y situaciones realmente innovadoras. Está relacionada con la transformación del desempeño profesional para lograr condiciones educativas que respondan a proposiciones contemporáneas.',
    items: [],
  },
  {
    id: 'perfeccionamiento',
    title: 'Perfeccionamiento',
    icon: 'trending_up',
    description:
      'Se entiende como las modalidades que pretenden como resultado la integración de la formación inicial y la actualización permanente relacionadas con la experiencia laboral en un campo específico, a fin de consolidar conocimientos, construidos a partir de la experiencia para el mejoramiento de la praxis.',
    items: [],
  },
  {
    id: 'postdoctorales',
    title: 'Programas Postdoctorales',
    icon: 'science',
    description:
      'Podrán ser desarrollados en continuidad a los programas doctorales por aquellos profesionales con el grado de Doctor. Su objetivo es propiciar la participación de especialistas y colectivos de investigación, a fin de desarrollar trabajos colaborativos y/o cooperativos.',
    items: [],
  },
];

const NoConducente = () => {
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpanded((prev) => (prev === id ? null : id));
  };

  return (
    <div className="flex-1 flex flex-col overflow-y-auto grid-pattern relative">
      <Header
        breadcrumbs={[{ label: 'Academia' }, { label: 'Postgrado', url: '/postgrado' }, { label: 'Cursos No Conducentes' }]}
        title='Cursos No Conducentes a Grado Académico'
        icon='menu_book'
        description='Programas de Postgrado no conducentes a grado académico, acreditables y no acreditables.'
      />

      <div className="p-6 md:p-10 max-w-7xl mx-auto w-full space-y-8">
        <div
          className="bg-white border border-slate-200 geometric-accent overflow-hidden"
        >
          <div>
            {PROGRAMS_NOCONDUCENTE.map((program) => (

              <div className="p-6 md:p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-primary text-2xl">
                    {program.icon}
                  </span>
                  <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em]">
                    {program.title}
                  </h2>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {program.description}
                </p>

                {program.items.length > 0 && (
                  <div className="mt-auto">
                    <button
                      onClick={() => toggle(program.id)}
                      className="inline-flex items-center gap-2 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] px-5 py-3 hover:bg-primary/90 active:translate-y-0.5 transition-all shadow-lg"
                    >
                      <span className="material-symbols-outlined text-base">
                        {expanded === program.id ? 'expand_less' : 'expand_more'}
                      </span>
                      {expanded === program.id ? 'Ocultar programas' : 'Ver programas'}
                    </button>

                    {expanded === program.id && (
                      <div className="mt-4 border-t border-slate-100 pt-4 space-y-2">
                        {program.items.map((item, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-3 p-3 border border-slate-100 hover:border-primary/20 hover:bg-primary/5 transition-all group"
                          >
                            <span className="text-[10px] font-black text-primary uppercase tracking-wider min-w-[1.5rem]">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span className="text-sm text-slate-700 group-hover:text-primary transition-colors">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoConducente;
