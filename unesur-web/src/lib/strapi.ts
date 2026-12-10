// Strapi CMS data-access layer for unesur-web.
// Uses only the native fetch API; no extra dependencies.

export const STRAPI_URL: string =
  import.meta.env.VITE_STRAPI_URL ?? 'http://localhost:1337';

// Mirrors the `cargo` enumeration of the Strapi `autoridad` collection type
// (unesur-strapi/src/api/autoridad/content-types/autoridad/schema.json).
export type AutoridadCargo =
  | 'Rector'
  | 'Secretario General'
  | 'Vicerrector Académico'
  | 'Vicerrector Administrativo'
  | 'Director'
  | 'Coordinador';

export interface AutoridadFoto {
  url: string;
  alternativeText?: string;
}

export interface Autoridad {
  id: number;
  nombre: string;
  apellido: string;
  cargo: AutoridadCargo;
  dependencia?: string;
  email?: string;
  telefono?: string;
  foto: AutoridadFoto | null;
  biografia?: string;
  cargoGaceta?: string;
  fechaInicio?: string;
  fechaFin?: string;
  orden: number;
  activo: boolean;
  slug: string;
}

// Raw Strapi collection envelope (data + pagination meta).
export interface StrapiList<T> {
  data: T[];
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

const AUTORIDADES_QUERY =
  '/api/autoridades?populate=foto&sort=orden:asc&filters[activo][$eq]=true&pagination[pageSize]=100';

// Fetch the active university authorities, ordered by `orden` ascending.
export async function getAutoridades(signal?: AbortSignal): Promise<Autoridad[]> {
  let response: Response;
  try {
    response = await fetch(`${STRAPI_URL}${AUTORIDADES_QUERY}`, { signal });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new Error('No se pudo conectar con el servidor de contenidos. Intente de nuevo.');
  }
  if (!response.ok) {
    throw new Error('No se pudieron cargar las autoridades. Intente de nuevo.');
  }
  const payload: unknown = await response.json();
  return extractItems(payload)
    .map(normalizeAutoridad)
    .sort((a, b) => a.orden - b.orden);
}

// Join STRAPI_URL with a media path; absolute URLs pass through untouched.
export function strapiMediaUrl(path?: string | null): string {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path)) return path;
  return `${STRAPI_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

// Accept either a bare array or a `{ data: [...] }` envelope.
function extractItems(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (typeof payload === 'object' && payload !== null && 'data' in payload) {
    const data = (payload as { data: unknown }).data;
    return Array.isArray(data) ? data : [];
  }
  return [];
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function asNumber(value: unknown, fallback = 0): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  const parsed = typeof value === 'string' ? Number(value) : NaN;
  return Number.isFinite(parsed) ? parsed : fallback;
}

// Strapi v4 nests entry fields under `attributes`; v5 returns them flat.
// This normalizer tolerates both shapes.
function normalizeAutoridad(raw: unknown): Autoridad {
  const record =
    typeof raw === 'object' && raw !== null ? (raw as Record<string, unknown>) : {};
  const attributes = record['attributes'];
  const fields =
    typeof attributes === 'object' && attributes !== null
      ? (attributes as Record<string, unknown>)
      : record;
  return {
    id: asNumber(record['id']),
    nombre: asString(fields['nombre']),
    apellido: asString(fields['apellido']),
    cargo: asString(fields['cargo']) as AutoridadCargo,
    dependencia: asString(fields['dependencia']) || undefined,
    email: asString(fields['email']) || undefined,
    telefono: asString(fields['telefono']) || undefined,
    foto: normalizeFoto(fields['foto']),
    biografia: asString(fields['biografia']) || undefined,
    cargoGaceta: asString(fields['cargoGaceta']) || undefined,
    fechaInicio: asString(fields['fechaInicio']) || undefined,
    fechaFin: asString(fields['fechaFin']) || undefined,
    orden: asNumber(fields['orden']),
    activo: fields['activo'] !== false,
    slug: asString(fields['slug']),
  };
}

// v4 single media: `{ data: { attributes: { url } } | null }`.
// v5 single media: `{ url, alternativeText } | null`.
function normalizeFoto(value: unknown): AutoridadFoto | null {
  if (value === null || value === undefined) return null;
  let node: unknown = value;
  if (typeof node === 'object' && 'data' in (node as Record<string, unknown>)) {
    node = (node as { data: unknown }).data;
    if (node === null || node === undefined) return null;
  }
  if (typeof node !== 'object' || node === null) return null;
  const media = node as Record<string, unknown>;
  const attributes = media['attributes'];
  const fields =
    typeof attributes === 'object' && attributes !== null
      ? (attributes as Record<string, unknown>)
      : media;
  const url = asString(fields['url']);
  if (!url) return null;
  const alternativeText = asString(fields['alternativeText']);
  return alternativeText ? { url, alternativeText } : { url };
}

// Mirrors the Strapi `decreto-creacion` single type
// (unesur-strapi/src/api/decreto-creacion/content-types/decreto-creacion/schema.json).
export interface DecretoCreacionImagen {
  url: string;
  alternativeText?: string;
}

export interface DecretoCreacion {
  titulo: string;
  numeroDecreto?: string;
  fechaPublicacion?: string;
  gacetaOficial?: string;
  textoCompleto: string;
  considerandos?: string;
  articulos?: string;
  imagen: DecretoCreacionImagen | null;
  slug: string;
}

const DECRETO_QUERY = '/api/decreto-creacion?populate=imagenDecreto';

// Fetch the university creation decree single type.
// Resolves to null when the entry is absent (e.g. draft unpublished).
export async function getDecretoCreacion(signal?: AbortSignal): Promise<DecretoCreacion | null> {
  let response: Response;
  try {
    response = await fetch(`${STRAPI_URL}${DECRETO_QUERY}`, { signal });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new Error('No se pudo conectar con el servidor de contenidos. Intente de nuevo.');
  }
  if (!response.ok) {
    throw new Error('No se pudo cargar el decreto de creación. Intente de nuevo.');
  }
  const payload: unknown = await response.json();
  const single = extractSingle(payload);
  if (single === null) return null;
  return normalizeDecreto(single);
}

// Accept a `{ data: object | null }` single-type envelope (or a bare object).
function extractSingle(payload: unknown): unknown | null {
  if (payload === null || payload === undefined) return null;
  if (typeof payload === 'object' && 'data' in (payload as Record<string, unknown>)) {
    const data = (payload as { data: unknown }).data;
    if (data === null || data === undefined) return null;
    return data;
  }
  return payload;
}

// Richtext arrives either as a markdown string or as a Strapi blocks array.
// Flatten both shapes preserving paragraph breaks and inline markdown marks
// (bold/italic/code/strikethrough) plus block prefixes for headings,
// lists and quotes so the lightweight renderer can display formatting.
function normalizeRichText(value: unknown): string {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) {
    const paragraphs: string[] = [];
    for (const block of value) {
      const text = blockText(block).trim();
      if (text) paragraphs.push(text);
    }
    return paragraphs.join('\n\n');
  }
  return '';
}

// Wrap a raw text node with markdown markers for every inline mark it carries.
// Empty nodes stay empty so no stray marker runs (****) leak into the output.
function applyInlineMarks(text: string, record: Record<string, unknown>): string {
  if (!text) return '';
  let result = text;
  if (record['code'] === true) result = `\`${result}\``;
  if (record['bold'] === true) result = `**${result}**`;
  if (record['italic'] === true) result = `*${result}*`;
  if (record['strikethrough'] === true || record['strike'] === true) {
    result = `~~${result}~~`;
  }
  return result;
}

function isBlockRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null) return false;
  const type = (value as Record<string, unknown>)['type'];
  return (
    type === 'paragraph' ||
    type === 'heading' ||
    type === 'list' ||
    type === 'list-item' ||
    type === 'quote' ||
    type === 'code' ||
    type === 'link' ||
    type === 'text' ||
    type === 'image'
  );
}

function childrenOf(record: Record<string, unknown>): unknown[] {
  return Array.isArray(record['children']) ? (record['children'] as unknown[]) : [];
}

// Join child blocks with a newline only when a block-level child follows
// inline content (e.g. a nested list inside a list-item); inline nodes join
// without a separator so "Hello " + "world" never breaks apart.
function joinChildren(children: unknown[]): string {
  let result = '';
  for (const child of children) {
    const text = blockText(child);
    if (!text) continue;
    const needsNewline =
      result !== '' &&
      !result.endsWith('\n') &&
      isBlockRecord(child) &&
      (child as Record<string, unknown>)['type'] !== 'text' &&
      (child as Record<string, unknown>)['type'] !== 'link';
    result += (needsNewline ? '\n' : '') + text;
  }
  return result;
}

function blockText(node: unknown): string {
  if (typeof node === 'string') return node;
  if (Array.isArray(node)) return node.map(blockText).join('');
  if (typeof node === 'object' && node !== null) {
    const record = node as Record<string, unknown>;
    if (typeof record['text'] === 'string') {
      return applyInlineMarks(record['text'], record);
    }
    const children = childrenOf(record);
    switch (record['type']) {
      case 'heading': {
        const level = typeof record['level'] === 'number' ? record['level'] : 1;
        const clamped = Math.min(Math.max(level, 1), 6);
        return `${'#'.repeat(clamped)} ${joinChildren(children)}`;
      }
      case 'list': {
        const ordered = record['format'] === 'ordered';
        const items = children
          .map((child) => blockText(child).trim())
          .filter(Boolean)
          .map((item) => (ordered ? `1. ${item}` : `- ${item}`));
        return items.join('\n');
      }
      case 'list-item':
        return joinChildren(children);
      case 'quote': {
        const inner = joinChildren(children);
        return inner
          .split('\n')
          .map((line) => `> ${line}`)
          .join('\n');
      }
      case 'code':
        return joinChildren(children);
      case 'link': {
        const url = typeof record['url'] === 'string' ? record['url'] : '';
        const label = joinChildren(children);
        if (!url || !label) return label;
        return `[${label}](${url})`;
      }
      case 'image':
        return '';
      default:
        if (children.length > 0) return joinChildren(children);
        return '';
    }
  }
  return '';
}

