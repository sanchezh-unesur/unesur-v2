const INSTITUTIONAL_NAME =
  'Universidad Nacional Experimental Sur del Lago «Jesús María Semprúm»';

const EXTRACTO =
  'La Universidad Nacional Experimental Sur del Lago «Jesús María Semprúm» (UNESUR) es una institución pública de educación universitaria creada para contribuir a la formación de profesionales y al desarrollo de la región Sur del Lago de Maracaibo. Su sede administrativa está en Santa Bárbara del Zulia, municipio Colón, estado Zulia.';

const BADGES = ['UNESUR', 'Institución pública', '8 de mayo de 2000'];

const DATOS_GENERALES: ReadonlyArray<{ label: string; value: string }> = [
  { label: 'Nombre completo', value: INSTITUTIONAL_NAME },
  { label: 'Siglas', value: 'UNESUR' },
  {
    label: 'Naturaleza',
    value: 'Institución pública de educación universitaria experimental',
  },
  { label: 'Creación como universidad pública', value: '8 de mayo de 2000' },
  {
    label: 'Ubicación',
    value: 'Santa Bárbara del Zulia, municipio Colón, estado Zulia, Venezuela',
  },
  { label: 'Lema institucional', value: '«Somos la Universidad que Forma y Produce»' },
];

export function useUniversidadLanding() {
  return {
    institutionalName: INSTITUTIONAL_NAME,
    extracto: EXTRACTO,
    badges: BADGES,
    datosGenerales: DATOS_GENERALES,
  };
}
