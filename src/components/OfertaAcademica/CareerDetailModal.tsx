import { Career } from '../../../models/career';

interface CareerDetailModalProps {
  career: Career;
  onClose: () => void;
}

const CareerDetailModal = ({ career, onClose }: CareerDetailModalProps) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="sticky top-0 bg-primary text-white px-8 py-6 z-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 mb-2">
                {career.degree}
              </p>
              <h2 id="modal-title" className="text-2xl font-black uppercase tracking-tight leading-tight">
                {career.name}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-white/70 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
              aria-label="Cerrar"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          {/* Descripción */}
          {career.description && (
            <section>
              <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                <span className="w-6 h-0.5 bg-primary" />
                Descripción de la Carrera
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                {career.description}
              </p>
            </section>
          )}

          {/* Perfil de la carrera */}
          {career.careerProfile && career.careerProfile.length > 0 && (
            <section>
              <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                <span className="w-6 h-0.5 bg-primary" />
                Perfil de la Carrera
              </h3>
              <ul className="space-y-2">
                {career.careerProfile.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                    <span className="material-symbols-outlined text-secondary text-base mt-0.5 flex-shrink-0">
                      check_circle
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Perfil del egresado */}
          {career.graduateProfile && career.graduateProfile.length > 0 && (
            <section>
              <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                <span className="w-6 h-0.5 bg-primary" />
                Perfil del Egresado
              </h3>
              <ul className="space-y-2">
                {career.graduateProfile.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                    <span className="material-symbols-outlined text-primary text-base mt-0.5 flex-shrink-0">
                      arrow_forward
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Requisitos de ingreso */}
          {career.entryRequirements && career.entryRequirements.length > 0 && (
            <section>
              <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                <span className="w-6 h-0.5 bg-primary" />
                Requisitos de Ingreso
              </h3>
              <ul className="space-y-2">
                {career.entryRequirements.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                    <span className="material-symbols-outlined text-secondary text-base mt-0.5 flex-shrink-0">
                      login
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Requisitos de egreso */}
          {career.graduationRequirements && career.graduationRequirements.length > 0 && (
            <section>
              <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                <span className="w-6 h-0.5 bg-primary" />
                Requisitos de Egreso
              </h3>
              <ul className="space-y-2">
                {career.graduationRequirements.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                    <span className="material-symbols-outlined text-primary text-base mt-0.5 flex-shrink-0">
                      school
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Info adicional */}
          <div className="bg-slate-50 border border-slate-200 p-6 grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Duración</p>
              <p className="font-bold text-slate-900 text-sm mt-0.5">{career.duration} años</p>
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Regimen académico</p>
              <p className="font-bold text-slate-900 text-sm mt-0.5">{career.academicRegime} semestres</p>
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Modalidad</p>
              <p className="font-bold text-slate-900 text-sm mt-0.5">{career.modalities?.join(', ')}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-slate-200 px-8 py-5 flex items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="px-6 py-3 text-slate-600 text-[10px] font-black uppercase tracking-[0.2em] hover:text-primary transition-colors"
          >
            Cerrar
          </button>
          {career.studyPlanDownloadUrl && (
            <a
              href={career.studyPlanDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-primary/90 transition-all shadow-lg active:translate-y-0.5 inline-flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">download</span>
              Descargar Plan de Estudios
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default CareerDetailModal;