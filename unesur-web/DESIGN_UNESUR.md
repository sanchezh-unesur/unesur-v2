# UNESUR — Style Reference
> Sistema de Gestión Estudiantil — Diseño académico institucional con acentos geométricos y paleta de colores controlada

**Theme:** light/dark

El sistema UNESUR presenta un diseño académico profesional orientado a la gestión universitaria. La estética combina elementos geométricos distintivos con una paleta chromática controlada, utilizando principalmente azul eléctrico (#1E40AF) como color primario y verde (#16A34A) para estados de éxito. El diseño incorpora patrones de fondo de cuadrícula sutil, elementos decorativos geométricos (triángulos, cortes diagonales), y tipografía sans-serif moderna con énfasis en texto mayúsculas para etiquetas institucionales.

## Tokens — Colors

| Name | Value | Token | Role |
|------|-------|-------|------|
| Primary | `#1E40AF` | `--color-primary` | Color principal de la institución — encabezados, botones primarios, acentos de navegación, iconos destacadas |
| Secondary | `#16A34A` | `--color-secondary` | Estado de éxito, indicadores de aprobación, botones de confirmación, acentos visuales |
| Accent | `#1E40AF` | `--color-accent` | Color de énfasis para acentos decorativos (equivalente a primary en algunos archivos) |
| Background Light | `#F8FAFC` | `--color-background-light` | Fondo principal en modo claro — superficie de trabajo suave |
| Background Dark | `#0F172A` | `--color-background-dark` | Fondo principal en modo oscuro — superficie oscura profesional |
| Secondary Text | `#6B7280` | `--color-secondary-text` | Texto secundario, etiquetas, placeholders, información complementaria |
| Accent Gray | `#6B7280` | `--color-accent-gray` | Color para elementos grises (equivalente a secondary-text) |

## Tokens — Typography

### Inter — Toda la interfaz. Familia tipográfica principal del sistema, utilizada para todos los textos de la aplicación.
- **Substitute:** Inter, system-ui, sans-serif
- **Weights:** 400 (regular), 500 (medium), 600 (semibold), 700 (bold), 800 (extra-bold), 900 (black)
- **Sizes:** 10px, 12px, 14px, 18px, 20px, 24px, 32px, 36px, 40px
- **Line height:** 1.2–1.6
- **Letter spacing:** -0.02em a -0.04em para headings, normal para body
- **Role:** Toda la interfaz — navegación, formularios, tablas, tarjetas, encabezados

### Material Symbols Outlined — Iconografía del sistema. Iconos de Google Material Design para toda la navegación y elementos visuales.
- **Variación:** FILL 0, wght 400, GRAD 0, opsz 24
- **Role:** Iconos de navegación, indicadores, botones de acción, elementos decorativos

### Type Scale

| Role | Size | Line Height | Letter Spacing | Token |
|------|------|-------------|----------------|-------|
| caption | 10px | 1.4 | 0.1em | `--text-caption` |
| label-xs | 10px | 1.4 | 0.2em | `--text-label-xs` |
| body-sm | 12px | 1.5 | normal | `--text-body-sm` |
| body | 14px | 1.5 | normal | `--text-body` |
| body-lg | 18px | 1.5 | normal | `--text-body-lg` |
| heading-sm | 20px | 1.3 | -0.02em | `--text-heading-sm` |
| heading-md | 24px | 1.3 | -0.02em | `--text-heading-md` |
| heading-lg | 32px | 1.2 | -0.03em | `--text-heading-lg` |
| heading-xl | 40px | 1.1 | -0.03em | `--text-heading-xl` |
| display | 48px+ | 1.1 | -0.04em | `--text-display` |

## Tokens — Spacing & Shapes

**Base unit:** 4px

**Density:** comfortable-medium

### Spacing Scale

| Name | Value | Token |
|------|-------|-------|
| 1 | 4px | `--spacing-1` |
| 2 | 8px | `--spacing-2` |
| 3 | 12px | `--spacing-3` |
| 4 | 16px | `--spacing-4` |
| 5 | 20px | `--spacing-5` |
| 6 | 24px | `--spacing-6` |
| 8 | 32px | `--spacing-8` |
| 10 | 40px | `--spacing-10` |
| 12 | 48px | `--spacing-12` |

### Border Radius

| Element | Value |
|---------|-------|
| buttons | 0px (sharp) |
| cards | 0px (sharp) or 0.125rem |
| inputs | 0px or 2px |
| pills | 9999px (full) |

### Layout

- **Page max-width:** 1440px
- **Section padding:** 40px (10 en Tailwind)
- **Card padding:** 24px–32px
- **Sidebar width:** 288px (w-72)
- **Header height:** 80px (h-20)

## Components

### Primary Button
**Role:** Botones de acción principal en formularios y llamadas a la acción

backgroundColor #1E40AF, color #ffffff, borderRadius 0px, padding 12px 24px, font Inter 10px weight 800 uppercase tracking-[0.2em]. Sombras suaves (shadow-lg) con transición active:translate-y-0.5 para feedback de presión.

### Secondary Button
**Role:** Botones de acción secundaria, confirmación exitosa

backgroundColor #16A34A, color #ffffff, borderRadius 0px, padding 16px 24px, font Inter 12px weight 800 uppercase tracking-[0.2em]. Sombras con efecto de presión (shadow-[4px_4px_0px_0px_rgba(22,163,74,0.2)]).

### Ghost Button
**Role:** Enlaces de navegación y acciones terciarias

backgroundColor transparent, color #1d1d1f, borderRadius 0px, sin padding. Estilo texto con transición de color.

### Input Fields
**Role:** Campos de formulario para autenticación y entrada de datos

backgroundColor #f1f5f9 (slate-100), border 2px solid #e2e8f0, borderRadius 0px, padding 12px 16px, font Inter 14px. Estados: focus:border-primary, outline:none. Placeholder en #94a3b8.

### Cards (Feature/Info)
**Role:** Tarjetas de contenido para información de estudiantes, materias, documentos

backgroundColor #ffffff, border 1px solid #e2e8f0, borderRadius 0px, padding 24px–32px. Sombras suaves (shadow-sm). Aczentos geométricos opcionales mediante pseudo-elemento ::after con gradiente diagonal.

### Sidebar Navigation
**Role:** Navegación lateral principal del sistema

backgroundColor #ffffff, width 288px, border-right 1px solid #e2e8f0. Items: padding 12px 16px, border-left-4px (active: border-primary), transición de color y fondo. Iconos Material Symbols Outlined.

### Data Table
**Role:** Tablas de calificaciones, historial académico, inscripciones

border 2px solid #e2e8f0, headers con background #f8fafc, text uppercase 10px weight 800 tracking-widest. Filas con divider #e2e8f0 y hover:bg-primary/5.

### Geometric Accent
**Role:** Elemento decorativo característico del sistema — corte diagonal en tarjetas

Pseudo-elemento ::after con width/height 40px, background linear-gradient(135deg, transparent 50%, rgba(30,64,175,0.1) 50%). Posición bottom-right con overflow:hidden en contenedor.

### Grid Pattern Background
**Role:** Fondo sutil con patrón de puntos

background-image: radial-gradient(#6B7280 0.5px, transparent 0.5px), background-size: 24px 24px. Modo oscuro: radial-gradient(#1e293b 1px, transparent 1px).

## Do's and Don'ts

### Do
- Usar border-radius 0px para botones y tarjetas — estética afilada/geométrica distintiva del sistema.
- Aplicar texto uppercase con tracking amplio (0.2em) para etiquetas, badges y botones.
- Usar #1E40AF (primary) para acciones principales y acentos de navegación.
- Usar #16A34A (secondary) para estados de éxito, indicadores positivos, botones de confirmación.
- Mantener el patrón de cuadrícula sutil (grid-pattern) como fondo del área de contenido.
- Incorporar elementos geometric-accent en tarjetas de información para dar personalidad visual.
- Implementar soporte dark mode con --color-background-dark (#0F172A) y adaptaciones de colores.

### Don't
- No usar sombras excesivas — el sistema prioriza bordes limpios y sombras sutiles (shadow-sm, shadow-lg).
- No mezclar demasiados colores — paleta restringida a primary, secondary, grays y acentos mínimos.
- No usar border-radius grandes (28px+) como en Apple — aquí la estética es afilada/rectangular.
- No aplicar gradientes elaborados — los únicos gradientes son los geometric-accent sutiles.

## Surfaces

| Level | Name | Value | Purpose |
|-------|------|-------|---------|
| 0 | Canvas Light | `#F8FAFC` | Fondo principal modo claro — superficie de trabajo |
| 0 | Canvas Dark | `#0F172A` | Fondo principal modo oscuro — superficie de trabajo |
| 1 | Card | `#ffffff` | Tarjetas, paneles de información, containers de contenido |
| 1 | Card Dark | `#1E293B` | Tarjetas en modo oscuro |
| 2 | Input/Bg | `#F1F5F9` | Fondo de inputs, campos de formulario (slate-100) |
| 3 | Overlay | `rgba(255,255,255,0.9)` | Headers con backdrop-blur |

## Elevation

Sombras mínimas usadas en el sistema. La jerarquía se expresa principalmente por:
- Bordes sutiles (1px–2px solid)
- Backgrounds diferenciados
- padding interno

Niveles de sombra:
- shadow-sm: Tarjetas simples, inputs
- shadow-lg: Botones primarios, cards destacadas
- shadow-xl: Tarjetas de hero, secciones principales

## Imagery

- **Logo:** UNESUR — logo institucional en header y sidebar
- **Avatars:** Fotos de perfil de estudiantes con borde primary de 2px
- **Icons:** Material Symbols Outlined en todo el sistema — iconos de navegación, acciones, indicadores
- **Geometric shapes:** Triángulos decorativos en tarjetas (geometric-accent)
- **Grid pattern:** Fondo de puntos sutiles en área de contenido principal

## Layout

### Estructura Principal

1. **Login Page (inicio.html)**
   - Header con logo y navegación
   - Centro: formulario de autenticación
   - Footer con enlaces legales

2. **Dashboard Pages (panel.html, estudiante.html, resumen academico.html)**
   - Sidebar navegación izquierda (w-72, 288px)
   - Header sticky con búsqueda, notificaciones, perfil
   - Área de contenido principal con grid-pattern
   - Layout: 2 columnas (sidebar + main content)

3. **Enrollment Page (inscripciones.html)**
   - Header único (sin sidebar)
   - Layout: 2 columnas — lista de cursos (8) + sidebar resumen (4)
   - Footer con información institucional

### Puntos de rotura responsive
- Mobile: < 768px (sidebar hidden, hamburger menu)
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Motion System

Transiciones estándar del sistema:
- **Transitions:** 150ms–300ms para interacciones
- **Hover states:** color transition-all
- **Button press:** active:translate-y-0.5 para feedback visual
- **Focus rings:** ring-2 ring-primary/40

## Quick Start

### CSS Custom Properties

```css
:root {
  /* Colors */
  --color-primary: #1E40AF;
  --color-secondary: #16A34A;
  --color-accent: #1E40AF;
  --color-background-light: #F8FAFC;
  --color-background-dark: #0F172A;
  --color-secondary-text: #6B7280;
  --color-accent-gray: #6B7280;

  /* Typography */
  --font-sans: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  --font-display: 'Inter', sans-serif;

  /* Spacing */
  --spacing-1: 4px;
  --spacing-2: 8px;
  --spacing-3: 12px;
  --spacing-4: 16px;
  --spacing-5: 20px;
  --spacing-6: 24px;
  --spacing-8: 32px;
  --spacing-10: 40px;
  --spacing-12: 48px;

  /* Border Radius */
  --radius-none: 0px;
  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-full: 9999px;

  /* Layout */
  --sidebar-width: 288px;
  --header-height: 80px;
  --page-max-width: 1440px;
}
```

### Tailwind Config

```javascript
tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#1E40AF",
        "secondary": "#16A34A",
        "accent": "#1E40AF",
        "background-light": "#F8FAFC",
        "background-dark": "#0F172A",
        "secondary-text": "#6B7280",
      },
      fontFamily: {
        "sans": ["Inter", "sans-serif"],
        "display": ["Inter", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0px",
        "lg": "2px",
        "xl": "4px",
        "full": "9999px"
      }
    }
  }
}
```

## Similar Systems

- **Sistemas académicos universitarios** — Plataformas como SIA, SAE, Blackboard con diseño funcional y orientado a datos
- **Dashboards empresariales** — Interfaces de gestión con navegación lateral, tablas de datos y tarjetas de resumen
- **Portales gubernamentales** — Sistemas de administración pública con estética formal, colores institucionales y diseño utilitario