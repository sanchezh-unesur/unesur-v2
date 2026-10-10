# Decreto de Creación UNESUR — Feature Document

## Objective
Mostrar el decreto de creación (Strapi singleType `decreto-creacion`) en `unesur-web` con identidad UNESUR, accesible desde el submenú Universidad.

## Problem
El decreto solo vive en el CMS Strapi como singleType; la web no tiene página para el texto legal fundacional (título, número, fecha, gaceta, texto completo, considerandos, artículos, imagen/documento).

## Why
Dar visibilidad institucional al sustento legal de la universidad (Decreto N° 819, 08/05/2000, Gaceta Oficial N° 36.945) con lectura formal y descargable si hay archivo.

## Scope
- Fuente: `GET /api/decreto-creacion?populate=imagenDecreto` (singleType, endpoint derivado de `info.singularName: decreto-creacion`; `info.pluralName: decretos-creacion` se conserva por validación Strapi; sin `collectionName`).
- Ruta canónica: `/universidad/decreto-creacion` (hija de Universidad, coherente con `getActiveSection` fallback a `universidad`).
- Componente: página `DecretoCreacion` + capa `src/lib/strapi.ts` (`getDecretoCreacion`, tipos `DecretoCreacion`) con `VITE_STRAPI_URL` (default `http://localhost:1337`).

## Constraints
- Identidad `DESIGN_UNESUR.md`: sharp 0px, uppercase tracking 0.2em, primary #1E40AF, secondary #16A34A, `grid-pattern`, `geometric-accent`, Inter + Material Symbols, dark mode.
- Sin librerías nuevas (solo `fetch` nativo; `react-router` ya existe). Richtext se renderiza como texto estructurado simple sin `react-markdown` (tolerar string markdown y bloques Strapi).
- No tocar Strapi (factories core puros); solo lectura pública. Si 404/null (draft sin publicar) o 403, mostrar estado vacío con mensaje, no crashear.
- Route: delegated direct (explorer ya consumido; writer único). Writer NO commitea (root git sin commits + .git anidado; parent owns delivery).

## Checklist
- [x] T1 — Capa datos Strapi (`src/lib/strapi.ts` + tipos `DecretoCreacion`): `DECRETO_QUERY`, `getDecretoCreacion(signal)`, `normalizeDecreto` v4/v5 tolerante, `extractSingle` para `{data: object|null}`, reuso de `asString`/`normalizeFoto`. Checks: `npx tsc --noEmit`.
- [x] T2 — Página DecretoCreacion (`src/components/DecretoCreacion/DecretoCreacion.tsx`): Header reusable, hero legal con número/fecha/gaceta, secciones texto completo/considerandos/artículos, imagen o enlace descarga si `imagenDecreto` es file-PDF, estados loading/error/vacío estilo `Autoridades.tsx`, responsive. Checks: render local, dark mode, revisión visual sharp/uppercase.
- [x] T3 — Navegación Universidad (`navConfig.ts` items + `App.tsx` ruta `universidad/decreto-creacion`): ítem `Decreto de Creación` icono `description` visible en top-nav, Sidebar y drawer. Checks: navegar a `/universidad/decreto-creacion` muestra página; `npx tsc --noEmit`.
- [x] T4 — Verificación final: `npx tsc --noEmit` + `npm run build`, spot-check visual, `git status` acotado a superficies autorizadas.
- [x] T5 — Render de richtext (corrección usuario 2026-10-09): `**Texto**` debe verse en negritas. Parser liviano sin dependencias en `DecretoCreacion.tsx` (negrita/itálica/código/enlaces + bloques básicos) y preservar marcas en `blockText` de `strapi.ts`. Sin `dangerouslySetInnerHTML`, sin `react-markdown`. Checks: `npx tsc --noEmit` + `npm run build`.

## Authorized scope (allowed edit surfaces)
- `unesur-web/src/lib/strapi.ts`
- `unesur-web/src/components/DecretoCreacion/`
- `unesur-web/src/components/navigation/navConfig.ts`
- `unesur-web/src/App.tsx`

## Acceptance criteria
- `/universidad/decreto-creacion` muestra título, número, fecha (formato es-VE), gaceta, texto completo y secciones opcionales si existen, con imagen o descarga cuando hay `imagenDecreto`.
- Accesible desde submenú Universidad (desktop + drawer móvil).
- Identidad UNESUR verificada: documento sharp, labels uppercase, hero `bg-primary`, fondo `grid-pattern`, acento geométrico, dark mode.
- Sin regresión de rutas existentes; build/TS limpio; sin nuevas dependencias.
- Richtext con formato visible: `**negrita**`, `*itálica*`, `` `código` `` y `[enlaces]` se renderizan, no se muestra el marcado crudo.

## Progress
- 2026-10-09: creado tras exploración (singleType confirmado, endpoint singular, Autoridades como patrón, submenu con 1 ítem). Route: delegated direct (mapping trigger: >5 lookups; writer trigger: 2+ ficheros no triviales).
- 2026-10-09: T1–T3 implementados por writer único (retry tras corregir skill path react-doctor a .config/opencode). T4 verificado por writer + spot-check parent. Sin commits (parent owns delivery).

## Verification evidence
- Writer: `npx tsc --noEmit`: exit 0 limpio; `npm run build`: exit 0 (62 módulos, 13.21s, dist emitido).
- Parent spot-check: `npx tsc --noEmit` en unesur-web: pass sin output; `git status --short` (nested unesur-web): M App.tsx, M navConfig.ts, ?? DecretoCreacion/, ?? lib/ — todo dentro de superficies; .env.example y Autoridades/ preexistentes intactos.
- `git diff`: App.tsx suma import + ruta decreto (más autoridades pendiente de commit previo, sin regresión); navConfig suma Autoridades + Decreto en items universidad.
- Desvíos equivalentes: breadcrumb usa `url` (interfaz real de Header, no `path`); richtext aplanado a texto en strapi.ts; normalizer retorna null si vacío para reusar empty-state.
- Pendiente: spot-check visual contra Strapi vivo (publicar singleType + VITE_STRAPI_URL).
- T5 (2026-10-09): writer corrigió richtext — `blockText` preserva marcas (bold/itálica/código/tachado, headings, listas, citas, links) y componente renderiza subset markdown a elementos React sin dependencias ni innerHTML. Writer: tsc exit 0 + build 62 módulos 16.33s. Parent spot-check: tsc pass. Sin commits.

## Next step
- Levantar Strapi, publicar decreto-creacion con populate imagenDecreto y abrir con VITE_STRAPI_URL para verificar /universidad/decreto-creacion. Delivery (commit/PR) bajo política ordinaria; RDD off.
