import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Pins the institutional copy that comes from Universidad.docx. If someone
// rewrites, summarizes, or reorders it, this fails before it ships.
const src = readFileSync(
  fileURLToPath(new URL('../src/components/Universidad/UniversidadLanding.tsx', import.meta.url)),
  'utf8'
);
const socialIconSrc = readFileSync(
  fileURLToPath(new URL('../src/components/Universidad/SocialIcon.tsx', import.meta.url)),
  'utf8'
);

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

test('landing fetches only through the two data-layer blocks', () => {
  assert.ok(!/\bfetch\(/.test(src));
  assert.ok(src.includes('getSedes') && src.includes('getContacto'));
  assert.ok(src.includes('/universidad/resena-historica'));
  // Any asset filename is fine; it just has to come from the assets folder.
  assert.match(src, /from '\.\.\/\.\.\/assets\/logo\.[a-z]+'/);
});

test('static sections never depend on the network', () => {
  const staticSections = src.slice(0, src.indexOf('const SedesBlock'));
  assert.ok(!/useEffect\(|useState\(|getSedes\(|getContacto\(/.test(staticSections));
});

// Material Symbols has no third-party brand logos, so the social marks are
// inline SVG. This pins that decision: no generic Material glyph for a network.
test('social networks use their own monochrome mark', () => {
  assert.ok(!/icon: '(public|groups|share)'/.test(src));
  for (const brand of ['instagram', 'facebook', 'youtube']) {
    assert.ok(src.includes(`brand: '${brand}'`), brand);
    assert.ok(socialIconSrc.includes(`${brand}:`), brand);
  }
  assert.ok(socialIconSrc.includes('fill="currentColor"'));
  assert.ok(socialIconSrc.includes('viewBox="0 0 24 24"'));
});
