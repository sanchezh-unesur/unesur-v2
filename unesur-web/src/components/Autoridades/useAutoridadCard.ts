import { strapiMediaUrl, type Autoridad } from '../../lib/strapi';

// Initials fallback shown when the authority has no photo.
function getInitials(authority: Autoridad): string {
  const first = authority.nombre.trim().charAt(0);
  const last = authority.apellido.trim().charAt(0);
  return `${first}${last}`.toUpperCase() || 'UN';
}

// Plain-text biography preview; collapses runs of whitespace.
function getBiographyPreview(biography?: string): string {
  if (!biography) return '';
  return biography.replace(/\s+/g, ' ').trim();
}

export function useAutoridadCard(authority: Autoridad) {
  const fullName = `${authority.nombre} ${authority.apellido}`.trim();
  const photoUrl = authority.foto ? strapiMediaUrl(authority.foto.url) : '';
  const biography = getBiographyPreview(authority.biografia);
  const initials = getInitials(authority);

  return { fullName, photoUrl, biography, initials };
}
