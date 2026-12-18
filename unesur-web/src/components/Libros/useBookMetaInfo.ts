interface BookMetaInfoInput {
  createdAt: string;
  updatedAt?: string;
  version?: string;
  fileSizeBytes: number;
  downloads: number;
}

const formatBytes = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const formatDate = (iso: string): string => {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toISOString().slice(0, 10);
};

const formatNumber = (n: number): string =>
  n.toLocaleString('es-VE', { maximumFractionDigits: 0 });

export function useBookMetaInfo({
  createdAt,
  updatedAt,
  version,
  fileSizeBytes,
  downloads,
}: BookMetaInfoInput) {
  return {
    createdLabel: formatDate(createdAt),
    updatedLabel: updatedAt ? formatDate(updatedAt) : '—',
    versionLabel: version || '—',
    sizeLabel: formatBytes(fileSizeBytes),
    downloadsLabel: formatNumber(downloads),
  };
}
