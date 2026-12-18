import { useState } from 'react';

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

export function useNoConducente() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpanded((prev) => (prev === id ? null : id));
  };

  return { programs: PROGRAMS_NOCONDUCENTE, expanded, toggle };
}
