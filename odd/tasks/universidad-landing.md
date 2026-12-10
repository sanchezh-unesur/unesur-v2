# Universidad Landing — Feature Document

Objetivo: publicar el contenido de `Universidad.docx` en la sección Universidad de `unesur-web` como landing en `/`.
Branch: ninguno nuevo (árbol ya tiene trabajo previo sin commitear; el parent no commitea).
Runner: `npx tsc --noEmit` + `npm run build` + `npm run lint` en `unesur-web`.
Estrategia de entrega: sin commits (árbol sucio con features previas; delivery queda bajo decisión del usuario).

## Specs

**S1 — Landing en `/`.** La ruta índice (`/`) deja de ser `WIP` y muestra `UniversidadLanding`.
Debe renderizar sin depender de red: hero, reseña (extracto), datos generales, misión/visión,
objetivos, símbolos e importancia regional son **texto fijo** en el frontend.
Criterio: con Strapi caído la página carga igual; solo los bloques Sedes y Contacto muestran
su propio estado de error.

**S2 — Reseña histórica no se duplica.** El landing muestra únicamente el párrafo introductorio
(ver S2.1) y un enlace a `/universidad/resena-historica`. El cuerpo histórico vive en la
colección Strapi `resena-historica`, cargado como 4 entradas cronológicas (ver S2.2).
Criterio: ninguna sección histórica completa aparece dos veces en el sitio.

S2.1 extracto (verbatim):
> La Universidad Nacional Experimental Sur del Lago «Jesús María Semprúm» (UNESUR) es una institución pública de educación universitaria creada para contribuir a la formación de profesionales y al desarrollo de la región Sur del Lago de Maracaibo. Su sede administrativa está en Santa Bárbara del Zulia, municipio Colón, estado Zulia.

S2.2 entradas (título → contenido): ver `unesur-strapi/content/resena-historica/`.

**S3 — Datos generales.** Seis filas label/valor, texto fijo:

| Label | Valor |
| --- | --- |
| Nombre completo | Universidad Nacional Experimental Sur del Lago «Jesús María Semprúm» |
| Siglas | UNESUR |
| Naturaleza | Institución pública de educación universitaria experimental |
| Creación como universidad pública | 8 de mayo de 2000 |
| Ubicación | Santa Bárbara del Zulia, municipio Colón, estado Zulia, Venezuela |
| Lema institucional | «Somos la Universidad que Forma y Produce» |

**S4 — Misión y Visión.** Texto fijo. Misión (3 párrafos), Visión (2 párrafos), verbatim:

Misión:
1. La misión de UNESUR se fundamenta en la formación profesional de calidad, la creación humana, la responsabilidad ética y social y la interacción permanente con las comunidades.
2. La institución busca contribuir al desarrollo integral de las personas mediante una educación universitaria que promueva el conocimiento científico, el pensamiento crítico y los valores humanos, con una formación pluralista y democrática basada en la justicia, la solidaridad, la libertad, el respeto y la pertinencia social.
3. En esencia, su misión es formar profesionales integrales, capaces de utilizar sus conocimientos y habilidades para contribuir al progreso de la región y del país, mediante la docencia, la investigación y la participación comunitaria.

Visión:
1. La visión de UNESUR es consolidarse como una institución universitaria de referencia nacional en las actividades académicas, científicas y de investigación, especialmente en el sector agropecuario.
2. Busca mantener una estructura académica flexible, capaz de adaptarse a los cambios sociales, educativos, económicos y tecnológicos, y ofrecer servicios educativos de calidad que promuevan la igualdad de oportunidades, la equidad y la excelencia académica. Proyecta un modelo que integra la formación académica con el desarrollo científico, tecnológico y comunitario.

**S5 — Objetivos institucionales.** Siete ítems numerados `01`–`07`, texto fijo, sin resumir:

1. Contribuir a la preparación académica, profesional y humana de los jóvenes, promoviendo valores éticos, responsabilidad social y compromiso ciudadano.
2. Estimular la investigación científica, la creación intelectual y el desarrollo de conocimientos que contribuyan al progreso de Venezuela.
3. Participar en el crecimiento de la región Sur del Lago mediante proyectos educativos, productivos y comunitarios.
4. Promover la conservación, protección y recuperación de los recursos naturales, fomentando una cultura de responsabilidad ambiental.
5. Impulsar estudios sobre la realidad de las zonas fronterizas y promover la integración entre las comunidades de territorios cercanos.
6. Establecer relaciones de cooperación con empresas, productores y organizaciones para desarrollar proyectos que contribuyan al crecimiento económico regional.
7. Trabajar con las comunidades para identificar sus necesidades, limitaciones y potencialidades, promoviendo soluciones mediante la educación y el conocimiento.

