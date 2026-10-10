const Dashboard = () => (
  <>
    <div className="p-10 max-w-7xl mx-auto w-full">
      {/* Welcome Section */}
      <div className="mb-10 relative">
        <div className="absolute -left-10 top-0 w-1 h-full bg-primary hidden xl:block"></div>
        <h2 className="text-4xl font-black tracking-tighter mb-2 text-slate-900 uppercase">Panel Académico</h2>
        <p className="text-slate-500 font-medium max-w-2xl">Bienvenido al sistema de gestión estudiantil UNESUR. Aquí podrá visualizar su desempeño y gestionar su trayectoria universitaria.</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <div className="bg-white p-8 border border-slate-200 shadow-sm geometric-accent group hover:border-primary transition-colors">
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-primary text-white">
              <span className="material-symbols-outlined">trending_up</span>
            </div>
            <span className="text-secondary text-xs font-black bg-secondary/10 px-3 py-1 uppercase tracking-wider">Estable</span>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Índice Académico</p>
          <p className="text-4xl font-black text-slate-900">8.5 <span className="text-xl text-slate-400 font-normal">/ 10</span></p>
        </div>

        <div className="bg-white p-8 border border-slate-200 shadow-sm geometric-accent group hover:border-primary transition-colors">
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-secondary text-white">
              <span className="material-symbols-outlined">verified</span>
            </div>
            <span className="text-primary text-xs font-black bg-primary/10 px-3 py-1 uppercase tracking-wider">85% Avance</span>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Unidades de Crédito</p>
          <p className="text-4xl font-black text-slate-900">120 <span className="text-xl text-slate-400 font-normal">/ 140</span></p>
        </div>

        <div className="bg-white p-8 border border-slate-200 shadow-sm geometric-accent group hover:border-primary transition-colors">
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-slate-900 text-white">
              <span className="material-symbols-outlined">school</span>
            </div>
            <span className="text-slate-500 text-xs font-black bg-slate-100 px-3 py-1 uppercase tracking-wider">Regular</span>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Ubicación Semestral</p>
          <p className="text-4xl font-black text-slate-900">6to <span className="text-xl text-slate-400 font-normal">Semestre</span></p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Featured: Next Class */}
        <div className="lg:col-span-2 space-y-10">
          <section aria-labelledby="proxima-clase-title">
            <h3 className="text-xl font-black mb-6 flex items-center gap-3 text-slate-900 uppercase tracking-tight" id="proxima-clase-title">
              <span className="w-8 h-1 bg-primary"></span>
              Sesión de Hoy
            </h3>
            <div className="relative bg-primary p-10 text-white shadow-xl">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                <div className="space-y-6">
                  <div>
                    <span className="inline-block px-4 py-1.5 bg-secondary text-white text-[10px] font-black uppercase tracking-[0.2em] mb-4">Próxima: En 25 min</span>
                    <h4 className="text-3xl md:text-4xl font-black tracking-tighter leading-tight uppercase">Arquitectura de<br />Computadores</h4>
                  </div>
                  <div className="flex flex-wrap gap-8">
                    <div className="flex items-center gap-3 text-white/90">
                      <span className="material-symbols-outlined p-2 bg-white/10">location_on</span>
                      <div>
                        <p className="text-[10px] font-bold uppercase opacity-60">Ubicación</p>
                        <p className="font-bold">Laboratorio B-204</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-white/90">
                      <span className="material-symbols-outlined p-2 bg-white/10">person</span>
                      <div>
                        <p className="text-[10px] font-bold uppercase opacity-60">Docente</p>
                        <p className="font-bold">Dr. Miguel Sánchez</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <button className="w-full lg:w-auto px-8 py-4 bg-white text-primary font-black uppercase text-xs tracking-[0.2em] hover:bg-slate-100 transition-all shadow-lg active:translate-y-0.5">
                    Acceder al Material
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Schedule Mini */}
          <section aria-labelledby="horario-title">
            <h3 className="text-xl font-black mb-6 flex items-center gap-3 text-slate-900 uppercase tracking-tight" id="horario-title">
              <span className="w-8 h-1 bg-primary"></span>
              Cronograma Diario
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-6 bg-white p-6 border border-slate-200 hover:border-secondary transition-all">
                <div className="text-center min-w-[80px] border-r border-slate-100 pr-6">
                  <p className="text-lg font-black text-slate-900">08:00</p>
                  <p className="text-[10px] text-slate-400 font-bold">A 10:00</p>
                </div>
                <div className="flex-1">
                  <p className="font-black text-slate-900 uppercase tracking-tight">Algoritmos Avanzados</p>
                  <p className="text-[10px] text-secondary font-black uppercase tracking-widest mt-1">Sesión Finalizada</p>
                </div>
                <div className="p-2 bg-secondary/10 text-secondary">
                  <span className="material-symbols-outlined font-black">done_all</span>
                </div>
              </div>

              <div className="flex items-center gap-6 bg-primary/5 p-6 border-l-4 border-primary border-y border-r border-y-primary/20 border-r-primary/20">
                <div className="text-center min-w-[80px] border-r border-primary/20 pr-6">
                  <p className="text-lg font-black text-primary">10:30</p>
                  <p className="text-[10px] text-primary/60 font-bold">A 12:30</p>
                </div>
                <div className="flex-1">
                  <p className="font-black text-slate-900 uppercase tracking-tight">Arquitectura de Computadores</p>
                  <p className="text-[10px] text-primary font-black uppercase tracking-widest mt-1">Siguiente en agenda</p>
                </div>
                <div className="p-2 bg-primary text-white animate-pulse">
                  <span className="material-symbols-outlined">timer</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Side Column: Recent Notices */}
        <div className="space-y-10">
          <section aria-labelledby="avisos-title">
            <div className="flex justify-between items-end mb-6">
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight" id="avisos-title">Cartelera</h3>
              <a className="text-[10px] text-primary font-black uppercase tracking-[0.2em] border-b-2 border-primary/20 hover:border-primary transition-all pb-1" href="#">Ver Historial</a>
            </div>
            <div className="space-y-6">
              <article className="bg-white p-6 border border-slate-200 relative group overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em]">Académico / Inscripción</span>
                  <span className="text-[9px] text-slate-400 font-bold">2H AGO</span>
                </div>
                <h4 className="text-sm font-black text-slate-900 mb-2 uppercase tracking-tight">Inscripción de Electivas</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">El proceso de selección para el ciclo 2024-I inicia el próximo lunes 15 de enero.</p>
              </article>

              <article className="bg-white p-6 border border-slate-200 relative group overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-secondary"></div>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[9px] font-black text-secondary uppercase tracking-[0.2em]">Biblioteca central</span>
                  <span className="text-[9px] text-slate-400 font-bold">AYER</span>
                </div>
                <h4 className="text-sm font-black text-slate-900 mb-2 uppercase tracking-tight">Devolución Pendiente</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">Recordatorio de entrega: "Clean Code" (Robert C. Martin) vence este viernes.</p>
              </article>

              <article className="bg-white p-6 border border-slate-200 relative group overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-slate-400"></div>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Administración</span>
                  <span className="text-[9px] text-slate-400 font-bold">3 DÍAS</span>
                </div>
                <h4 className="text-sm font-black text-slate-900 mb-2 uppercase tracking-tight">Aranceles Disponibles</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">Su comprobante de pago para el periodo extraordinario ya puede ser descargado.</p>
              </article>
            </div>
          </section>

          {/* Support Card */}
          <section aria-labelledby="soporte-title" className="bg-slate-950 text-white p-10 relative overflow-hidden group shadow-2xl">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary opacity-20 -mr-12 -mt-12 rotate-45 group-hover:scale-110 transition-transform"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-secondary opacity-20 -ml-8 -mb-8 rotate-45 group-hover:scale-110 transition-transform"></div>
            <div className="relative z-10">
              <h3 className="text-xl font-black mb-4 uppercase tracking-tighter" id="soporte-title">Soporte Técnico</h3>
              <p className="text-slate-400 text-xs font-medium mb-8 leading-relaxed uppercase tracking-wider">¿Dificultades técnicas? Nuestro equipo de IT está disponible para asistirle.</p>
              <button className="w-full py-4 bg-primary text-white text-xs font-black uppercase tracking-[0.2em] border border-primary hover:bg-transparent transition-all shadow-lg active:scale-95">
                Generar Ticket
              </button>
            </div>
            <div className="absolute -bottom-6 -right-6 opacity-5 pointer-events-none">
              <span className="material-symbols-outlined text-9xl">engineering</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  </>
)

export default Dashboard
