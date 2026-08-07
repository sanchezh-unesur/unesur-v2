import { useParams, Link } from 'react-router';
import { programasPostgrado } from '../../data/programasPostgrado';
import OfertaPostGrado from './OfertaPostGrado';

const ProgramaDetalle = () => {
  const { id } = useParams<{ id: string }>();
  const programa = programasPostgrado.find((p) => p.id === id);

  if (!programa) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center grid-pattern relative">
        <div className="bg-white border border-slate-200 geometric-accent p-12 text-center max-w-md">
          <span className="material-symbols-outlined text-primary text-5xl mb-4 block">search_off</span>
          <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em] mb-3">
            Programa no encontrado
          </h2>
          <p className="text-slate-600 text-sm mb-6">
            No se encontró un programa con el identificador "{id}".
          </p>
          <Link
            to="/postgrado/oferta-academica"
            className="inline-flex items-center gap-2 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] px-5 py-3 hover:bg-primary/90 active:translate-y-0.5 transition-all shadow-lg"
          >
            <span className="material-symbols-outlined text-base">arrow_back</span>
            Volver a Oferta Académica
          </Link>
        </div>
      </div>
    );
  }

  return <OfertaPostGrado programa={programa} />;
};

export default ProgramaDetalle;
