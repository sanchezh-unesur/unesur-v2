import logoUnesur from '../../assets/logo.jpg';

const SIMBOLO_NOMBRE =
  'El nombre «Universidad Nacional Experimental Sur del Lago “Jesús María Semprúm”» representa la naturaleza pública y experimental de la institución, su ubicación geográfica y su denominación distintiva.';

const SIMBOLO_LEMA =
  '«Somos la Universidad que Forma y Produce» — Refleja la relación entre la preparación académica y el desarrollo productivo, y la importancia de vincular el conocimiento universitario con las necesidades económicas y sociales de la región.';

const SIMBOLO_LOGO =
  'Composición gráfica con elementos geométricos en tonos azules y grises, una figura blanca central y franjas verdes en la parte inferior, acompañada por las siglas UNESUR. Se utiliza en documentos, publicaciones, comunicaciones y materiales de las actividades universitarias.';

export function useSimbolos() {
  return {
    simboloNombre: SIMBOLO_NOMBRE,
    simboloLema: SIMBOLO_LEMA,
    simboloLogo: SIMBOLO_LOGO,
    logoUnesur,
  };
}
