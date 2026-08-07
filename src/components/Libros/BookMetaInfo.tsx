interface BookMetaInfoProps {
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

const MetaCell = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
    <p className="font-bold text-slate-900 text-sm mt-0.5">{value}</p>
  </div>
);

const BookMetaInfo = ({ createdAt, updatedAt, version, fileSizeBytes, downloads }: BookMetaInfoProps) => {
  return (
    <div className="bg-slate-50 border border-slate-200 p-4 grid grid-cols-2 md:grid-cols-5 gap-4">
      <MetaCell label="Creado" value={formatDate(createdAt)} />
      <MetaCell label="Cambiado" value={updatedAt ? formatDate(updatedAt) : '—'} />
      <MetaCell label="Versión" value={version || '—'} />
      <MetaCell label="Tamaño" value={formatBytes(fileSizeBytes)} />
      <MetaCell label="Descargas" value={formatNumber(downloads)} />
    </div>
  );
};

export default BookMetaInfo;
