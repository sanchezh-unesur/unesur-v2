import { useBookMetaInfo } from './useBookMetaInfo';

interface BookMetaInfoProps {
  createdAt: string;
  updatedAt?: string;
  version?: string;
  fileSizeBytes: number;
  downloads: number;
}

const MetaCell = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
    <p className="font-bold text-slate-900 text-sm mt-0.5">{value}</p>
  </div>
);

const BookMetaInfo = (props: BookMetaInfoProps) => {
  const { createdLabel, updatedLabel, versionLabel, sizeLabel, downloadsLabel } =
    useBookMetaInfo(props);

  return (
    <div className="bg-slate-50 border border-slate-200 p-4 grid grid-cols-2 md:grid-cols-5 gap-4">
      <MetaCell label="Creado" value={createdLabel} />
      <MetaCell label="Cambiado" value={updatedLabel} />
      <MetaCell label="Versión" value={versionLabel} />
      <MetaCell label="Tamaño" value={sizeLabel} />
      <MetaCell label="Descargas" value={downloadsLabel} />
    </div>
  );
};

export default BookMetaInfo;