// Mirrors the Strapi `resena-historica` collection type
// (unesur-strapi/src/api/resena-historica/content-types/resena-historica/schema.json).
export interface ResenaHistoricaImagen {
  url: string;
  alternativeText?: string;
}

export interface ResenaHistorica {
  id: number;
  titulo: string;
  contenido: string;
  imagen: ResenaHistoricaImagen | null;
  orden: number;
  slug: string;
}

const RESENA_HISTORICA_QUERY =
  '/api/resena-historicas?populate=imagenPrincipal&sort=orden:asc&pagination[pageSize]=100';

// Fetch the university historical review entries, ordered by `orden` ascending.
export async function getResenasHistoricas(signal?: AbortSignal): Promise<ResenaHistorica[]> {
  let response: Response;
  try {
    response = await fetch(`${STRAPI_URL}${RESENA_HISTORICA_QUERY}`, { signal });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new Error('No se pudo conectar con el servidor de contenidos. Intente de nuevo.');
  }
  if (!response.ok) {
    throw new Error('No se pudo cargar la reseña histórica. Intente de nuevo.');
  }
  const payload: unknown = await response.json();
  return extractItems(payload)
    .map(normalizeResenaHistorica)
    .sort((a, b) => a.orden - b.orden);
}

// Fetch a single historical review entry by slug (falls back to numeric id).
// Resolves to null when the entry is absent (e.g. draft unpublished).
export async function getResenaHistorica(
  identifier: string,
  signal?: AbortSignal
): Promise<ResenaHistorica | null> {
  const filter = /^\d+$/.test(identifier)
    ? `filters[id][$eq]=${identifier}`
    : `filters[slug][$eq]=${encodeURIComponent(identifier)}`;
  let response: Response;
  try {
    response = await fetch(
      `${STRAPI_URL}/api/resena-historicas?${filter}&populate=imagenPrincipal&pagination[pageSize]=1`,
      { signal }
    );
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new Error('No se pudo conectar con el servidor de contenidos. Intente de nuevo.');
  }
  if (!response.ok) {
    throw new Error('No se pudo cargar la reseña histórica. Intente de nuevo.');
  }
  const payload: unknown = await response.json();
  const items = extractItems(payload);
  if (items.length === 0) return null;
  return normalizeResenaHistorica(items[0]);
}

// Strapi v4 nests collection fields under `attributes`; v5 returns them flat.
// This normalizer tolerates both shapes.
function normalizeResenaHistorica(raw: unknown): ResenaHistorica {
  const record =
    typeof raw === 'object' && raw !== null ? (raw as Record<string, unknown>) : {};
  const attributes = record['attributes'];
  const fields =
    typeof attributes === 'object' && attributes !== null
      ? (attributes as Record<string, unknown>)
      : record;
  return {
    id: asNumber(record['id']),
    titulo: asString(fields['titulo']),
    contenido: normalizeRichText(fields['contenido']),
    imagen: normalizeFoto(fields['imagenPrincipal']),
    orden: asNumber(fields['orden']),
    slug: asString(fields['slug']),
  };
}

// Mirrors the `tipo` enumeration of the Strapi `sede` collection type
// (unesur-strapi/src/api/sede/content-types/sede/schema.json).
export type SedeTipo = 'Sede principal' | 'Núcleo' | 'Sede';

export interface Sede {
  id: number;
  nombre: string;
  tipo: SedeTipo;
  ubicacion?: string;
  orden: number;
  activo: boolean;
}

