const FUNCTIONS = [
  'Sugerir las políticas y las prioridades de creación intelectual para ser elevadas al Consejo Académico.',
  'Crear los mecanismos para promover e incentivar la actividad científica, tecnológica y humanística, apoyando la conformación de grupos de investigación y estudios, líneas, programas, proyectos, redes científicas y centros de investigación.',
  'Fomentar la investigación para la soberanía alimentaria, propiciando la diversificación en la producción de manera sostenible.',
  'Garantizar la disponibilidad de la infraestructura y equipos necesarios para el desarrollo de la creación intelectual y de la formación de postgrado.',
  'Gestionar los recursos financieros, tanto internos como externos, destinados a las actividades de la creación intelectual y de postgrado.',
  'Generar vínculos entre los investigadores de la UNESUR y unidades de investigación externas.',
  'Establecer los mecanismos necesarios para la divulgación y proyección de los resultados de las investigaciones.',
  'Proteger la producción científica, tecnológica y humanística generadas en la UNESUR, en cuanto a los derechos de autor y propiedad industrial.',
];

const ORG_UNITS = [
  {
    title: 'Centros de Estudios y de Investigación',
    icon: 'account_balance',
    description:
      'Son unidades operativas académicas, de investigación y extensión de desarrollo, con carácter participativo y democrático; conformadas por grupos de investigación, las cuales tendrán como objetivo promover, orientar y gestionar actividades de investigación, extensión y desarrollo de los grupos adscritos al centro.',
  },
  {
    title: 'Coordinación de Creación Intelectual',
    icon: 'lightbulb',
    description:
      'La Coordinación de Creación intelectual es la unidad operativa de la Dirección General de Creación, Intelectual, responsable de la evaluación, aprobación y supervisión de los proyectos de investigación.',
  },
  {
    title: 'Coordinación de Postgrado',
    icon: 'history_edu',
    description:
      'La Coordinación de Postgrado es la unidad operativa de la Dirección General de Creación Intelectual, responsable del diseño y supervisión de los Programas de Postgrado.',
  },
  {
    title: 'Coordinación del Jardín Botánico del Sur del Lago',
    icon: 'forest',
    description:
      'Es la unidad operativa encargada de la investigación botánica y de desarrollo agroecológico que combina armónicamente docencia, investigación y extensión mediante el servicio social.',
  },
];

export function useCreacionIntelectual() {
  return { functions: FUNCTIONS, orgUnits: ORG_UNITS };
}