**S6 — Símbolos.** Tres sub-bloques, texto fijo. `Bandera e himno` se OMITE (vacío en el documento fuente).
- Nombre institucional: El nombre «Universidad Nacional Experimental Sur del Lago “Jesús María Semprúm”» representa la naturaleza pública y experimental de la institución, su ubicación geográfica y su denominación distintiva.
- Lema institucional: «Somos la Universidad que Forma y Produce» — Refleja la relación entre la preparación académica y el desarrollo productivo, y la importancia de vincular el conocimiento universitario con las necesidades económicas y sociales de la región.
- Logo institucional: Composición gráfica con elementos geométricos en tonos azules y grises, una figura blanca central y franjas verdes en la parte inferior, acompañada por las siglas UNESUR. Se utiliza en documentos, publicaciones, comunicaciones y materiales de las actividades universitarias.
Render: usar `src/assets/logo_unesur.png` junto a la descripción del logo.

**S7 — Importancia para el Sur del Lago.** Tres párrafos, texto fijo, al final del relato institucional (no en la colección de reseña: no es un período histórico).

1. UNESUR es mucho más que un centro de formación académica: es un espacio de desarrollo, investigación y transformación social para los habitantes del Sur del Lago. Permite que jóvenes y adultos accedan a estudios universitarios, disminuyendo las dificultades de trasladarse a otras ciudades para estudiar.
2. Su orientación hacia la producción favorece la preparación de profesionales para actividades agrícolas, pecuarias, industriales y administrativas. Mediante la investigación y la producción intelectual genera conocimientos para mejorar los procesos productivos y resolver problemas de la región. Promueve la participación de estudiantes y docentes en actividades comunitarias, con valores de solidaridad, cooperación y responsabilidad social.
3. Contribuye a incorporar conocimientos y herramientas tecnológicas en los procesos educativos y productivos, favoreciendo la innovación. La relación entre la universidad y su entorno es uno de sus principales aportes: permite aprovechar la formación profesional para responder a las necesidades económicas, tecnológicas y sociales de la región, y preparar profesionales comprometidos con el bienestar colectivo y el desarrollo de Venezuela.

**S8 — Sedes desde Strapi.** Nuevo `collectionType sede` (`nombre`, `tipo` enum `Sede principal`|`Núcleo`|`Sede`, `ubicacion`, `orden`, `activo`).
Endpoint `GET /api/sedes?sort=orden:asc&filters[activo][$eq]=true&pagination[pageSize]=100`.
Registros: Sede principal → Santa Bárbara del Zulia; Núcleo → Santa Cruz de Mora; Núcleo → Marco Tulio Carrillo; Sede → Jesús María Semprúm; Sede → Miguel Ángel Prado; Sede → Francisco Javier Pulgar.
Los seis registros se entregan como `unesur-strapi/content/universidad/sedes.json` para carga manual en el admin (sin seed automático, ver L4).
Criterio: agrupadas por `tipo` en ese orden; `ubicacion` vacía no se renderiza. Si Strapi falla, el bloque muestra su estado de error sin romper la página.

**S9 — Contacto desde Strapi.** Nuevo `singleType contacto`: `direccionPrincipal`, `direccionRectorado`, `telefonos` (text, uno por línea), `instagram`, `facebook`, `youtube`, `email`.
Endpoint `GET /api/contacto`. Se renderiza el handle como texto; el enlace solo si existe URL (no se inventan URLs).
Valores: dirección principal `Vía Aeropuerto, Hacienda La Glorieta, Santa Bárbara del Zulia, Municipio Colón, Estado Zulia.`; rectorado `Avenida 8, antes de Santo Domingo, edificio Rectorado, Santa Bárbara del Zulia, municipio Colón, estado Zulia.`; teléfonos `+58 (275) 555 1036`, `+58 (275) 555 1087`; `@unesuroficial`, `Unesur`, `UnesurTv`.
Los valores se entregan como `unesur-strapi/content/universidad/contacto.json` para carga manual en el admin.

**S10 — Consistencia del nombre.** El nombre institucional se escribe `«Jesús María Semprúm»` (con acento, como el documento fuente y el decreto). Normalizar las dos páginas existentes que hoy dicen `Semprum`.

**S11 — Sin regresión.** `tsc --noEmit`, `npm run build` y `npm run lint` limpios; las rutas existentes (`/universidad/autoridades`, `/universidad/decreto-creacion`, `/universidad/resena-historica`, `/academia`, `/fondo-editorial`) siguen funcionando.