const SEDES_QUERY =
  '/api/sedes?sort=orden:asc&filters[activo][$eq]=true&pagination[pageSize]=100';

// Fetch the university campuses, ordered by `orden` ascending.
export async function getSedes(signal?: AbortSignal): Promise<Sede[]> {
  let response: Response;
  try {
    response = await fetch(`${STRAPI_URL}${SEDES_QUERY}`, { signal });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new Error('No se pudo conectar con el servidor de contenidos. Intente de nuevo.');
  }
  if (!response.ok) {
    throw new Error('No se pudieron cargar las sedes. Intente de nuevo.');
  }
  const payload: unknown = await response.json();
  return extractItems(payload)
    .map(normalizeSede)
    .sort((a, b) => a.orden - b.orden);
}

// Strapi v4 nests collection fields under `attributes`; v5 returns them flat.
function normalizeSede(raw: unknown): Sede {
  const record =
    typeof raw === 'object' && raw !== null ? (raw as Record<string, unknown>) : {};
  const attributes = record['attributes'];
  const fields =
    typeof attributes === 'object' && attributes !== null
      ? (attributes as Record<string, unknown>)
      : record;
  return {
    id: asNumber(record['id']),
    nombre: asString(fields['nombre']),
    tipo: asString(fields['tipo']) as SedeTipo,
    ubicacion: asString(fields['ubicacion']) || undefined,
    orden: asNumber(fields['orden']),
    activo: fields['activo'] !== false,
  };
}

// Mirrors the Strapi `contacto` single type
// (unesur-strapi/src/api/contacto/content-types/contacto/schema.json).
export interface Contacto {
  direccionPrincipal?: string;
  direccionRectorado?: string;
  telefonos: string[];
  instagram?: string;
  facebook?: string;
  youtube?: string;
  email?: string;
}

const CONTACTO_QUERY = '/api/contacto';

// Fetch the institutional contact single type.
// Resolves to null when the entry is absent (e.g. draft unpublished).
export async function getContacto(signal?: AbortSignal): Promise<Contacto | null> {
  let response: Response;
  try {
    response = await fetch(`${STRAPI_URL}${CONTACTO_QUERY}`, { signal });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new Error('No se pudo conectar con el servidor de contenidos. Intente de nuevo.');
  }
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error('No se pudo cargar la información de contacto. Intente de nuevo.');
  }
  const payload: unknown = await response.json();
  const single = extractSingle(payload);
  if (single === null) return null;
  return normalizeContacto(single);
}

// `telefonos` is a plain text field with one number per line (no Strapi
// components in this project); blank lines and padding are dropped.
function splitPhoneLines(value: unknown): string[] {
  return asString(value)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

// Strapi v4 nests single-type fields under `attributes`; v5 returns them flat.
function normalizeContacto(raw: unknown): Contacto | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const record = raw as Record<string, unknown>;
  const attributes = record['attributes'];
  const fields =
    typeof attributes === 'object' && attributes !== null
      ? (attributes as Record<string, unknown>)
      : record;
  return {
    direccionPrincipal: asString(fields['direccionPrincipal']) || undefined,
    direccionRectorado: asString(fields['direccionRectorado']) || undefined,
    telefonos: splitPhoneLines(fields['telefonos']),
    instagram: asString(fields['instagram']) || undefined,
    facebook: asString(fields['facebook']) || undefined,
    youtube: asString(fields['youtube']) || undefined,
    email: asString(fields['email']) || undefined,
  };
}

// Strapi v4 nests single-type fields under `attributes`; v5 returns them flat.
// This normalizer tolerates both shapes.
function normalizeDecreto(raw: unknown): DecretoCreacion | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const record = raw as Record<string, unknown>;
  const attributes = record['attributes'];
  const fields =
    typeof attributes === 'object' && attributes !== null
      ? (attributes as Record<string, unknown>)
      : record;
  const titulo = asString(fields['titulo']);
  const textoCompleto = normalizeRichText(fields['textoCompleto']);
  if (!titulo && !textoCompleto) return null;
  return {
    titulo,
    numeroDecreto: asString(fields['numeroDecreto']) || undefined,
    fechaPublicacion: asString(fields['fechaPublicacion']) || undefined,
    gacetaOficial: asString(fields['gacetaOficial']) || undefined,
    textoCompleto,
    considerandos: normalizeRichText(fields['considerandos']) || undefined,
    articulos: normalizeRichText(fields['articulos']) || undefined,
    imagen: normalizeFoto(fields['imagenDecreto']),
    slug: asString(fields['slug']),
  };
}
