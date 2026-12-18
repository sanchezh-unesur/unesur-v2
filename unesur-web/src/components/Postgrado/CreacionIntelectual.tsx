import { Header } from './common/Header';
import { useCreacionIntelectual } from './useCreacionIntelectual';

const CreacionIntelectual = () => {
  const { functions, orgUnits } = useCreacionIntelectual();

  return (
    <div className="flex-1 flex flex-col grid-pattern relative">
      {/* <div className="bg-primary border-b-2 border-secondary px-8 py-10">
        <div className="max-w-7xl mx-auto w-full">
          <nav className="flex items-center gap-2 text-[10px] font-black text-white/60 uppercase tracking-wider mb-4">
            <a href="#" className="hover:text-white transition-colors">
              Universidad
            </a>
            <span className="text-white/40">/</span>
            <span className="text-white/60">Postgrado</span>
            <span className="text-white/40">/</span>
            <span className="text-white">Creación Intelectual</span>
          </nav>
          <div className="flex items-center gap-5">
            <span className="material-symbols-outlined text-white text-5xl">psychology</span>
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
                Dirección General de Creación Intelectual
              </h1>
              <p className="text-white/70 font-medium mt-1 max-w-2xl">
                Órgano académico estratégico responsable de planificar, ejecutar y evaluar las políticas
                de Investigación y Postgrado de la universidad.
              </p>
            </div>
          </div>
        </div>
      </div> */}

      <Header
        breadcrumbs={[{ label: 'Investigación', url: '/investigacion' }, { label: 'Creación Intelectual' }]}
        title='Dirección General de Creación Intelectual'
        icon='lightbulb'
        description='Órgano académico estratégico responsable de planificar, ejecutar y evaluar las políticas de Investigación y Postgrado de la universidad.'
      />

      <div className="p-6 md:p-10 max-w-7xl mx-auto w-full space-y-12">
        <div className="bg-white border border-slate-200 geometric-accent p-8">
          <p className="text-slate-700 leading-relaxed">
            Según lo establecido en el Reglamento General de la UNESUR publicado en gaceta oficial Nº
            39.032, de fecha 14 de diciembre de 201, se encuentra dentro el órgano académico estratégico
            de la estructura organizativa general, adscrita al Vicerectorado Académico, es el órgano
            responsable de planificar, ejecutar y evaluar las políticas de Investigación y Postgrado de la
            universidad; así como también promover la Ciencia y la Tecnología, producir nuevos
            conocimientos, contribuir a la solución de los problemas prioritarios en su área de influencia,
            fomentando con ello el desarrollo sustentable y sostenible, en el ámbito local, regional y nacional.
          </p>
        </div>

        <section>
          <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
            <span className="w-8 h-0.5 bg-primary inline-block" />
            Funciones
          </h2>
          <div className="space-y-3">
            {functions.map((fn, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 geometric-accent p-5 flex items-start gap-4"
              >
                <span className="text-[10px] font-black text-primary uppercase tracking-wider min-w-[2rem] pt-0.5">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-slate-700 text-sm leading-relaxed">{fn}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
            <span className="w-8 h-0.5 bg-primary inline-block" />
            Estructura Organizativa
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {orgUnits.map((unit, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 geometric-accent p-6 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="material-symbols-outlined text-primary text-2xl">
                    {unit.icon}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    {unit.title}
                  </h3>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{unit.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default CreacionIntelectual;