## Tasks

- [x] T1 — Documento de feature + contrato de datos en `src/lib/strapi.ts` (`Sede`, `getSedes`, `Contacto`, `getContacto`). Route: inline (parent, es el seam compartido). Specs: S8, S9.
- [x] T2 — Strapi: `sede` collectionType + `contacto` singleType con controller/route/service. Route: delegated (writer A, unidad paralela). Specs: S8, S9.
- [x] T3 — Frontend: `src/components/Universidad/UniversidadLanding.tsx` + ruta índice. Route: delegated (writer B, unidad paralela). Specs: S1–S9.
- [x] T4 — Content pack de reseña histórica (4 entradas markdown). Route: inline. Specs: S2.2.
- [x] T5 — Normalización `Semprúm` en Reseña y Decreto. Route: inline. Specs: S10.
- [x] T6 — Verificación: `tsc`, `build`, `lint`, revisión de superficies + verifier independiente (Risk: item 6).
- [x] T7 — Content pack de sedes y contacto (`content/universidad/`) tras bloqueo del verifier en S8/S9. Route: inline.
- [x] T8 — Correcciones del verifier: `getContacto` trata 404 como no publicado; grupo "Otras sedes" para `tipo` fuera del enum. Route: inline.
- [x] T9 — Tests de regresión (`node --test`, sin dependencias nuevas): copia verbatim + contrato Strapi. Route: inline.

## Allowed edit surfaces (global)
- `odd/tasks/universidad-landing.md`
- `unesur-web/src/lib/strapi.ts`
- `unesur-web/src/components/Universidad/`
- `unesur-web/src/App.tsx`
- `unesur-web/src/components/ResenaHistorica/ResenaHistorica.tsx`
- `unesur-web/src/components/DecretoCreacion/DecretoCreacion.tsx`
- `unesur-web/tests/`
- `unesur-web/package.json`
- `unesur-strapi/src/api/sede/`
- `unesur-strapi/src/api/contacto/`
- `unesur-strapi/content/resena-historica/`
- `unesur-strapi/content/universidad/`
- `unesur-strapi/tests/`
- `unesur-strapi/package.json`
- `unesur-strapi/types/generated/contentTypes.d.ts` (regenerado, no editado a mano)

## Log

L1 (2026-12-10, pedido original): «Tengo este documento el cual tiene la informacion que se quiere poner en unesur-web en la parte de universidad (practicamente le landing page de la pagina) por favor analiza su contenido y si es mejor colocarla como parte de strapi o fija en el front end, sol eso por favor, no haremos ninguna cambio hasta determinar eso primero». Adjunto: `Universidad.docx`.

L2 (2026-12-10): el usuario respondió al único fork abierto (misión/visión editable sin deploy): «No, creo que eso lleva un prtocolo para cambiar». Queda fijo en el frontend.

L3 (2026-12-10): aprobado el desglose bloque por bloque (B1–B9) y los 4 capítulos de reseña: «Me parece bien, por favor procede de la manera sugerida».

L4 — decisiones tomadas sin consulta (registradas para revisión):
- Sin componentes Strapi (`src/components/shared/*`): el proyecto no usa ninguno; `telefonos` va como `text` uno por línea y las redes como strings. Menor riesgo de arranque, mismo resultado.
- Redes sin URL: se muestran como texto. No se deducen URLs desde el handle.
- `ubicacion` vacía en 5 de 6 sedes: no se inventan municipios.
- `email` en el singleType pero sin valor: el documento no trae uno.
- Sin seed script para la reseña: se entrega content pack markdown para cargar en el admin. Un bootstrap que reinserta contenido podría resucitar entradas borradas por la institución.

L5 — Verificación (2026-12-10): verifier independiente devolvió `partial`. PASS en S1–S7, S10, S11. PARTIAL en S8/S9: los schemas y el consumo estaban correctos, pero los registros (6 sedes, valores de contacto) no se habían entregado en ninguna forma ni existían en la DB. Blockers aceptados y corregidos:
- Se crea `unesur-strapi/content/universidad/` con `sedes.json`, `contacto.json` y `README.md` (carga manual, coherente con L4).
- Advisories del verifier aplicados: `getContacto` ahora devuelve `null` en 404 (Strapi responde 404, no `data:null`, en un single type sin publicar; antes el bloque mostraba error en lugar del estado vacío); el agrupado de sedes ya no descarta en silencio un `tipo` fuera del enum (grupo final "Otras sedes").
- `getDecretoCreacion` tiene el mismo patrón 404 que corregí en `getContacto`, pero queda como follow-up: es código previo a esta feature y no estaba en superficie.

