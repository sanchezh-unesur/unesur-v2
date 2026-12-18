import CareerCard from './CareerCard';
import CareerDetailModal from './CareerDetailModal';
import CareerSearch from './CareerSearch';
import {
  useOfertaAcademicaPage,
  type OfertaAcademicaPageProps,
} from './useOfertaAcademicaPage';

const OfertaAcademicaPage = ({ careers }: OfertaAcademicaPageProps) => {
  const {
    search,
    filtered,
    selectedCareer,
    handleSearchChange,
    openCareerDetails,
    closeCareerDetails,
  } = useOfertaAcademicaPage({ careers });

  return (
    <div className="flex-1 flex flex-col grid-pattern relative">
      {/* Page Header */}
      <div className="bg-primary border-b-2 border-secondary px-8 py-10">
        <div className="max-w-7xl mx-auto w-full">
          <nav className="flex items-center gap-2 text-[10px] font-black text-white/60 uppercase tracking-wider mb-4">
            <a href="#" className="hover:text-white transition-colors">Academia</a>
            <span className="text-white/40">/</span>
            <span className="text-white/60">Oferta Académica</span>
            <span className="text-white/40">/</span>
            <span className="text-white">Pregrado</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
            Oferta Académica
          </h1>
          <p className="text-white/70 font-medium mt-2 max-w-2xl">
            Explore las carreras y programas que la Universidad Nacional Experimental Sur del Lago ofrece.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-10 max-w-7xl mx-auto w-full">
        <CareerSearch
          value={search}
          onChange={handleSearchChange}
          totalResults={filtered.length}
        />

        <div className="space-y-4">
          {filtered.length > 0 ? (
            filtered.map((career) => (
              <CareerCard
                key={career.id}
                career={career}
                onViewDetails={openCareerDetails}
              />
            ))
          ) : (
            <div className="text-center py-16 bg-white border border-slate-200 ">
              <span className="material-symbols-outlined text-5xl text-slate-300  mb-4 block">
                search_off
              </span>
              <p className="text-slate-500  font-bold uppercase tracking-wider">
                No se encontraron carreras
              </p>
              <p className="text-slate-400 text-sm mt-2">
                Intente con otro término de búsqueda
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Career Detail Modal */}
      {selectedCareer && (
        <CareerDetailModal
          career={selectedCareer}
          onClose={closeCareerDetails}
        />
      )}
    </div>
  );
};

export default OfertaAcademicaPage;
