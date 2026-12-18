import type { SidebarSection } from '../Sidebar';

export type NavLeaf = { label: string; icon: string; path: string };

export type NavSection =
  | {
      id: SidebarSection;
      label: string;
      path: string;
      items: NavLeaf[];
      kind?: 'nav' | 'filters';
    }
  | {
      id: 'academia';
      label: string;
      children: NavSection[];
    };

type NavSectionLeaf = Extract<NavSection, { id: SidebarSection }>;

export type NavSectionGroup = Extract<NavSection, { id: 'academia' }>;

export const navConfig: NavSection[] = [
  {
    id: 'universidad',
    label: 'Universidad',
    path: '/',
    items: [
      { label: 'Autoridades', icon: 'groups', path: '/universidad/autoridades' },
      { label: 'Decreto de Creación', icon: 'description', path: '/universidad/decreto-creacion' },
      { label: 'Reseña Histórica', icon: 'history_edu', path: '/universidad/resena-historica' },
      { label: 'Misión y Visión', icon: 'lightbulb', path: '/universidad/mision-vision' },
      { label: 'Objetivos Institucionales', icon: 'groups', path: '/universidad/objetivos-institucionales' },
      { label: 'Símbolos', icon: 'school', path: '/universidad/simbolos' },
      { label: 'Importancia para el Sur del Lago', icon: 'place', path: '/universidad/importancia-sur-del-lago' },
      { label: 'Sedes', icon: 'location_city', path: '/universidad/sedes' },
    ],
    kind: 'nav',
  },
  {
    id: 'academia',
    label: 'Academia',
    children: [
      {
        id: 'academia-pregrado',
        label: 'Pregrado',
        path: '/academia',
        items: [{ label: 'Oferta Académica', icon: 'school', path: '/academia' }],
      },
      {
        id: 'academia-postgrado',
        label: 'Postgrado',
        path: '/postgrado',
        items: [
          { label: 'Oferta Académica', icon: 'school', path: '/postgrado/oferta-academica' },
        ],
      },
    ],
  },
  { id: 'investigacion', label: 'Investigación', path: '/investigacion', items: [
    { label: 'Creación Intelectual', icon: 'lightbulb', path: '/investigacion/creacion-intelectual' },
    { label: 'Curso no Conducente', icon: 'menu_book', path: '/investigacion/curso-no-conducente' },
    { label: 'Centro de Investigación', icon: 'science', path: '/investigacion/centro-investigacion' },
    { label: 'Ediciones y Publicaciones', icon: 'edit_document', path: '/investigacion/ediciones-publicaciones' },
    { label: 'Jardín Botánico', icon: 'yard', path: '/investigacion/jardin-botanico' },
  ], kind: 'nav' },
  { id: 'extension', label: 'Extensión', path: '/extension', items: [], kind: 'nav' },
  { id: 'fondo-editorial', label: 'Fondo Editorial', path: '/fondo-editorial', items: [], kind: 'filters' },
  { id: 'campus-virtual', label: 'Campus Virtual', path: '/campus-virtual', items: [], kind: 'nav' },
];

export const getActiveSection = (currentPath: string): SidebarSection => {
  if (currentPath.startsWith('/postgrado')) return 'academia-postgrado';
  if (currentPath.startsWith('/academia')) return 'academia-pregrado';
  const firstSegment = currentPath.split('/')[1];
  if (
    firstSegment === 'investigacion' ||
    firstSegment === 'extension' ||
    firstSegment === 'fondo-editorial' ||
    firstSegment === 'campus-virtual'
  ) {
    return firstSegment;
  }
  return 'universidad';
};

const findLeafSection = (target: SidebarSection): NavSectionLeaf | undefined => {
  const visit = (sections: NavSection[]): NavSectionLeaf | undefined => {
    for (const section of sections) {
      if ('children' in section) {
        const child = visit(section.children);
        if (child) return child;
      } else if (section.id === target) {
        return section;
      }
    }
    return undefined;
  };
  return visit(navConfig);
};

export const getNavSection = findLeafSection;

export const hasNestedContent = (section: SidebarSection): boolean => {
  const leaf = findLeafSection(section);
  return leaf ? leaf.items.length > 0 || leaf.kind === 'filters' : false;
};