L6 — Tests de regresión (2026-12-10): se agregan `unesur-web/tests/universidad-landing.copy.test.mjs` y `unesur-strapi/tests/sede-contacto-schema.test.mjs` con `node --test` (sin dependencias nuevas, script `npm test` en ambos proyectos). Fijan la copia institucional verbatim (para que nadie la "mejore" en un refactor), la ausencia de Bandera/himno, el aislamiento del bloque estático, el contrato de ambos schemas, los endpoints y los content packs. Esto ataca el Risk item 6 que motivó al verifier.

L7 — Verificación final observada (2026-12-10):
- `unesur-web`: `npm test` 4/4 pass · `npx tsc --noEmit` exit 0 · `npm run lint` exit 0 · `npm run build` exit 0.
- `unesur-strapi`: `npm test` 6/6 pass · `npx tsc --noEmit` exit 0 · `strapi ts:generate-types` regeneró los tipos (93 líneas añadidas, 0 borradas).
- Sin commits: el árbol trae trabajo previo sin commitear de features anteriores (autoridades, decreto, reseña) y la entrega queda bajo decisión del usuario.
- Pendiente de contenido (no de código): cargar en el admin los 4 capítulos de reseña y los 7 registros de `content/universidad/`. Hasta entonces el landing muestra las dos tarjetas de "no publicado" y la reseña sigue vacía.

L8 (2026-12-10, correcciones pedidas por el usuario con capturas): «en image.png se puede observar como le header quedo roto, por favor arreglalo» y «seria mejor que los elementos quedaran de la siguiente forma: Titulo / caja con LOGO / Texto».
- **Header aplastado (bug real, medido en vivo).** El root de la página era `flex-1 flex flex-col` dentro de un `main` de altura fija: en una columna flex los hijos se comprimen, y `Header` tiene `overflow-hidden` (min-height resuelve a 0). Medido: header 82px con 148px de contenido, lema recortado. En `/universidad/decreto-creacion` medía 205px porque su contenido es corto, así que el bug es latente para cualquier página larga. Fix local: el root del landing pasa a flujo de bloque (`flex-1 overflow-y-auto`), sin columna flex. Verificado: header 150px, `scrollHeight` 148.
- **Símbolos.** Nombre y lema pasan a dos columnas; el logo va en fila propia con el patrón título → caja con logo centrado → texto debajo, en lugar de compartir columna estrecha con el texto (que lo partía en líneas de 3 palabras).
- **Asset del logo.** En paralelo el usuario reemplazó `src/assets/logo_unesur.png` (trackeado, ahora borrado) por `src/assets/logo.jpg` (untracked) y actualizó el import. El test que fijaba el nombre del archivo falló — hizo su trabajo — y se relajó a "el logo viene de assets" con cualquier extensión.
- Verificación: `npm test` 4/4 · `tsc` 0 · `lint` 0 · `build` 0. Revisión visual en navegador (dev server) del header y del bloque Símbolos.
- Nota de árbol: la baja de `logo_unesur.png` queda en el working tree; el usuario decide si la commitea como rename.

L9 (2026-12-10, pedido del usuario): «en la parte de contacto colocar el logo correcto de cada red social (instagram, facebook, youtube) pero en la tipografia que se esta usando». Verificado que Material Symbols excluye logos de terceros por razones legales (README de google/material-design-icons), así que no se puede con la fuente de iconos. Decisión del usuario: los tres monocromos.
- Nuevo `src/components/Universidad/SocialIcon.tsx`: marcas de Instagram, Facebook y YouTube como SVG inline con paths de Simple Icons (CC0), `viewBox="0 0 24 24"` y `fill="currentColor"`, sin dependencias nuevas.
- `ContactItem` acepta `brand?` y renderiza el SVG en lugar del glifo Material; los rows que no son marcas (direcciones, teléfonos, correo) siguen con Material Symbols a `text-2xl` (24px), el mismo tamaño óptico que el SVG (`w-6 h-6`).
- Tests: 5/5, con un caso nuevo que fija la decisión (ningún `icon: 'public' | 'groups'` para redes, los tres brands presentes, `currentColor` y viewBox 24).
- Verificación: `tsc` 0 · `lint` 0 · `build` 0 · `test` 5/5. Sin revisión visual en navegador: el bloque Contacto solo pinta con el single type publicado, y Strapi no está corriendo con datos.
