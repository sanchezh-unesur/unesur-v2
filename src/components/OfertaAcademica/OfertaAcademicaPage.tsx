import { useState, useMemo } from 'react';
import CareerCard from './CareerCard';
import CareerDetailModal from './CareerDetailModal';
import CareerSearch from './CareerSearch';
import { Career } from '../../../models/career';


const SAMPLE_CAREERS: Career[] = [
  {
    id: 1,
    name: 'Ingeniería de Producción Agropecuaria',
    degree: 'Ingeniería',
    modalities: ['Presencial'],
    centers: ['CU', 'C.Cortes'],
    duration: 5.0,
    academicRegime: 10.0,
    studyPlanDownloadUrl: 'https://www.google.com',
    description: 'El Ingeniero en Producción Agropecuaria, es un profesional  que se enfoca en maximizar la eficiencia de los sistemas biológicos para la obtención de materias primas; equilibra el conocimiento científico de los ciclos de vida de plantas y animales con una visión empresarial orientada a la sostenibilidad y la rentabilidad del campo. Dominando técnicas de manejo de suelos, nutrición animal, genética y sanidad. Las oportunidades laborales, permiten al egresado liderar la operación de empresas agrícolas y ganaderas, centros de procesamiento agroindustrial o establecimientos de exportación. Puede desempeñarse como gerente de producción, consultor técnico en agronegocios, supervisor de calidad o investigador en el desarrollo de nuevos insumos y biotecnologías',
    careerProfile: [
      'Transforma fincas tradicionales en negocios estructurados, eficientes y generadores de ganancias reales',
      'Identifica fugas de dinero, desperdicio de insumos o ineficiencias operativas que afectan las utilidades',
      'Determina mediante datos y proyecciones si proyectos como la compra de maquinaria nueva o el cambio de cultivo serán exitosos',
      'Diseña estrategias financieras de contingencia para mantener la empresa a flote durante sequías, plagas o caídas de precios',
      'Sincroniza las tareas de siembra, cosecha, ordeño o vacunación para aprovechar al máximo el tiempo y los recursos disponibles'
    ],
    graduateProfile: [
      'Forma profesionales capaces de planificar, dirigir y optimizar los procesos de producción agrícola y ganadera bajo criterios de rentabilidad, innovación tecnológica y sostenibilidad.',
      'Combina las ciencias biológicas (edafología, botánica, zootecnia) con la ingeniería (maquinaria, riego, construcciones rurales) y las ciencias económicas (administración, finanzas, agronegocios).',
      'Énfasis en la seguridad alimentaria, la adaptación al cambio climático, la transformación digital del campo (agricultura 4.0) y el respeto a las normativas ambientales.',
      'Generalmente estructurada en 4 a 5 años (8 a 10 semestres), con una fuerte carga de prácticas de campo, laboratorios y estancias profesionales'
    ],
    entryRequirements: [
      'Planilla de datos del estudiante',
      '1 foto tipo carnet',
      'Fotocopia cédula de identidad (ampliada y centrada)',
      'Certificado de inscripción ante el Sistema Nacional de Ingreso SIN',
      'Copia partida de nacimiento original',
      'Notas certificadas originales',
      'Fondo negro certificado del título de bachiller o copia certificada',
      'Carpeta marrón oficio con ganchos'
    ],
    graduationRequirements: [
      'Planilla de datos del egresado',
      'Planilla de solvencia administrativa',
      'Copia de cédula de identidad',
      'Acta de veredicto  Trabajo de grado PFG',
      'Copia constancia de servicio a la comunidad'
    ],
    personInCharge: 'Ing. José Amesty',
    personInChargeTitle: 'Coordinador de PFG. de Ingeniería en Producción Agropecuaria',
    personInChargeEmail: 'amestyj@unesur.edu.ve',

  },
  {
    id: 2,
    name: 'Administración de Empresas Agropecuaria',
    degree: 'Ingeniería',
    faculty: 'Ciencias Sociales',
    modalities: ['Presencial'],
    centers: ['CU'],
    duration: 5.0,
    academicRegime: 10.0,
    description: 'El Licenciado en administración de empresas agropecuarias, es un profesional que se encarga  de planificar, dirigir y ordenar los recursos  de una empresa, agroindustria o agronegocio,  su trabajo es aplicar modelos administrativos  (costos, presupuestos, talento humano) a los ciclos agrícolas o pecuarios asegurando la eficiencia de las materias primas. En el campo laboral, las oportunidades son concretas: gerencia operativa de fincas y agroindustrias, analista de riesgos en bancos que otorgan créditos rurales, consultor de proyectos para fondos gubernamentales o internacionales. También destaca en la gestión de exportaciones y la comercialización de insumos agrícolas.',
    careerProfile: [
      'Transforma fincas tradicionales en negocios estructurados, eficientes y generadores de ganancias reales',
      'Identifica fugas de dinero, desperdicio de insumos o ineficiencias operativas que afectan las utilidades',
      'Determina mediante datos y proyecciones si proyectos como la compra de maquinaria nueva o el cambio de cultivo serán exitosos',
      'Diseña estrategias financieras de contingencia para mantener la empresa a flote durante sequías, plagas o caídas de precios',
      'Sincroniza las tareas de siembra, cosecha, ordeño o vacunación para aprovechar al máximo el tiempo y los recursos disponibles'
    ],
    graduateProfile: [
      'Coordina la compra inteligente de insumos al por mayor y supervisar el almacenamiento, transporte y logística post-cosecha.',
      'Analiza datos económicos y técnicos para determinar si es viable inyectar capital en nuevas tecnologías, infraestructuras o cultivos.',
      'Diseña planes de contingencia financieros y operativos ante imprevistos climáticos (sequías, inundaciones), plagas o caídas de precios en el mercado.',
      'Adopta e integra software de registro de datos, sensores de campo, drones y herramientas de agricultura de precisión para modernizar el negocio.',
      'Desarrolla canales de distribución masiva y aplicar estrategias de marketing agropecuario para colocar productos en mercados nacionales e internacionales.',
      'Dirige, organiza y motiva tanto al personal obrero de campo como al personal técnico especializado.',
    ],
    entryRequirements: [
      'Planilla de datos del estudiante',
      '1 foto tipo carnet',
      'Fotocopia cédula de identidad (ampliada y centrada)',
      'Certificado de inscripción ante el Sistema Nacional de Ingreso SIN',
      'Copia partida de nacimiento original',
      'Notas certificadas originales',
      'Fondo negro certificado del título de bachiller o copia certificada',
      'Carpeta marrón oficio con ganchos'
    ],
    graduationRequirements: [
      'Planilla de datos del egresado',
      'Planilla de solvencia administrativa',
      'Copia de cédula de identidad',
      'Acta de veredicto  Trabajo de grado PFG',
      'Copia constancia de servicio a la comunidad'
    ],
    personInCharge: 'Esp. Gisela Chourio ',
    personInChargeTitle: 'Coordinadora de PFG. de Administración de Empresas Agropecuarias',
    personInChargeEmail: 'chouriog@unesur.edu.ve',

  },
  {
    id: 3,
    name: 'Contaduria Publica',
    degree: 'Licenciatura',
    faculty: 'Ciencias Sociales',
    modalities: ['Presencial'],
    centers: ['CU', 'C.Cortes'],
    duration: 5.0,
    academicRegime: 10.0,
    description: 'El Licenciado en Contaduría Pública, es un profesional integral capaz de gestionar y analizar la información financiera  tributaria, cumpliendo las normativas legales vigentes diseñando sistemas de control interno; actúa como un asesor que garantiza la integridad en los estados financieros adecuados a los  estándares nacionales e internacionales. En el mercado laboral, su campo de acción le permite ocupar cargos como contralor, auditor interno o externo, director de finanzas y consultores independientes. Puede desempeñarse en firmas internacionales de consultoría, entidades bancarias, organismos gubernamentales dentro de cualquier departamento contable en empresas de diversos sectores',
    careerProfile: [
      'Gestión financiera, auditoría, cumplimiento fiscal (impuestos), costos y consultoría estratégica empresarial.',
      'Matemática financiera, Estadística, Economía (Micro y Macro), Administración y Derecho (mercantil, laboral y tributario).',
      'Aplicación de normativas internacionales  para elaborar estados financieros (balances, estados de resultados).',
      'Evaluación interna y externa de los registros para verificar su veracidad, detectar fraudes y asegurar el cumplimiento de procesos.',
      'Cálculo, declaración y planeación fiscal estratégica conforme a las leyes impositivas vigentes.',
      'Análisis de presupuestos, evaluación de inversiones, fuentes de financiamiento y determinación del costo de producción',
    ],
    graduateProfile: [
      'Capacidad para emitir opiniones legales y técnicas sobre la razonabilidad y salud de la situación financiera de una entidad.',
      'Diseñar estrategias legales para optimizar la carga impositiva de las empresas, evitando sanciones y maximizando beneficios.',
      'Estructurar los costos operativos y proyecciones financieras para asegurar la rentabilidad del negocio.',
      'Identificar debilidades en el control interno de las organizaciones y proponer soluciones para mitigar riesgos financieros o administrativos.',
      'Traducir números complejos en informes claros que guíen a las gerencias en procesos de fusión, adquisición, expansión o inversión',
    ],
    entryRequirements: [
      'Planilla de datos del estudiante',
      '1 foto tipo carnet',
      'Fotocopia cédula de identidad (ampliada y centrada)',
      'Certificado de inscripción ante el Sistema Nacional de Ingreso SIN',
      'Copia partida de nacimiento original',
      'Notas certificadas originales',
      'Fondo negro certificado del título de bachiller o copia certificada',
      'Carpeta marrón oficio con ganchos',
    ],
    graduationRequirements: [
      'Planilla de datos del egresado',
      'Planilla de solvencia administrativa',
      'Copia de cédula de identidad',
      'Acta de veredicto  Trabajo de grado PFG',
      'Copia constancia de servicio a la comunidad',
    ],
    personInCharge: 'Esp. Gisela Chourio',
    personInChargeTitle: 'Coordinadora de PFG. de Contaduría Pública',
    personInChargeEmail: 'chouriog@unesur.edu.ve',

  },
  {
    id: 4,
    name: 'Ingeniería de Alimentos',
    degree: 'Licenciatura',
    faculty: 'Ciencias Sociales',
    modalities: ['Presencial', 'B-learning'],
    centers: ['CU', 'C.Cortes'],
    duration: 4.0,
    academicRegime: 9.0,
    description: 'El Ingeniero de Alimentos es un profesional  capacitado para diseñar, transformar y conservar productos alimenticios,  garantizando que sean seguros,  nutritivos y sensorialmente atractivos; integra la tecnología de procesos y microbiología, lidera la industrialización de materias primas bajo estrictos protocolos de inocuidad,  gestionando la eficiencia de las líneas de producción y el diseño de empaques funcionales con el desarrollo de nuevos productos. Su campo laboral le permite integrarse en grandes industrias de consumo masivo, plantas de procesamiento de lácteos, cárnicos, bebidas o vegetales. Puede desempeñarse con éxito como jefe de control de calidad, gerente de producción, director de investigación y desarrollo  o auditor de seguridad alimentaria en organismos de certificación',
    careerProfile: [
      'Diseño, control y optimización de procesos industriales de producción de alimentos.',
      'Matemática, Física, Química (general, orgánica y bioquímica) y Biología.',
      'Estudio de la composición de los alimentos y los microorganismos que los alteran o benefician.',
      'Procesos físicos y químicos como secado, pasteurización, congelación y destilación.',
      'Normativas de seguridad alimentaria nacionales e internacionales',

    ],
    graduateProfile: [
      'Capacidad para planificar y operar líneas de producción a escala industrial de manera eficiente.',
      'Implementación de sistemas de gestión de calidad (como HACCP, ISO 22000 y BPM) para evitar la contaminación de los productos.',
      'Creación de nuevos alimentos alineados a las tendencias del mercado.',
      'Dirección de análisis físico-químicos, microbiológicos y sensoriales (catas) de materias primas y productos terminados.',
      'Aplicación de leyes de etiquetado nutricional, regulaciones de exportación y normativas ambientales',

    ],
    entryRequirements: [
      'Planilla de datos del estudiante',
      '1 foto tipo carnet',
      'Fotocopia cédula de identidad (ampliada y centrada)',
      'Certificado de inscripción ante el Sistema Nacional de Ingreso SIN',
      'Copia partida de nacimiento original',
      'Notas certificadas originales',
      'Fondo negro certificado del título de bachiller o copia certificada',
      'Carpeta marrón oficio con ganchos',
    ],
    graduationRequirements: [
      'Planilla de datos del egresado',
      'Planilla de solvencia administrativa',
      'Copia de cédula de identidad',
      'Acta de veredicto  Trabajo de grado PFG',
      'Copia constancia de servicio a la comunidad',
    ],
    personInCharge: 'Msc. Angel Uzcategui',
    personInChargeTitle: 'Coordinador de PFG. de Ingeniería de Alimentos',
    personInChargeEmail: 'uzcateguia@unesur.edu.ve',

  },
  {
    id: 5,
    name: 'Construcción Civil',
    degree: 'T.S.U.',
    faculty: 'Ingeniería',
    modalities: ['Presencial'],
    duration: 110, //TODO: este tiene dos duraciones
    durationText: 'Unidades de credito',
    academicRegime: 3384,
    academicRegimeText: 'Horas académicas presenciales',
    description: 'El Ingeniero en Construcción Civil es un profesional estratégico capacitado para transformar planos en realidades tangibles, liderando la ejecución técnica y administrativa de obras de infraestructura y edificación. Su perfil se centra en la gestión integral del ciclo de vida de un proyecto, dominando desde la planificación de costos y presupuestos hasta la supervisión de la seguridad y la calidad en el terreno. Sus oportunidades, abarcan tanto el sector público como el privado en empresas constructoras, consultoras de ingeniería y organismos de vialidad o vivienda. Puede desempeñarse como administrador de obra, jefe de terreno, inspector técnico (ITO) o analista de costos, evaluando la factibilidad de grandes proyectos de infraestructura como puentes, carreteras y complejos habitacionales',
    careerProfile: [
      'Gestión de obras, administración de recursos (humanos, financieros y materiales) y control técnico de los procesos constructivos.',
      'Matemática, Física, Topografía y Mecánica de suelos.',
      'Estudio de las propiedades y comportamiento del hormigón/concreto, acero, madera, asfalto y nuevos materiales sustentables.',
      'Técnicas de edificación, obras viales (carreteras, puentes), hidráulicas (canales, represas) y de urbanismo.',
      'Planificación de tiempos , cubicación (cómputos métricos), presupuestos y licitaciones.',
      'Comprensión del comportamiento de los suelos y resistencia de materiales ante cargas y sismos.',
      'Normativas de seguridad laboral en obra y mitigación del impacto ambiental',
    ],
    graduateProfile: [
      'Capacidad para liderar equipos multidisciplinarios (obreros, técnicos, subcontratistas) en terreno, asegurando el avance físico del proyecto.',
      'Programar y controlar los costos, presupuestos y tiempos de entrega de la obra para evitar desviaciones.',
      'Supervisar que los materiales y procesos constructivos cumplan estrictamente con las normas técnicas y planos del proyecto.',
      'Capacidad para tomar decisiones rápidas ante imprevistos climáticos, del suelo o logísticos sin detener la producción.',
      'Manejo de contratos, leyes laborales, normativas urbanas y procesos de recepción municipal de obras.',

    ],
    entryRequirements: [
      'Planilla de datos del estudiante',
      '1 foto tipo carnet',
      'Fotocopia cédula de identidad (ampliada y centrada)',
      'Certificado de inscripción ante el Sistema Nacional de Ingreso SIN',
      'Copia partida de nacimiento original',
      'Notas certificadas originales',
      'Fondo negro certificado del título de bachiller o copia certificada',
      'Carpeta marrón oficio con ganchos',
    ],
    graduationRequirements: [
      'Planilla de datos del egresado',
      'Planilla de solvencia administrativa',
      'Copia de cédula de identidad',
      'Acta de veredicto  Trabajo de grado PFG',
      'Copia constancia de servicio a la comunidad',
    ],
    personInCharge: 'Msc. Rosaura Puentes',
    personInChargeTitle: 'Coordinadora de PNF. Ingeniería de Construcción Civil',
    personInChargeEmail: 'puentesr@unesur.edu.ve',
  },
  {
    id: 6,
    name: 'Construcción Civil',
    degree: 'Ingeniería',
    faculty: 'Ingeniería',
    modalities: ['Presencial'],
    duration: 220, //TODO: este tiene dos duraciones
    durationText: 'Unidades de credito',
    academicRegime: 6480,
    academicRegimeText: 'Horas académicas presenciales',
    description: 'El Ingeniero en Construcción Civil es un profesional estratégico capacitado para transformar planos en realidades tangibles, liderando la ejecución técnica y administrativa de obras de infraestructura y edificación. Su perfil se centra en la gestión integral del ciclo de vida de un proyecto, dominando desde la planificación de costos y presupuestos hasta la supervisión de la seguridad y la calidad en el terreno. Sus oportunidades, abarcan tanto el sector público como el privado en empresas constructoras, consultoras de ingeniería y organismos de vialidad o vivienda. Puede desempeñarse como administrador de obra, jefe de terreno, inspector técnico (ITO) o analista de costos, evaluando la factibilidad de grandes proyectos de infraestructura como puentes, carreteras y complejos habitacionales',
    careerProfile: [
      'Gestión de obras, administración de recursos (humanos, financieros y materiales) y control técnico de los procesos constructivos.',
      'Matemática, Física, Topografía y Mecánica de suelos.',
      'Estudio de las propiedades y comportamiento del hormigón/concreto, acero, madera, asfalto y nuevos materiales sustentables.',
      'Técnicas de edificación, obras viales (carreteras, puentes), hidráulicas (canales, represas) y de urbanismo.',
      'Planificación de tiempos , cubicación (cómputos métricos), presupuestos y licitaciones.',
      'Comprensión del comportamiento de los suelos y resistencia de materiales ante cargas y sismos.',
      'Normativas de seguridad laboral en obra y mitigación del impacto ambiental',
    ],
    graduateProfile: [
      'Capacidad para liderar equipos multidisciplinarios (obreros, técnicos, subcontratistas) en terreno, asegurando el avance físico del proyecto.',
      'Programar y controlar los costos, presupuestos y tiempos de entrega de la obra para evitar desviaciones.',
      'Supervisar que los materiales y procesos constructivos cumplan estrictamente con las normas técnicas y planos del proyecto.',
      'Capacidad para tomar decisiones rápidas ante imprevistos climáticos, del suelo o logísticos sin detener la producción.',
      'Manejo de contratos, leyes laborales, normativas urbanas y procesos de recepción municipal de obras.',

    ],
    entryRequirements: [
      'Planilla de datos del estudiante',
      '1 foto tipo carnet',
      'Fotocopia cédula de identidad (ampliada y centrada)',
      'Certificado de inscripción ante el Sistema Nacional de Ingreso SIN',
      'Copia partida de nacimiento original',
      'Notas certificadas originales',
      'Fondo negro certificado del título de bachiller o copia certificada',
      'Carpeta marrón oficio con ganchos',
    ],
    graduationRequirements: [
      'Planilla de datos del egresado',
      'Planilla de solvencia administrativa',
      'Copia de cédula de identidad',
      'Acta de veredicto  Trabajo de grado PFG',
      'Copia constancia de servicio a la comunidad',
    ],
    personInCharge: 'Msc. Rosaura Puentes',
    personInChargeTitle: 'Coordinadora de PNF. Ingeniería de Construcción Civil',
    personInChargeEmail: 'puentesr@unesur.edu.ve',
  },
  {
    id: 7,
    name: 'Informática',
    degree: 'Ingeniería',
    faculty: 'Ingeniería',
    modalities: ['Presencial'],
    centers: ['CU', 'C.Cortes'],
    duration: 5.0,
    academicRegime: 0,
    description: 'El Ingeniero en Informática, es un profesional que  protege la integridad, confidencialidad y disponibilidad de los datos en redes empresariales, aplica soluciones digitales con visión integral para diseñar, desarrollar o gestionar sistemas tecnológicos complejos,  dominando múltiples lenguajes de programación, gestión de bases de datos y seguridad de la información. En cuanto a su horizonte laboral, las oportunidades son prácticamente ilimitadas debido a la digitalización global, permitiéndole desempeñarse como líder de proyectos técnicos, arquitecto de software, analista de ciberseguridad o ingeniero de datos',
    careerProfile: [
      'Desarrollo de software, arquitectura de sistemas, gestión de redes, seguridad digital y transformación tecnológica.',
      'Matemática discreta, Álgebra, Cálculo, Lógica computacional y Estadística.',
      'Metodologías de desarrollo, lenguajes de programación y diseño de arquitectura de aplicaciones.',
      'Bases de datos relacionales y no relacionales, Big Data y minería de datos.',
      'Sistemas operativos, redes de computadoras, computación en la nube y virtualización.',
      'Protección de datos, criptografía, seguridad en redes y auditoría informática.',
      'Fundamentos de Inteligencia Artificial, Machine Learning y automatización de procesos',

    ],
    graduateProfile: [
      'Capacidad para escribir código limpio, eficiente y seguro en diversos lenguajes de programación.',
      'Liderar equipos de desarrollo utilizando metodologías modernas controlando tiempos, costos y calidad del software.',
      'Diseñar estructuras de datos robustas para el almacenamiento, procesamiento y análisis de grandes volúmenes de información.',
      'Implementar políticas y barreras de seguridad para proteger los activos digitales y la privacidad de los usuarios contra ciberataques',
    ],
    entryRequirements: [
      'Planilla de datos del estudiante',
      '1 foto tipo carnet',
      'Fotocopia cédula de identidad (ampliada y centrada)',
      'Certificado de inscripción ante el Sistema Nacional de Ingreso SIN',
      'Copia partida de nacimiento original',
      'Notas certificadas originales',
      'Fondo negro certificado del título de bachiller o copia certificada',
      'Carpeta marrón oficio con ganchos',
    ],
    graduationRequirements: [
      'Planilla de datos del egresado',
      'Planilla de solvencia administrativa',
      'Copia de cédula de identidad',
      'Acta de veredicto  Trabajo de grado PFG',
      'Copia constancia de servicio a la comunidad',
    ],
    personInCharge: 'Lcda. Alaisa Cruz',
    personInChargeTitle: 'Coordinadora de PNF. Ingeniería de Informática',
    personInChargeEmail: 'cruza@unesur.edu.ve',

  },
  {
    id: 8,
    name: 'Mecánica',
    degree: 'Licenciatura',
    faculty: 'Ingeniería',
    modalities: ['Presencial'],
    centers: ['CU', 'C.Cortes'],
    duration: 4.0,
    academicRegime: 12,
    description: 'El ingeniero en mecánica es un profesional integral y polivalente, cuyo perfil se fundamenta en el dominio  de la física, los principios de la termodinámica, la fluidodinámica y la ciencia de los materiales. Su formación lo capacita para diseñar, desarrollar, evaluar y mantener sistemas mecánicos y térmicos, transformando ideas abstractas en soluciones tecnológicas tangibles que optimizan la eficiencia y la productividad. En cuanto a su campo laboral, la versatilidad le permite insertarse con éxito en sectores industriales y tecnológicos. Estos profesionales son piezas clave en la industria automotriz, aeroespacial y ferroviaria, participando activamente en el diseño y manufactura de vehículos y sistemas de transporte',
    careerProfile: [
      'Transformación de la energía, diseño de maquinaria, automatización industrial y gestión del mantenimiento de activos físicos.',
      'Física (mecánica clásica, termodinámica), Matemática (cálculo, ecuaciones diferenciales) y Ciencia de los materiales.',
      'Dibujo asistido por computadora, resistencia de materiales y fatiga de componentes.',
      'Mecánica de fluidos, transferencia de calor, termodinámica, neumática e hidráulica.',
      'Motores de combustión, turbinas, sistemas de refrigeración, aire acondicionado y energías renovables (eólica, solar).',
      'Procesos de fundición, mecanizado , soldadura, metalurgia y comportamiento de polímeros y compuestos.',
      'Gestión del mantenimiento preventivo, predictivo y correctivo de maquinaria industrial',
    ],
    graduateProfile: [
      'Capacidad para calcular, simular y construir mecanismos, herramientas y estructuras mecánicas desde cero.',
      'Planificar y dirigir estrategias para maximizar la vida útil de los equipos de una planta y evitar paradas de producción.',
      'Optimizar sistemas térmicos y de fluidos (calderas, sistemas de bombeo, redes de vapor) para reducir el consumo de combustible y energía.',
      'Integrar sistemas mecánicos con componentes electrónicos y de control (PLC, sensores) para automatizar líneas de producción.',
      'Utilizar técnicas avanzadas (análisis de vibraciones, termografía, análisis de aceite) para predecir cuándo va a fallar una máquina.',
    ],
    entryRequirements: [
      'Planilla de datos del estudiante',
      '1 foto tipo carnet',
      'Fotocopia cédula de identidad (ampliada y centrada)',
      'Certificado de inscripción ante el Sistema Nacional de Ingreso SIN',
      'Copia partida de nacimiento original',
      'Notas certificadas originales',
      'Fondo negro certificado del título de bachiller o copia certificada',
      'Carpeta marrón oficio con ganchos',
    ],
    graduationRequirements: [
      'Planilla de datos del egresado',
      'Planilla de solvencia administrativa',
      'Copia de cédula de identidad',
      'Acta de veredicto  Trabajo de grado PFG',
      'Copia constancia de servicio a la comunidad',
    ],
    personInCharge: 'Ing. Luis Paz',
    personInChargeTitle: 'Coordinador de PNF. Ingeniería Mecánica',
    personInChargeEmail: 'pazl@unesur.edu.ve',

  },
  {
    id: 10,
    name: 'Ingeniería Industrial',
    degree: 'Licenciatura',
    faculty: 'Ciencias Sociales',
    modalities: ['Presencial'],
    centers: ['CU'],
    duration: 5.0,
    academicRegime: 0,
    description: 'El ingeniero industrial es un profesional que se encarga de diseñar, optimizar y gestionar sistemas productivos de diversas empresas de manufactura, desde producción automotriz, alimentos o textiles, supervisando el movimiento de los materiales desde sus proveedores hasta el consumidor final, también se encarga de su distribución local y global. Dentro de su campo de acción se encuentra la planificación, ejecución supervisión y control de los procesos industriales eficientes y de calidad, planes de mercadeo. El seguimiento de los aspectos económicos, financieros y administrativos, de la administración del talento Humano',
    careerProfile: [
      'Optimización de procesos, aumento de la productividad, reducción de costos, gestión de la cadena de suministro y control de calidad.',
      'Matemática (cálculo, álgebra), Estadística, Investigación de operaciones y Ciencias económicas.',
      'Planificación, programación y control de la fabricación de bienes o prestación de servicios.',
      'Gestión de inventarios, compras, almacenamiento, transporte y distribución de productos.',
      'Uso de metodologías estadísticas (como Seis Sigma o Lean Manufacturing) para eliminar defectos y estandarizar procesos.',
      'Optimización de los movimientos y tiempos del personal en sus puestos de trabajo para mejorar el rendimiento y cuidar su salud.',
      'Evaluación de proyectos de inversión, análisis de costos y presupuestos empresariales.',
    ],
    graduateProfile: [
      'Planificar la distribución física de máquinas y estaciones de trabajo para maximizar el flujo operativo y la seguridad.',
      'Liderar proyectos multidisciplinarios desde su concepción técnica hasta su viabilidad económica y ejecución.',
      'Coordinar equipos humanos y diseñar planes de higiene y seguridad industrial para prevenir accidentes.',
    ],
    entryRequirements: [
      'Planilla de datos del estudiante',
      '1 foto tipo carnet',
      'Fotocopia cédula de identidad (ampliada y centrada)',
      'Certificado de inscripción ante el Sistema Nacional de Ingreso SIN',
      'Copia partida de nacimiento original',
      'Notas certificadas originales',
      'Fondo negro certificado del título de bachiller o copia certificada',
      'Carpeta marrón oficio con ganchos',
    ],
    graduationRequirements: [
      'Planilla de datos del egresado',
      'Planilla de solvencia administrativa',
      'Copia de cédula de identidad',
      'Acta de veredicto  Trabajo de grado PFG',
      'Copia constancia de servicio a la comunidad',
    ],
    personInCharge: 'Dra. Jacqueline Romero',
    personInChargeTitle: 'Coordinadora de PNF. Ingeniería Industrial',
    personInChargeEmail: 'romeroj@unesur.edu.ve',

  },
];

interface OfertaAcademicaPageProps {
  careers?: Career[];
}

const OfertaAcademicaPage = ({ careers: externalCareers }: OfertaAcademicaPageProps) => {
  const [search, setSearch] = useState('');
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);
  const data = externalCareers || SAMPLE_CAREERS;

  const filtered = useMemo(() => {
    if (!search.trim()) return data;
    const q = search.toLowerCase();
    return data.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.faculty?.toLowerCase().includes(q) ||
        c.degree?.toLowerCase().includes(q)
    );
  }, [search, data]);

  return (
    <div className="flex-1 flex flex-col overflow-y-auto grid-pattern relative">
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
          onChange={setSearch}
          totalResults={filtered.length}
        />

        <div className="space-y-4">
          {filtered.length > 0 ? (
            filtered.map((career) => (
              <CareerCard
                key={career.id}
                career={career}
                onViewDetails={setSelectedCareer}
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
          onClose={() => setSelectedCareer(null)}
        />
      )}
    </div>
  );
};

export default OfertaAcademicaPage;