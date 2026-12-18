import {
  strapiMediaUrl,
  type ResenaHistorica as ResenaHistoricaData,
} from '../../lib/strapi';

const isImageUrl = (url: string): boolean =>
  /\.(png|jpe?g|gif|webp|svg|bmp|avif)(\?.*)?$/i.test(url);

export function useResenaTimelineCard(
  entry: ResenaHistoricaData,
  position: number
) {
  const imageUrl = entry.imagen ? strapiMediaUrl(entry.imagen.url) : '';
  const showImage = Boolean(imageUrl && isImageUrl(entry.imagen?.url ?? ''));
  const badge = String(position).padStart(2, '0');
  const detailPath = `/universidad/resena-historica/${entry.slug || entry.id}`;

  return { imageUrl, showImage, badge, detailPath };
}
