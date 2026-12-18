const ACTIVITIES = [
  {
    icon: 'science',
    title: 'Aplicación de Logros Científicos',
    desc: 'Fomentar la aplicación de los logros científicos, tecnológicos y humanísticos producto de la investigación universitaria en las actividades productivas, económicas, culturales y sociales de las comunidades.',
  },
  {
    icon: 'school',
    title: 'Educación Continua',
    desc: 'Las labores de educación continua estarán dirigidas a la capacitación de los diferentes sectores de las comunidades de su área de influencia.',
  },
  {
    icon: 'groups',
    title: 'Participación Comunitaria',
    desc: 'Promover la participación de la UNESUR en actividades comunitarias.',
  },
  {
    icon: 'precision_manufacturing',
    title: 'Asesoría Técnica',
    desc: 'Asesoría técnica para los productores agropecuarios, la industria, el comercio y la administración pública y privada para una agricultura sustentable y desarrollo endógeno.',
  },
  {
    icon: 'eco',
    title: 'Educación Ambiental',
    desc: 'Fortalecer la educación ambiental, la identidad cultural, la prevención en salud y la participación comunitaria.',
  },
  {
    icon: 'auto_stories',
    title: 'Saberes Populares',
    desc: 'Promover el reconocimiento y valoración de los saberes populares.',
  },
  {
    icon: 'emoji_people',
    title: 'Desarrollo Socio Cultural',
    desc: 'Producir respuestas pertinentes con atención a los procesos de desarrollo socio cultural, deportivo, recreativos, de asistencia técnica, agrícola, de información y comunicación.',
  },
];

const COORDINATION_UNITS = [
  {
    title: 'Gestión Social',
    desc: 'Responsable de organización y verificación de todas las actividades programadas por la UNIPRODEX.',
    icon: 'groups',
  },
  {
    title: 'Selección, Planificación y Organización',
    desc: 'Seleccionar, planificar y organizar todas las actividades y estrategias que se llevan a cabo.',
    icon: 'task_alt',
  },
  {
    title: 'Asesoría y Acompañamiento Técnico',
    desc: 'Orientar a través de un equipo multidisciplinario, las necesidades de atención socioproductivas.',
    icon: 'support_agent',
  },
  {
    title: 'Asesoría Legal',
    desc: 'Orientar inquietudes hacia los mecanismos o procedimientos legales para solución de problemas.',
    icon: 'gavel',
  },
  {
    title: 'Formación, Capacitación y Adiestramiento',
    desc: 'Fortalecer conocimientos, habilidades y experiencias para el desarrollo efectivo de la gestión comunitaria.',
    icon: 'menu_book',
  },
  {
    title: 'Formulación y Evaluación de Proyectos',
    desc: 'Asesorar a las comunidades en la formulación de proyectos sociales, productivos y comunitarios.',
    icon: 'assessment',
  },
  {
    title: 'Banco de Proyectos',
    desc: 'Recibir y canalizar los proyectos emitidos por las diferentes organizaciones de la Zona Sur del Lago.',
    icon: 'folder_open',
  },
];

const RURAL_FUNCTIONS = [
  'Elevar la calidad de vida de los habitantes de la comunidad rural, planificando y aplicando los conocimientos teóricos-prácticos de investigación, docencia y extensión.',
  'Aplicar diagnósticos participativos que determinen el nivel de conocimientos sobre el desarrollo rural.',
  'Elaborar programas de capacitación rural, en función de las necesidades de conocimientos determinados.',
  'Planificar acciones educativas no formales que permitan compartir conocimientos teóricos-prácticos.',
  'Fortalecer acciones intra e interinstitucionales, académicas, de investigación y de extensión.',
  'Dirigir esfuerzos de docencia, investigación y extensión para mejorar el uso y conservación de los recursos naturales.',
  'Desarrollar programas de capacitación sobre mercados locales para la comercialización directa.',
  'Fomentar el desarrollo de proyectos que promueva la nueva ruralidad.',
  'Promover la transferencia e innovación tecnológica con la participación activa de las comunidades rurales.',
];

const MUSIC_GROUPS = [
  'Conjunto Criollo',
  'Grupo de Cuerdas',
  'Orfeón Universitario',
  'Grupo de Gaitas',
  'Grupo Danzas Folklóricas UNESUR',
];

const CULTURE_PROGRAMS = [
  {
    category: 'Comunicacional',
    programs: [
      'Publicaciones periódicas',
      'Programa radial',
    ],
  },
  {
    category: 'Socio-Cultural',
    programs: [
      'Formación artística para la comunidad universitaria',
      'Formación para la comunidad extra-universitaria',
      'Promoción de la historia local',
      'Divulgación de las artes plásticas',
      'Fomento de la artesanía local',
      'Implementación de la literatura como herramienta de enseñanza-aprendizaje',
      'Audiovisual para la proyección de material cultural',
      'Plan de divulgación del quehacer cultural',
    ],
  },
];

export function useExtension() {
  return {
    activities: ACTIVITIES,
    coordinationUnits: COORDINATION_UNITS,
    ruralFunctions: RURAL_FUNCTIONS,
    musicGroups: MUSIC_GROUPS,
    culturePrograms: CULTURE_PROGRAMS,
  };
}
