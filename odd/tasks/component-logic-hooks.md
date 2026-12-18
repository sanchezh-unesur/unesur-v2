# Component Logic Hooks — Feature Document

Objetivo: separar la lógica de los componentes React de `unesur-web/src/components` en hooks hermanos `use<NombreDelComponente>`, dejando los `.tsx` como capa visual.
Branch: `refactor/component-hooks` (work-unit commits por fase; sin push/PR).
Runner: `npm test` + `npx tsc --noEmit` + `npm run lint` + `npm run build` en `unesur-web`.

## Specs

**S1 — Lógica en hooks hermanos.** Todo componente con estado, efectos, refs, contexto, parámetros de ruta, handlers, derivaciones de datos, helpers de formato o constantes/datos no visuales delega esa parte en un archivo hermano `use<NombreDelComponente>.ts` (o `.tsx` solo si el hook necesita JSX; se prefiere `.ts`). El `.tsx` conserva markup, clases visuales y el cableado de props/hook.

**S2 — Presentacionales puros.** Componentes que solo mapean props a JSX y clases (por ejemplo `SectionHeading`, `StateCard`, `SocialIcon`, `UniversidadSectionPage`, las `*Page` wrapper, `BookDetailModal`, `CareerDetailModal`, `EmptyState`, `HotBadge`, `Header`) no necesitan hook y quedan como están.

**S3 — Sin cambios observables.** Markup, textos, rutas, estilos, exports default, estados loading/error/vacío y comportamiento async se mantienen. Los renderers de contenido markdown (`resenaContenido.tsx`, y `decretoContenido.tsx` si se extrae) siguen siendo módulos de render, no hooks.

**S4 — Verificación por fase.** Cada fase deja `npm test` (10/10), `npx tsc --noEmit`, `npm run lint` y `npm run build` limpios, y queda en un commit propio en la branch.

**S5 — Tema light.** No se reintroducen referencias al theme dark (`tests/theme-light.test.mjs` sigue verde).

**S6 — Utilidades fuera de alcance.** `lib/strapi.ts`, `navigation/navConfig.ts`, `librosFilterContext.tsx` (contexto/hook consumidor), `types.ts`, `sampleData.ts`, `sectionStyles.ts` y assets no se refactorizan salvo el hook del provider donde corresponda.

## Tasks

- [x] T1 — Fase 1: Universidad (`ContactoFooter`, `Sedes`). Specs: S1, S3, S4, S5. Hook: `useContactoFooter.ts`, `useSedes.ts`; tests actualizados para leer hooks. Commit: `6cbc8c0`.
- [x] T2 — Fase 2: Autoridades y Reseña Histórica (`Autoridades`, `AutoridadCard`, `ResenaHistorica` + `ResenaTimelineCard`, `ResenaDetalle`). Specs: S1, S3, S4, S5. Hooks: `useAutoridades.ts`, `useAutoridadCard.ts`, `useResenaHistorica.ts`, `useResenaTimelineCard.ts`, `useResenaDetalle.ts`. Commit: `11c1a6d`.
- [x] T3 — Fase 3: DecretoCreación (`useDecretoCreacion` + renderer `decretoContenido.tsx`). Specs: S1, S3, S4, S5. Renderer extraído a `decretoContenido.tsx` (`renderDecretoContenido`). Commit: `2dd135f`.
- [x] T4 — Fase 4: Libros (`LibrosPage`, `LibrosFilterProvider`, `BookCard`, `BookMetaInfo`, `BookRating`, `LibrosSortBar`, `LibrosToolbar`, `PaginationControls`). Specs: S1, S3, S4, S5. Hooks: `useLibrosPage.ts`, `useLibrosFilterProvider.ts`, `useBookCard.ts`, `useBookMetaInfo.ts`, `useBookRating.ts`, `useLibrosSortBar.ts`, `useLibrosToolbar.ts`, `usePaginationControls.ts`. Commit: `5caeccd`.
- [x] T5 — Fase 5: Oferta Académica y Postgrado (`OfertaAcademicaPage`, `CareerCard`, `CareerSearch`, `OfertaPostGrado`, `OfertaAcademica`, `OfertaAcademicaItem`, `NoConducente`, `CreacionIntelectual`, `ProgramaDetalle`). Specs: S1, S3, S4, S5. Hooks: `useOfertaAcademicaPage.ts`, `useCareerCard.ts`, `useCareerSearch.ts`, `useOfertaPostGrado.ts`, `useOfertaAcademica.ts`, `useOfertaAcademicaItem.ts`, `useNoConducente.ts`, `useCreacionIntelectual.ts`, `useProgramaDetalle.ts`. Commit: `a1cf6b8`.
- [x] T6 — Fase 6: Layout y navegación (`Index`, `Sidebar`, `NavigationDrawer`). Specs: S1, S3, S4, S5. Hooks: `useIndex.ts`, `useSidebar.ts`, `navigation/useNavigationDrawer.ts`. Commit: `d78c716`.
- [x] T7 — Fase 7: Datos estáticos restantes (`UniversidadLanding`, `MisionYVision`, `ObjetivosInstitucionales`, `Simbolos`, `ImportanciaSurDelLago`, `Extension`). Specs: S1, S2, S3, S4, S5. Hooks: `useUniversidadLanding.ts`, `useMisionYVision.ts`, `useObjetivosInstitucionales.ts`, `useSimbolos.ts`, `useImportanciaSurDelLago.ts`, `useExtension.ts`; test de assets actualizado a `useSimbolos.ts`.
- [x] T8 — Verificación final y cierre de la feature. Specs: S1–S6.

