import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Pins the Strapi contract that the Universidad landing consumes. Changing an
// enum value, an endpoint, or the generated UIDs breaks here instead of in prod.
const read = (path) => readFileSync(fileURLToPath(new URL(path, import.meta.url)), 'utf8');

const sedeSchema = JSON.parse(read('../src/api/sede/content-types/sede/schema.json'));
const contactoSchema = JSON.parse(read('../src/api/contacto/content-types/contacto/schema.json'));
const generatedTypes = read('../types/generated/contentTypes.d.ts');
const landing = read('../../unesur-web/src/components/Universidad/UniversidadLanding.tsx');
const dataLayer = read('../../unesur-web/src/lib/strapi.ts');

test('sede schema matches the contract', () => {
  assert.equal(sedeSchema.kind, 'collectionType');
  assert.equal(sedeSchema.collectionName, 'sedes');
  assert.deepEqual(sedeSchema.attributes.tipo.enum, ['Sede principal', 'Núcleo', 'Sede']);
  for (const attribute of ['nombre', 'tipo', 'ubicacion', 'orden', 'activo']) {
    assert.ok(sedeSchema.attributes[attribute], attribute);
  }
});

test('contacto schema matches the contract', () => {
  assert.equal(contactoSchema.kind, 'singleType');
  assert.equal(contactoSchema.attributes.telefonos.type, 'text');
  for (const attribute of [
    'direccionPrincipal',
    'direccionRectorado',
    'instagram',
    'facebook',
    'youtube',
    'email',
  ]) {
    assert.ok(contactoSchema.attributes[attribute], attribute);
  }
});

test('frontend grouping order and endpoints match the schema', () => {
  assert.match(landing, /SEDE_ORDER[^=]*=\s*\['Sede principal', 'Núcleo', 'Sede'\]/);
  assert.ok(
    dataLayer.includes(
      '/api/sedes?sort=orden:asc&filters[activo][$eq]=true&pagination[pageSize]=100'
    )
  );
  assert.ok(dataLayer.includes("'/api/contacto'"));
});

test('generated types register both UIDs', () => {
  for (const uid of ['api::sede.sede', 'api::contacto.contacto']) {
    assert.ok(generatedTypes.includes(uid), uid);
  }
});

test('seed content covers six sedes and the contact values', () => {
  const sedes = JSON.parse(read('../content/universidad/sedes.json'));
  const contacto = JSON.parse(read('../content/universidad/contacto.json'));
  assert.equal(sedes.length, 6);
  assert.deepEqual(
    sedes.map((sede) => sede.orden),
    [1, 2, 3, 4, 5, 6]
  );
  assert.equal(sedes.filter((sede) => sede.tipo === 'Sede principal').length, 1);
  assert.equal(contacto.telefonos.split('\n').length, 2);
  for (const field of ['direccionPrincipal', 'direccionRectorado', 'instagram', 'facebook', 'youtube']) {
    assert.ok(contacto[field], field);
  }
  assert.equal(contacto.email, undefined);
});

test('historical review content pack has four chronological entries', () => {
  const files = readdirSync(fileURLToPath(new URL('../content/resena-historica', import.meta.url)))
    .filter((file) => file.endsWith('.md') && file !== 'README.md')
    .sort();
  assert.equal(files.length, 4);
  assert.deepEqual(
    files.map((file) => Number(file.slice(0, 2))),
    [1, 2, 3, 4]
  );
});
