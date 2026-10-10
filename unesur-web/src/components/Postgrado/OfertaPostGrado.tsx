import { useState } from 'react';
import { Link } from 'react-router';
import type { OfertaPostGrado as OfertaPostGradoType } from '../../types/postgrado';

const ICONO_TIPO: Record<string, string> = {
  doctorado: 'school',
  maestria: 'workspace_premium',
  especialidad: 'emoji_events',
};

const ETIQUETA_TIPO: Record<string, string> = {
  doctorado: 'Doctorado',
  maestria: 'Maestría',
  especialidad: 'Especialidad',
};

interface Props {
  programa: OfertaPostGradoType;
}

const OfertaPostGrado = ({ programa }: Props) => {
  const [seccionExpandida, setSeccionExpandida] = useState<string | null>(null);

  const toggleSeccion = (id: string) => {
    setSeccionExpandida((prev) => (prev === id ? null : id));
  };

  return (
    <div className="flex-1 flex flex-col overflow-y-auto grid-pattern relative">
      <div className="bg-primary border-b-2 border-secondary px-8 py-10">
        <div className="max-w-7xl mx-auto w-full">
          <nav className="flex items-center gap-2 text-[10px] font-black text-white/60 uppercase tracking-wider mb-4">
            <a href="#" className="hover:text-white transition-colors">
              Universidad
            </a>
            <span className="text-white/40">/</span>
            <Link to="/postgrado/oferta-academica" className="hover:text-white transition-colors">
              Postgrado
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white">{programa.nombre}</span>
          </nav>
          <div className="flex items-center gap-5">
            <span className="material-symbols-outlined text-white text-5xl">
              {ICONO_TIPO[programa.tipo]}
            </span>
            <div>
              <div className="inline-block bg-secondary/20 border border-secondary/40 px-3 py-1 mb-3">
                <span className="text-[10px] font-black text-secondary uppercase tracking-[0.2em]">
                  {ETIQUETA_TIPO[programa.tipo]}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
                {programa.nombre}
              </h1>
              <p className="text-white/70 font-medium mt-1 max-w-2xl">{programa.grado}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-10 max-w-7xl mx-auto w-full space-y-8">
        <div className="bg-white border border-slate-200 geometric-accent p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-primary text-2xl">info</span>
            <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em]">
              Información General
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border border-slate-100 p-4">
              <span className="text-[10px] font-black text-secondary-text uppercase tracking-wider block mb-1">
                Dirigido a
              </span>
              <p className="text-sm text-slate-700 font-medium">{programa.dirigidoA}</p>
            </div>
            <div className="border border-slate-100 p-4">
              <span className="text-[10px] font-black text-secondary-text uppercase tracking-wider block mb-1">
                Duración
              </span>
              <p className="text-sm text-slate-700 font-medium">{programa.duracion}</p>
            </div>
            <div className="border border-slate-100 p-4">
              <span className="text-[10px] font-black text-secondary-text uppercase tracking-wider block mb-1">
                Modalidad
              </span>
              <p className="text-sm text-slate-700 font-medium">{programa.modalidad}</p>
            </div>
            <div className="border border-slate-100 p-4">
              <span className="text-[10px] font-black text-secondary-text uppercase tracking-wider block mb-1">
                Unidades de Crédito
              </span>
              <p className="text-sm text-slate-700 font-medium">
                {programa.unidadesCreditoTotales} U.C. — {programa.totalAsignaturas} asignaturas
              </p>
            </div>
          </div>

          {programa.inicio && (
            <div className="mt-4 border border-slate-100 p-4 inline-block">
              <span className="text-[10px] font-black text-secondary-text uppercase tracking-wider block mb-1">
                Año de Inicio
              </span>
              <p className="text-sm text-slate-700 font-medium">{programa.inicio}</p>
            </div>
          )}
        </div>

        <div className="bg-white border border-slate-200 geometric-accent p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-primary text-2xl">description</span>
            <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em]">Descripción</h2>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed">{programa.descripcion}</p>
        </div>

        {programa.objetivos && programa.objetivos.length > 0 && (
          <div className="bg-white border border-slate-200 geometric-accent p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-primary text-2xl">flag</span>
              <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em]">Objetivos</h2>
            </div>
            <div className="space-y-3">
              {programa.objetivos.map((objetivo, i) => (
                <div key={i} className="flex items-start gap-3 p-3 border border-slate-100">
                  <span className="text-[10px] font-black text-primary uppercase tracking-wider min-w-[2rem]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm text-slate-700">{objetivo}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white border border-slate-200 geometric-accent p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-primary text-2xl">table_chart</span>
            <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em]">
              Resumen de Unidades de Crédito
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-2 border-slate-200">
              <thead>
                <tr className="bg-slate-50">
                  <th className="text-left p-3 text-[10px] font-black text-primary uppercase tracking-widest border-b-2 border-slate-200">
                    Descripción
                  </th>
                  <th className="text-center p-3 text-[10px] font-black text-primary uppercase tracking-widest border-b-2 border-slate-200">
                    Nro. Asig.
                  </th>
                  <th className="text-center p-3 text-[10px] font-black text-primary uppercase tracking-widest border-b-2 border-slate-200">
                    Nro. U.C.
                  </th>
                </tr>
              </thead>
              <tbody>
                {programa.resumenCredito.map((item, i) => (
                  <tr key={i} className="hover:bg-primary/5 transition-colors border-b border-slate-100">
                    <td className="p-3 text-sm text-slate-700">{item.descripcion}</td>
                    <td className="p-3 text-sm text-slate-700 text-center">{item.cantidadAsignaturas}</td>
                    <td className="p-3 text-sm text-slate-700 text-center font-medium">{item.unidadesCredito}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white border border-slate-200 geometric-accent p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-primary text-2xl">schedule</span>
            <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em]">
              Distribución por Periodo
            </h2>
          </div>
          <div className="space-y-4">
            {programa.periodos.map((periodo, pi) => (
              <div key={pi} className="border border-slate-200 overflow-hidden">
                <button
                  onClick={() => toggleSeccion(periodo.nombre)}
                  className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-primary/5 transition-colors"
                >
                  <span className="text-sm font-black text-primary uppercase tracking-wider">
                    {periodo.nombre}
                  </span>
                  <span className="material-symbols-outlined text-primary text-lg">
                    {seccionExpandida === periodo.nombre ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
                {seccionExpandida === periodo.nombre && (
                  <div className="p-4">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-200">
                          <th className="text-left p-2 text-[10px] font-black text-secondary-text uppercase tracking-widest">
                            Asignatura
                          </th>
                          <th className="text-center p-2 text-[10px] font-black text-secondary-text uppercase tracking-widest w-20">
                            U.C.
                          </th>
                          <th className="text-center p-2 text-[10px] font-black text-secondary-text uppercase tracking-widest w-20">
                            Horas
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {periodo.asignaturas.map((asig, ai) => (
                          <tr key={ai} className="border-b border-slate-100 hover:bg-primary/5 transition-colors">
                            <td className="p-2 text-sm text-slate-700">
                              {asig.nombre}
                              {asig.prelacion && (
                                <span className="text-[10px] text-secondary-text ml-2">
                                  ( Prelación: {asig.prelacion} )
                                </span>
                              )}
                            </td>
                            <td className="p-2 text-sm text-slate-700 text-center">{asig.unidadesCredito}</td>
                            <td className="p-2 text-sm text-slate-700 text-center">{asig.horas}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {programa.electivas && programa.electivas.length > 0 && (
          <div className="bg-white border border-slate-200 geometric-accent p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-primary text-2xl">playlist_add</span>
              <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em]">
                Cursos Electivos
              </h2>
            </div>
            <div className="space-y-2">
              {programa.electivas.map((electiva, i) => (
                <div key={i} className="flex items-center gap-3 p-3 border border-slate-100 hover:border-primary/20 hover:bg-primary/5 transition-all group">
                  <span className="text-[10px] font-black text-primary uppercase tracking-wider min-w-[1.5rem]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm text-slate-700 group-hover:text-primary transition-colors flex-1">
                    {electiva.nombre}
                  </span>
                  <span className="text-[10px] font-black text-secondary-text uppercase tracking-wider">
                    {electiva.unidadesCredito} U.C.
                  </span>
                  <span className="text-[10px] font-black text-secondary-text uppercase tracking-wider">
                    {electiva.horas}h
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {programa.actividadesAcreditables && programa.actividadesAcreditables.length > 0 && (
          <div className="bg-white border border-slate-200 geometric-accent p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-primary text-2xl">verified</span>
              <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em]">
                Actividades Acreditables
              </h2>
            </div>
            <div className="space-y-2">
              {programa.actividadesAcreditables.map((actividad, i) => (
                <div key={i} className="flex items-center gap-3 p-3 border border-slate-100 hover:border-primary/20 hover:bg-primary/5 transition-all group">
                  <span className="text-[10px] font-black text-primary uppercase tracking-wider min-w-[1.5rem]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm text-slate-700 group-hover:text-primary transition-colors flex-1">
                    {actividad.nombre}
                  </span>
                  <span className="text-[10px] font-black text-secondary-text uppercase tracking-wider">
                    {actividad.unidadesCredito} U.C.
                  </span>
                  <span className="text-[10px] font-black text-secondary-text uppercase tracking-wider">
                    {actividad.horas}h
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {programa.pdfDescargable && (
          <div className="bg-white border border-slate-200 geometric-accent p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-primary text-2xl">download</span>
              <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em]">
                Descargar Pensum
              </h2>
            </div>
            <a
              href={programa.pdfDescargable}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] px-5 py-3 hover:bg-primary/90 active:translate-y-0.5 transition-all shadow-lg"
            >
              <span className="material-symbols-outlined text-base">picture_as_pdf</span>
              Descargar PDF
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default OfertaPostGrado;
