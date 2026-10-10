import { Career } from '../../../models/career';

interface CareerCardProps {
  career: Career;
  onViewDetails: (career: Career) => void;
}

const modalityColors: Record<string, string> = {
  'Presencial': 'bg-primary text-white',
  'Virtual': 'bg-secondary text-white',
  'B-learning': 'bg-slate-700 text-white',
  'Distancia': 'bg-slate-500 text-white',
};

const CareerCard = ({ career, onViewDetails }: CareerCardProps) => {
  return (
    <div className="bg-white border border-slate-200  relative group overflow-hidden hover:border-primary/50 transition-colors">
      <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
      <div className="p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg md:text-xl font-black text-primary uppercase tracking-tight mb-4">
              {career.name}
            </h3>
            <div className="flex flex-wrap justify-between items-center gap-x-6 gap-y-3 text-sm">
              <div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Grado</span>
                <p className="font-bold text-slate-900 mt-0.5">{career.degree}</p>
              </div>

              <div className="hidden sm:block w-px h-8 bg-slate-200 self-center" />

              <div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Modalidad</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {career.modalities?.map((mod) => (
                    <span
                      key={mod}
                      className={`text-[9px] font-black uppercase tracking-wider px-2 py-1 ${modalityColors[mod] || 'bg-slate-200 text-slate-700'
                        }`}
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>

              <div className="hidden sm:block w-px h-8 bg-slate-200 self-center" />

              <div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Duración</span>
                <p className="font-bold text-slate-900 mt-0.5">{career.duration} {career.durationText ? career.durationText : 'años'}</p>
              </div>

              <div className="hidden sm:block w-px h-8 bg-slate-200 self-center" />

              <div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Regimen académico</span>
                <p className="font-bold text-slate-900 mt-0.5">{career.academicRegime} {career.academicRegimeText ? career.academicRegimeText : 'semestres'}</p>
              </div>

              {career.additionalRequirement && (
                <>
                  <div className="hidden sm:block w-px h-8 bg-slate-200 self-center" />
                  <div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Requisito Adicional</span>
                    <span className="inline-block text-[9px] font-black text-secondary bg-secondary/10 px-2 py-1 mt-1 uppercase tracking-wider">
                      {career.additionalRequirement}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="flex-shrink-0 self-start lg:self-center w-full lg:w-auto">
            <button
              onClick={() => onViewDetails(career)}
              className="block w-full lg:w-auto text-center px-6 py-3 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-primary/90 transition-all shadow-lg active:translate-y-0.5"
            >
              Plan de Estudio
            </button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 w-10 h-10 geometric-accent-pointer pointer-events-none" />
    </div>
  );
};

export default CareerCard;