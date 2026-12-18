import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

// Pins the Universidad section pages and their sidebar entries.
const read = (relative) => readFileSync(new URL(`../${relative}`, import.meta.url), 'utf8');
const exists = (relative) => existsSync(new URL(`../${relative}`, import.meta.url));

const PAGES = [
  {
    slug: 'mision-vision',
    page: 'MisionYVisionPage',
    section: 'MisionYVision',
    label: 'Misión y Visión',
  },
  {
    slug: 'objetivos-institucionales',
    page: 'ObjetivosInstitucionalesPage',
    section: 'ObjetivosInstitucionales',
    label: 'Objetivos Institucionales',
  },
  {
    slug: 'simbolos',
    page: 'SimbolosPage',
    section: 'Simbolos',
    label: 'Símbolos',
  },
  {
    slug: 'importancia-sur-del-lago',
    page: 'ImportanciaSurDelLagoPage',
    section: 'ImportanciaSurDelLago',
    label: 'Importancia para el Sur del Lago',
  },
  {
    slug: 'sedes',
    page: 'SedesPage',
    section: 'Sedes',
    label: 'Sedes',
  },
];

test('section components are individual pages accessible from the sidebar', () => {
  const app = read('src/App.tsx');
  const nav = read('src/components/navigation/navConfig.ts');

  for (const { slug, page, section, label } of PAGES) {
    const pagePath = `src/components/Universidad/${page}.tsx`;
    assert.ok(exists(pagePath), `missing page component: ${pagePath}`);

    const pageSrc = read(pagePath);
    assert.ok(pageSrc.includes(`<${section} />`), `${page} should render <${section} />`);

    assert.ok(
      app.includes(`from './components/Universidad/${page}'`),
      `App should import ${page}`
    );
    assert.ok(
      app.includes(`path: 'universidad/${slug}', element: <${page} />`),
      `App should route /universidad/${slug} to <${page} />`
    );
    assert.ok(
      nav.includes(`path: '/universidad/${slug}'`),
      `navConfig should link /universidad/${slug}`
    );
    assert.ok(
      nav.includes(`label: '${label}'`),
      `navConfig should label the sidebar entry ${label}`
    );
  }
});
