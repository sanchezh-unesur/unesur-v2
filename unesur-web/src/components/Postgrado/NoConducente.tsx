import { Header } from './common/Header';
import { useNoConducente } from './useNoConducente';

const NoConducente = () => {
  const { programs, expanded, toggle } = useNoConducente();

  return (
    <div className="flex-1 flex flex-col grid-pattern relative">
      <Header
        breadcrumbs={[{ label: 'Investigación', url: '/investigacion' }, { label: 'Cursos No Conducentes' }]}
        title='Cursos No Conducentes a Grado Académico'
        icon='menu_book'
        description='Programas de Postgrado no conducentes a grado académico, acreditables y no acreditables.'
      />

      <div className="p-6 md:p-10 max-w-7xl mx-auto w-full space-y-8">
        <div
          className="bg-white border border-slate-200 geometric-accent overflow-hidden"
        >
          <div>
            {programs.map((program) => (

              <div className="p-6 md:p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-primary text-2xl">
                    {program.icon}
                  </span>
                  <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em]">
                    {program.title}
                  </h2>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {program.description}
                </p>

                {program.items.length > 0 && (
                  <div className="mt-auto">
                    <button
                      onClick={() => toggle(program.id)}
                      className="inline-flex items-center gap-2 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] px-5 py-3 hover:bg-primary/90 active:translate-y-0.5 transition-all shadow-lg"
                    >
                      <span className="material-symbols-outlined text-base">
                        {expanded === program.id ? 'expand_less' : 'expand_more'}
                      </span>
                      {expanded === program.id ? 'Ocultar programas' : 'Ver programas'}
                    </button>

                    {expanded === program.id && (
                      <div className="mt-4 border-t border-slate-100 pt-4 space-y-2">
                        {program.items.map((item, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-3 p-3 border border-slate-100 hover:border-primary/20 hover:bg-primary/5 transition-all group"
                          >
                            <span className="text-[10px] font-black text-primary uppercase tracking-wider min-w-[1.5rem]">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span className="text-sm text-slate-700 group-hover:text-primary transition-colors">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoConducente;