## Log

L1 (2026-12-18, pedido original): «Muchas gracias, se viene otro cambio bastante grande, quiero que por favor en todos los componentes separes funcionalidad de lo visual, para la parte de logica usa un archivo llamado use[NombreDelComponente], por favor encargate de eso, si es necesario que se haga en varias fases para garantizar que todo siga funcionando a la perfeccion».

L2 — Plan aceptado por el entorno: branch `refactor/component-hooks`, feature doc creado antes del primer write; 7 fases con verificación completa por fase y commit por fase. Se creó el repo feature doc y se inicializó CodeGraph (`.codegraph/` ignorado por git).

L3 (fase 1) — `ContactoFooter` y `Sedes` extraídos a `useContactoFooter.ts` y `useSedes.ts`. `tests/universidad-landing.copy.test.mjs` ahora lee también los `.ts` de hooks. Verificación: `npm test` 9/9, `tsc` 0, `lint` 0, `build` 0.

L4 (fase 2) — `Autoridades`/`AutoridadCard` y `ResenaHistorica`/`ResenaTimelineCard`/`ResenaDetalle` extraídos a 5 hooks. Verificación: `npm test` 9/9, `tsc` 0, `lint` 0, `build` 0.

L5 (fase 3) — `DecretoCreacion` extraído a `useDecretoCreacion.ts`; parser markdown movido a `decretoContenido.tsx` (`renderDecretoContenido`). Verificación: `npm test` 9/9, `tsc` 0, `lint` 0, `build` 0.

L6 (fase 4) — Libros: 8 hooks (`useLibrosPage`, `useLibrosFilterProvider`, `useBookCard`, `useBookMetaInfo`, `useBookRating`, `useLibrosSortBar`, `useLibrosToolbar`, `usePaginationControls`); componentes visuales sin cambios de markup. Verificación: `npm test` 9/9, `tsc` 0, `lint` 0, `build` 0.

L7 (fase 5) — Oferta Académica y Postgrado: 9 hooks; datos de carreras/programas movidos a los hooks. Verificación: `npm test` 9/9, `tsc` 0, `lint` 0, `build` 0.

L8 (fase 6) — Layout y navegación: `Index`/`Sidebar`/`NavigationDrawer` extraídos a `useIndex.ts`, `useSidebar.ts`, `navigation/useNavigationDrawer.ts` (efectos de foco/escape/overflow y estado del drawer incluidos). Verificación: `npm test` 9/9, `tsc` 0, `lint` 0, `build` 0.

L9 (fase 7) — Contenido/datos estáticos de Universidad y Extensión movidos a 6 hooks (`useUniversidadLanding`, `useMisionYVision`, `useObjetivosInstitucionales`, `useSimbolos`, `useImportanciaSurDelLago`, `useExtension`); test de asset del logo actualizado a `useSimbolos.ts`; se verificó que los 68 strings de `Extension.tsx` originales siguen presentes (solo se agregó el import del hook). Verificación: `npm test` 9/9, `tsc` 0, `lint` 0, `build` 0.

L10 (cierre) — Auditoría: ningún `.tsx` de componentes contiene `useState/useEffect/useRef/useMemo/useCallback/useParams/useLocation/useReducer` (solo el módulo de contexto mantiene `useContext` de su hook consumidor); los únicos `const MAYÚSCULA` restantes en `.tsx` son clases visuales de los renderers (`PARAGRAPH_CLASSES`) y `PATHS` del SVG de `SocialIcon`. 34 hooks hermanos `use*.ts` creados y verificados por fase; 7 commits de trabajo en la branch. Quedan puros y sin hook los presentacionales de S2 y los renderers `resenaContenido.tsx`/`decretoContenido.tsx`.
