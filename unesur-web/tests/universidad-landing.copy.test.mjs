import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Pins the institutional copy that comes from Universidad.docx. If someone
// rewrites, summarizes, or reorders it, this fails before it ships.
const componentsDir = fileURLToPath(
  new URL('../src/components/Universidad/', import.meta.url)
);
const componentFiles = readdirSync(componentsDir).filter(
  (name) => name.endsWith('.tsx') || name.endsWith('.ts')
);
const sources = Object.fromEntries(
  componentFiles.map((name) => [name, readFileSync(join(componentsDir, name), 'utf8')])
);
const src = componentFiles.map((name) => sources[name]).join('\n');
const socialIconSrc = sources['SocialIcon.tsx'];
const indexSrc = readFileSync(
  new URL('../src/components/Index.tsx', import.meta.url),
  'utf8'
);

const STATIC_COMPONENTS = [
  'UniversidadLanding.tsx',
  'MisionYVision.tsx',
  'ObjetivosInstitucionales.tsx',
  'Simbolos.tsx',
  'ImportanciaSurDelLago.tsx',
];

const texts = [
  'La Universidad Nacional Experimental Sur del Lago «Jesús María Semprúm» (UNESUR) es una institución pública de educación universitaria creada para contribuir a la formación de profesionales y al desarrollo de la región Sur del Lago de Maracaibo. Su sede administrativa está en Santa Bárbara del Zulia, municipio Colón, estado Zulia.',
  'Universidad Nacional Experimental Sur del Lago «Jesús María Semprúm»',
  'Institución pública de educación universitaria experimental',
  '8 de mayo de 2000',
  'Santa Bárbara del Zulia, municipio Colón, estado Zulia, Venezuela',
  '«Somos la Universidad que Forma y Produce»',
  'La misión de UNESUR se fundamenta en la formación profesional de calidad, la creación humana, la responsabilidad ética y social y la interacción permanente con las comunidades.',
  'En esencia, su misión es formar profesionales integrales, capaces de utilizar sus conocimientos y habilidades para contribuir al progreso de la región y del país, mediante la docencia, la investigación y la participación comunitaria.',
  'La visión de UNESUR es consolidarse como una institución universitaria de referencia nacional en las actividades académicas, científicas y de investigación, especialmente en el sector agropecuario.',
  'Contribuir a la preparación académica, profesional y humana de los jóvenes, promoviendo valores éticos, responsabilidad social y compromiso ciudadano.',
  'Trabajar con las comunidades para identificar sus necesidades, limitaciones y potencialidades, promoviendo soluciones mediante la educación y el conocimiento.',
  'El nombre «Universidad Nacional Experimental Sur del Lago \u201cJesús María Semprúm\u201d» representa la naturaleza pública y experimental de la institución, su ubicación geográfica y su denominación distintiva.',
  '«Somos la Universidad que Forma y Produce» — Refleja la relación entre la preparación académica y el desarrollo productivo, y la importancia de vincular el conocimiento universitario con las necesidades económicas y sociales de la región.',
  'Composición gráfica con elementos geométricos en tonos azules y grises, una figura blanca central y franjas verdes en la parte inferior, acompañada por las siglas UNESUR. Se utiliza en documentos, publicaciones, comunicaciones y materiales de las actividades universitarias.',
  'UNESUR es mucho más que un centro de formación académica: es un espacio de desarrollo, investigación y transformación social para los habitantes del Sur del Lago. Permite que jóvenes y adultos accedan a estudios universitarios, disminuyendo las dificultades de trasladarse a otras ciudades para estudiar.',
];

test('verbatim institutional copy is present', () => {
  for (const text of texts) assert.ok(src.includes(text), `missing: ${text.slice(0, 60)}`);
});

test('Bandera e himno omitted and no duplicated narrative', () => {
  assert.ok(!/Bandera|himno/i.test(src));
  assert.ok(!/1982|1\.761|36\.945|UNISUR|Decreto Presidencial/.test(src));
});

test('content lives in individual section components, not in the landing', () => {
  for (const file of [
    'MisionYVision.tsx',
    'ObjetivosInstitucionales.tsx',
    'Simbolos.tsx',
    'ImportanciaSurDelLago.tsx',
    'Sedes.tsx',
    'ContactoFooter.tsx',
  ]) {
    assert.ok(componentFiles.includes(file), `missing component: ${file}`);
  }
  const landing = sources['UniversidadLanding.tsx'];
  for (const name of [
    'MisionYVision',
    'ObjetivosInstitucionales',
    'Simbolos',
    'ImportanciaSurDelLago',
    'Sedes',
  ]) {
    assert.ok(!landing.includes(`<${name} />`), `landing should not render <${name} />`);
  }
});

test('contact is the general layout footer, not a landing section', () => {
  assert.match(sources['ContactoFooter.tsx'], /<footer\b/);
  assert.ok(indexSrc.includes("import ContactoFooter from './Universidad/ContactoFooter';"));
  assert.ok(indexSrc.includes('<ContactoFooter />'));
  assert.ok(
    indexSrc.indexOf('<ContactoFooter />') > indexSrc.indexOf('<Outlet />'),
    'footer should render in the app shell after the routed page'
  );
  assert.ok(
    /<main[^>]*>[\s\S]*<Outlet \/>[\s\S]*<ContactoFooter \/>[\s\S]*<\/main>/.test(indexSrc),
    'footer should live inside the main scroll container under the routed page'
  );
  assert.ok(!sources['UniversidadLanding.tsx'].includes('ContactoFooter'));
});

test('landing fetches only through the two data-layer blocks', () => {
  assert.ok(!/\bfetch\(/.test(src));
  assert.ok(sources['useSedes.ts'].includes('getSedes'));
  assert.ok(sources['useContactoFooter.ts'].includes('getContacto'));
  assert.ok(sources['UniversidadLanding.tsx'].includes('/universidad/resena-historica'));
  // Any asset filename is fine; it just has to come from the assets folder.
  assert.match(sources['useSimbolos.ts'], /from '\.\.\/\.\.\/assets\/logo\.[a-z]+'/);
});

test('static sections never depend on the network', () => {
  for (const file of STATIC_COMPONENTS) {
    assert.ok(
      !/useEffect\(|useState\(|getSedes\(|getContacto\(/.test(sources[file]),
      `${file} should stay static`
    );
  }
});

// Material Symbols has no third-party brand logos, so the social marks are
// inline SVG. This pins that decision: no generic Material glyph for a network.
test('social networks use their own monochrome mark', () => {
  const contact = sources['ContactoFooter.tsx'];
  const contactLogic = sources['useContactoFooter.ts'];
  assert.ok(!/icon: '(public|groups|share)'/.test(contact + contactLogic));
  for (const brand of ['instagram', 'facebook', 'youtube']) {
    assert.ok(contactLogic.includes(`brand: '${brand}'`), brand);
    assert.ok(socialIconSrc.includes(`${brand}:`), brand);
  }
  assert.ok(socialIconSrc.includes('fill="currentColor"'));
  assert.ok(socialIconSrc.includes('viewBox="0 0 24 24"'));
});
