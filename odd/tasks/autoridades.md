# Autoridades UNESUR — Feature Document

## Objective
Mostrar las autoridades universitarias (Strapi `autoridad`) en `unesur-web` con identidad UNESUR, accesible desde el submenú Universidad.

## Problem
El submenú Universidad está vacío (`navConfig.ts:24 items:[]`) y no existe consumo Strapi en la web. Las autoridades solo viven en el CMS.

## Why
Dar visibilidad institucional a Rector, Vicerrectores, Secretario General, Directores y Coordinadores, con foto, cargo, dependencia y contacto.

## Scope
- Fuente: `GET /api/autoridades?populate=foto&sort=orden:asc&filters[activo][$eq]=true&pagination[pageSize]=100` (Strapi `info.pluralName: autoridades`; `collectionName: autoridads` es solo tabla DB).
- Ruta canónica: `/universidad/autoridades` (hija de Universidad, coherente con `getActiveSection` fallback a `universidad`).
- Componente: página `Autoridades` + tarjeta `AutoridadCard` + capa `src/lib/strapi.ts` con `VITE_STRAPI_URL` (default `http://localhost:1337`).

## Constraints
- Identidad `DESIGN_UNESUR.md`: sharp 0px, uppercase tracking 0.2em, primary #1E40AF, `grid-pattern`, `geometric-accent`, Inter + Material Symbols, dark mode.
- Sin librerías nuevas (solo `fetch` nativo; `react-router` ya existe).
- No tocar Strapi (factories core puros); solo lectura pública. Si 403, mostrar estado vacío con mensaje, no crashear.
- Route: delegated direct (explorer ya consumido; writer único).

## Checklist
- [x] T1 — Capa datos Strapi (`src/lib/strapi.ts` + tipos `Autoridad`): fetch con populate/orden/filtro activo, helper URL media, manejo error. Checks: `tsc --noEmit`, fetch manual contra localhost:1337.
- [x] T2 — Página Autoridades (`src/components/Autoridades/Autoridades.tsx` + `AutoridadCard.tsx`): Header reusable, grid cards con foto/cargo/dependencia/email/teléfono/biografía, estados loading/error/vacío estilo `WIP.tsx`, responsive. Checks: render local, dark mode, revisión visual sharp/uppercase.
- [x] T3 — Navegación Universidad (`navConfig.ts` items + `App.tsx` ruta `universidad/autoridades`): ítem visible en Header top-nav, Sidebar y NavigationDrawer. Checks: navegar a `/universidad/autoridades` muestra página; `tsc --noEmit`.
- [ ] T4 — Verificación final: `npm run build` o `tsc`, spot-check visual, documentar `VITE_STRAPI_URL` en README o `.env.example` si aplica.

## Authorized scope (allowed edit surfaces)
- `unesur-web/src/lib/strapi.ts`
- `unesur-web/src/components/Autoridades/`
- `unesur-web/src/components/navigation/navConfig.ts`
- `unesur-web/src/App.tsx`
- `unesur-web/.env.example`

## Acceptance criteria
- `/universidad/autoridades` lista autoridades activas ordenadas por `orden`, con foto Strapi o fallback inicial.
- Accesible desde submenú Universidad (desktop + drawer móvil).
- Identidad UNESUR verificada: cards blancas sharp, labels uppercase, hero `bg-primary`, fondo `grid-pattern`, acento geométrico.
- Sin regresión de rutas existentes; build/TS limpio.

## Progress
- 2026-10-09: creado tras exploración (endpoint core sin custom, web sin capa Strapi, submenu vacío). Route: delegated direct.
- T1..T4 pendientes.

## Verification evidence
- Writer: `npx tsc --noEmit`: pass (exit 0, sin output); `npm run build`: pass (vite, 61 módulos, 4.00s).
- Verificador independiente: global partial — UI pass, navegación pass, tsc spot-check pass; data-layer partial por mojibake en cargo (`Vicerrector AcadǸmico` vs schema `Vicerrector Académico`).
- Corrección parent: literal alineado al schema + `npx tsc --noEmit`: TSC-PASS.
- `git status` (unesur-web): solo superficies autorizadas — M App.tsx, M navConfig.ts, ?? .env.example, ?? Autoridades/, ?? lib/.
- Pendiente: spot-check visual contra Strapi vivo (requiere CMS con autoridads activas + VITE_STRAPI_URL).

## Next step
- Delegar writer T1–T3 en un solo hilo, luego verificación T4.
