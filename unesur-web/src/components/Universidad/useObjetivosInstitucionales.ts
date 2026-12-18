const OBJETIVOS: ReadonlyArray<string> = [
  'Contribuir a la preparación académica, profesional y humana de los jóvenes, promoviendo valores éticos, responsabilidad social y compromiso ciudadano.',
  'Estimular la investigación científica, la creación intelectual y el desarrollo de conocimientos que contribuyan al progreso de Venezuela.',
  'Participar en el crecimiento de la región Sur del Lago mediante proyectos educativos, productivos y comunitarios.',
  'Promover la conservación, protección y recuperación de los recursos naturales, fomentando una cultura de responsabilidad ambiental.',
  'Impulsar estudios sobre la realidad de las zonas fronterizas y promover la integración entre las comunidades de territorios cercanos.',
  'Establecer relaciones de cooperación con empresas, productores y organizaciones para desarrollar proyectos que contribuyan al crecimiento económico regional.',
  'Trabajar con las comunidades para identificar sus necesidades, limitaciones y potencialidades, promoviendo soluciones mediante la educación y el conocimiento.',
];

export function useObjetivosInstitucionales() {
  return { objetivos: OBJETIVOS };
}
