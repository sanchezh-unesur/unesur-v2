const Extension = () => (
  <div className="p-10 max-w-7xl mx-auto w-full">
    {/* Header Section */}
    <div className="mb-10 relative">
      <div className="absolute -left-10 top-0 w-1 h-full bg-primary hidden xl:block"></div>
      <h2 className="text-4xl font-black tracking-tighter mb-2 text-slate-900 uppercase">
        Extensión
      </h2>
      <p className="text-slate-500 font-medium max-w-2xl">
        Dirección General de Integración con la Comunidad — Promoviendo el
        desarrollo cultural, social y productivo de las comunidades del área de
        influencia de la UNESUR.
      </p>
    </div>

    {/* Main Description */}
    <section className="mb-10 bg-white p-8 border border-slate-200 shadow-sm geometric-accent">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-primary text-white">
          <span className="material-symbols-outlined">apartment</span>
        </div>
        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
          Dirección General de Integración con la Comunidad
        </h3>
      </div>
      <p className="text-slate-600 leading-relaxed font-medium">
        Adscrita al Vicerrectorado de Desarrollo Territorial, se encarga de
        desarrollar el conjunto de actividades mediante las cuales la UNESUR
        promueve la elevación del nivel cultural y social de las comunidades de
        su área de influencia, así como también el apoyo, capacitación y
        perfeccionamiento de productores, sectores profesionales y técnicos de la
        comunidad para lograr entre otras cosas, una agricultura sustentable y un
        desarrollo endógeno.
      </p>
    </section>

    {/* Director Contact */}
    <section className="mb-10 bg-slate-950 text-white p-10 relative overflow-hidden group shadow-2xl">
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary opacity-20 -mr-12 -mt-12 rotate-45 group-hover:scale-110 transition-transform"></div>
      <div className="relative z-10">
        <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2">
          Director
        </p>
        <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">
          Dr. Jorge Luis Mora Sánchez
        </h3>
        <div className="flex items-center gap-3 text-slate-400">
          <span className="material-symbols-outlined p-2 bg-white/10">
            mail
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase opacity-60">
              Correo Electrónico
            </p>
            <p className="font-bold">morajo@unesur.edu.ve</p>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-6 -right-6 opacity-5 pointer-events-none">
        <span className="material-symbols-outlined text-9xl">person</span>
      </div>
    </section>

    {/* Activities */}
    <section className="mb-10">
      <h3 className="text-xl font-black mb-6 flex items-center gap-3 text-slate-900 uppercase tracking-tight">
        <span className="w-8 h-1 bg-primary"></span>
        Actividades de la Dirección
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          {
            icon: 'science',
            title: 'Aplicación de Logros Científicos',
            desc: 'Fomentar la aplicación de los logros científicos, tecnológicos y humanísticos producto de la investigación universitaria en las actividades productivas, económicas, culturales y sociales de las comunidades.',
          },
          {
            icon: 'school',
            title: 'Educación Continua',
            desc: 'Las labores de educación continua estarán dirigidas a la capacitación de los diferentes sectores de las comunidades de su área de influencia.',
          },
          {
            icon: 'groups',
            title: 'Participación Comunitaria',
            desc: 'Promover la participación de la UNESUR en actividades comunitarias.',
          },
          {
            icon: 'precision_manufacturing',
            title: 'Asesoría Técnica',
            desc: 'Asesoría técnica para los productores agropecuarios, la industria, el comercio y la administración pública y privada para una agricultura sustentable y desarrollo endógeno.',
          },
          {
            icon: 'eco',
            title: 'Educación Ambiental',
            desc: 'Fortalecer la educación ambiental, la identidad cultural, la prevención en salud y la participación comunitaria.',
          },
          {
            icon: 'auto_stories',
            title: 'Saberes Populares',
            desc: 'Promover el reconocimiento y valoración de los saberes populares.',
          },
          {
            icon: 'emoji_people',
            title: 'Desarrollo Socio Cultural',
            desc: 'Producir respuestas pertinentes con atención a los procesos de desarrollo socio cultural, deportivo, recreativos, de asistencia técnica, agrícola, de información y comunicación.',
          },
        ].map((activity) => (
          <div
            key={activity.title}
            className="bg-white p-6 border border-slate-200 shadow-sm hover:border-primary transition-colors"
          >
            <div className="flex items-start gap-4">
              <div className="p-2 bg-primary/10 text-primary">
                <span className="material-symbols-outlined">
                  {activity.icon}
                </span>
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight mb-2">
                  {activity.title}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {activity.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Support Units */}
    <section className="mb-10">
      <h3 className="text-xl font-black mb-6 flex items-center gap-3 text-slate-900 uppercase tracking-tight">
        <span className="w-8 h-1 bg-secondary"></span>
        Unidades de Apoyo
      </h3>
      <div className="bg-white border border-slate-200 shadow-sm">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">
              domain
            </span>
            <p className="text-sm font-black text-slate-900 uppercase tracking-tight">
              Unidad de Gestión Administrativa
            </p>
          </div>
          <p className="text-xs text-slate-500 mt-2 font-medium">
            De la Dirección de General de Integración con la Comunidad
          </p>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">
              campaign
            </span>
            <p className="text-sm font-black text-slate-900 uppercase tracking-tight">
              Unidad de Información y Difusión
            </p>
          </div>
          <p className="text-xs text-slate-500 mt-2 font-medium">
            De la Dirección de General de Integración con la Comunidad
          </p>
        </div>
      </div>
    </section>

    {/* Extension Coordination */}
    <section className="mb-10">
      <h3 className="text-xl font-black mb-6 flex items-center gap-3 text-slate-900 uppercase tracking-tight">
        <span className="w-8 h-1 bg-primary"></span>
        Coordinación de Proyecto de Extensión
      </h3>
      <div className="bg-white p-8 border border-slate-200 shadow-sm geometric-accent mb-6">
        <p className="text-slate-600 leading-relaxed font-medium mb-6">
          Unidad organizativa adscrita a la Dirección General de Integración con
          la Comunidad, la cual realiza funciones de naturaleza técnica,
          asesoría, formación y servicios para beneficio de las comunidades,
          planificando, organizando, coordinando, ejecutando y controlando
          actividades intra y extra universitaria, en las áreas de asesoría
          jurídicas, comunitaria, orientación, cultura.
        </p>
        <div className="flex items-center gap-3 text-primary">
          <span className="material-symbols-outlined p-2 bg-primary/10">
            person
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase opacity-60">
              Coordinador
            </p>
            <p className="font-bold">MSc. Douglas Alberto Alvarado Duran</p>
            <p className="text-xs">alvaradod@unesur.edu.ve</p>
          </div>
        </div>
      </div>

      <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4">
        Unidades que Conforman la Coordinación
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          {
            title: 'Gestión Social',
            desc: 'Responsable de organización y verificación de todas las actividades programadas por la UNIPRODEX.',
            icon: 'groups',
          },
          {
            title: 'Selección, Planificación y Organización',
            desc: 'Seleccionar, planificar y organizar todas las actividades y estrategias que se llevan a cabo.',
            icon: 'task_alt',
          },
          {
            title: 'Asesoría y Acompañamiento Técnico',
            desc: 'Orientar a través de un equipo multidisciplinario, las necesidades de atención socioproductivas.',
            icon: 'support_agent',
          },
          {
            title: 'Asesoría Legal',
            desc: 'Orientar inquietudes hacia los mecanismos o procedimientos legales para solución de problemas.',
            icon: 'gavel',
          },
          {
            title: 'Formación, Capacitación y Adiestramiento',
            desc: 'Fortalecer conocimientos, habilidades y experiencias para el desarrollo efectivo de la gestión comunitaria.',
            icon: 'menu_book',
          },
          {
            title: 'Formulación y Evaluación de Proyectos',
            desc: 'Asesorar a las comunidades en la formulación de proyectos sociales, productivos y comunitarios.',
            icon: 'assessment',
          },
          {
            title: 'Banco de Proyectos',
            desc: 'Recibir y canalizar los proyectos emitidos por las diferentes organizaciones de la Zona Sur del Lago.',
            icon: 'folder_open',
          },
        ].map((unit) => (
          <div
            key={unit.title}
            className="bg-white p-5 border border-slate-200 shadow-sm hover:border-secondary transition-colors"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-secondary/10 text-secondary">
                <span className="material-symbols-outlined">{unit.icon}</span>
              </div>
              <p className="text-xs font-black text-slate-900 uppercase tracking-tight">
                {unit.title}
              </p>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              {unit.desc}
            </p>
          </div>
        ))}
      </div>
    </section>

    {/* Rural Extension */}
    <section className="mb-10">
      <h3 className="text-xl font-black mb-6 flex items-center gap-3 text-slate-900 uppercase tracking-tight">
        <span className="w-8 h-1 bg-secondary"></span>
        Coordinación de Extensión Rural
      </h3>
      <div className="bg-white p-8 border border-slate-200 shadow-sm geometric-accent mb-6">
        <p className="text-slate-600 leading-relaxed font-medium">
          Unidad operativa encargada de apoyar y facilitar el proceso educativo
          no formal, dinámico, comunitario, participativo, corresponsable,
          andragógico y crítico que toma en cuenta al campesino dentro de su
          contexto socio-ambiental, socio-productivo, socio-económico y
          socio-cultural, viabilizando cambios que le permitan insertarse en el
          entorno social, político y económico del país.
        </p>
      </div>

      <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4">
        Funciones
      </h4>
      <div className="space-y-3">
        {[
          'Elevar la calidad de vida de los habitantes de la comunidad rural, planificando y aplicando los conocimientos teóricos-prácticos de investigación, docencia y extensión.',
          'Aplicar diagnósticos participativos que determinen el nivel de conocimientos sobre el desarrollo rural.',
          'Elaborar programas de capacitación rural, en función de las necesidades de conocimientos determinados.',
          'Planificar acciones educativas no formales que permitan compartir conocimientos teóricos-prácticos.',
          'Fortalecer acciones intra e interinstitucionales, académicas, de investigación y de extensión.',
          'Dirigir esfuerzos de docencia, investigación y extensión para mejorar el uso y conservación de los recursos naturales.',
          'Desarrollar programas de capacitación sobre mercados locales para la comercialización directa.',
          'Fomentar el desarrollo de proyectos que promueva la nueva ruralidad.',
          'Promover la transferencia e innovación tecnológica con la participación activa de las comunidades rurales.',
        ].map((func, idx) => (
          <div
            key={idx}
            className="flex items-start gap-3 bg-white p-4 border border-slate-200"
          >
            <span className="material-symbols-outlined text-secondary text-sm mt-0.5">
              check_circle
            </span>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              {func}
            </p>
          </div>
        ))}
      </div>
    </section>

    {/* Culture Coordination */}
    <section className="mb-10">
      <h3 className="text-xl font-black mb-6 flex items-center gap-3 text-slate-900 uppercase tracking-tight">
        <span className="w-8 h-1 bg-primary"></span>
        Coordinación de Cultura
      </h3>
      <div className="bg-white p-8 border border-slate-200 shadow-sm geometric-accent mb-6">
        <p className="text-slate-600 leading-relaxed font-medium">
          Dependencia adscrita a la Dirección General de Integración con la
          Comunidad, que se encarga de la planificación y ejecución de los
          programas, proyectos y actividades culturales, dirigidas a la comunidad
          intra y extrauniversitaria, con el propósito de promover el desarrollo
          integral del individuo a través de las diferentes áreas artísticas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 text-primary">
              <span className="material-symbols-outlined">music_note</span>
            </div>
            <p className="text-sm font-black text-slate-900 uppercase tracking-tight">
              Unidad de Música
            </p>
          </div>
          <ul className="space-y-2">
            {[
              'Conjunto Criollo',
              'Grupo de Cuerdas',
              'Orfeón Universitario',
              'Grupo de Gaitas',
              'Grupo Danzas Folklóricas UNESUR',
            ].map((group) => (
              <li
                key={group}
                className="flex items-center gap-2 text-xs text-slate-600"
              >
                <span className="w-1 h-1 bg-primary rounded-full"></span>
                {group}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-secondary/10 text-secondary">
              <span className="material-symbols-outlined">theater_comedy</span>
            </div>
            <p className="text-sm font-black text-slate-900 uppercase tracking-tight">
              Unidad Teatral
            </p>
          </div>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-xs text-slate-600">
              <span className="w-1 h-1 bg-secondary rounded-full"></span>
              Teatro Emergente UNESUR
            </li>
          </ul>
        </div>
      </div>

      <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4">
        Programas
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            category: 'Comunicacional',
            programs: [
              'Publicaciones periódicas',
              'Programa radial',
            ],
          },
          {
            category: 'Socio-Cultural',
            programs: [
              'Formación artística para la comunidad universitaria',
              'Formación para la comunidad extra-universitaria',
              'Promoción de la historia local',
              'Divulgación de las artes plásticas',
              'Fomento de la artesanía local',
              'Implementación de la literatura como herramienta de enseñanza-aprendizaje',
              'Audiovisual para la proyección de material cultural',
              'Plan de divulgación del quehacer cultural',
            ],
          },
        ].map((cat) => (
          <div
            key={cat.category}
            className="bg-white p-6 border border-slate-200 shadow-sm"
          >
            <p className="text-xs font-black text-primary uppercase tracking-widest mb-3">
              {cat.category}
            </p>
            <ul className="space-y-2">
              {cat.programs.map((prog) => (
                <li
                  key={prog}
                  className="flex items-start gap-2 text-xs text-slate-600"
                >
                  <span className="material-symbols-outlined text-secondary text-sm mt-0.5">
                    arrow_forward
                  </span>
                  {prog}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export default Extension;