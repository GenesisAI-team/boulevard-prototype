# Boulevard Design System — pizarra oscura / naranja (UX Pilot v0)

**Issue:** GEN-169 · **Fecha de migración:** 2026-12-26 · **Estado:** vigente
**Fuente de diseño:** `C:\Users\jeffe\Pictures\BOULEVARD\Boulevard-UXPilot-v0(1)\Boulevard` (borrador 1 del Boulevard Design System y lienzo `Boulevard-v0`, copia del 24/12/2026).
**Implementación:** Astro 7 + TypeScript estricto + Tailwind CSS 4 (`src/styles/global.css`). Sustituye por completo la capa visual «urbano cálido» de GEN-8/GEN-60; **no** cambia el contenido, los assets, el alcance de la HOME ni el Hero 3D de GEN-66.

> Esta migración es un **reemplazo total del sistema visual**. El material de referencia de UX Pilot (`original/*.tsx`, `imagenes/`, `textos/`, `mediciones/`) sirve solo como guía de diseño: no se ha copiado su contenido de ejemplo (carta, precios, horarios, teléfono, reservas, alérgenos, redes sociales) ni sus fotografías. Se mantienen los textos provisionales, las imágenes AVIF de H0 y los `TODO(VERIFICAR)` existentes.

## 1. Concepto

Boulevard se presenta como una **pizarra de bar/carta**: campo carbón, superficies oscuras, banners naranjas con texto oscuro, texto crema y precios/etiquetas naranjas. El verde se reserva exclusivamente para «NOVEDAD». Sistema **solo oscuro**; no hay tema claro. Composición plana, paneles con borde naranja de 2 px, radios pequeños y sombras mínimas.

## 2. Tokens

Definidos en `@theme` de `src/styles/global.css` como utilidades Tailwind (`bg-background`, `text-foreground`, `border-primary`, `font-display`…):

| Token | Valor | Rol |
| --- | --- | --- |
| `--color-background` | `#262626` | Fondo general de página |
| `--color-card` | `#1E1E1E` | Superficies, paneles, cabecera/pie, tarjetas |
| `--color-card-foreground` | `#F5EFE3` | Texto sobre superficie |
| `--color-foreground` | `#F5EFE3` | Texto principal crema |
| `--color-primary` | `#F7931E` | Naranja: banners, botones, bordes, precios, enlaces, foco |
| `--color-primary-foreground` | `#1E1E1E` | Texto oscuro sobre naranja |
| `--color-secondary` | `#1E1E1E` | Superficie secundaria |
| `--color-secondary-foreground` | `#F5EFE3` | Texto sobre secundaria |
| `--color-muted` | `#333333` | Superficie apagada / separadores |
| `--color-muted-foreground` | `#B8B0A2` | Texto secundario |
| `--color-accent` | `#F7931E` | Acento (igual que primario) |
| `--color-accent-foreground` | `#1E1E1E` | Texto sobre acento |
| `--color-success` | `#4CAF3E` | **Solo** etiquetas «NOVEDAD» |
| `--color-success-foreground` | `#1E1E1E` | Texto sobre verde |
| `--color-destructive` | `#D9432F` | Errores |
| `--color-destructive-foreground` | `#F5EFE3` | Texto sobre destructivo |
| `--color-input` | `#4A4A4A` | Bordes de campos |
| `--color-ring` | `#F7931E` | Anillo de foco |

Tokens no-color en `:root`: `--ds-radius-sm: 4px`, `--ds-radius: 6px`, `--ds-radius-lg: 10px`, `--ds-spacing-section: 5rem` (80 px), `--ds-shadow-sm`, `--ds-shadow-md`, `color-scheme: dark`.

### Contraste medido (WCAG 2.x, luminancia relativa)

| Par texto/fondo | Ratio | Uso |
| --- | ---: | --- |
| `foreground` / `background` | 13,22:1 | Texto principal |
| `foreground` / `card` | 14,56:1 | Texto en paneles |
| `foreground` / `muted` | 11,03:1 | Texto sobre superficie apagada |
| `primary` / `background` | 6,59:1 | Enlaces y texto naranja |
| `primary` / `card` | 7,26:1 | Enlaces/precios en paneles |
| `primary-foreground` / `primary` | 7,26:1 | Botones y banners naranjas |
| `muted-foreground` / `background` | 7,04:1 | Texto secundario |
| `muted-foreground` / `card` | 7,76:1 | Texto secundario en paneles |
| `success-foreground` / `success` | 5,96:1 | Etiqueta «NOVEDAD» |
| `ring` / `background` · `ring` / `card` | 6,59 / 7,26:1 | Foco visible |
| `destructive-foreground` / `destructive` | 3,83:1 | ⚠️ No usar en texto normal pequeño; reservado a estados de error, preferentemente con texto oscuro o refuerzo |
| `input` / `card` · `input` / `background` | 1,88 / 1,71:1 | ⚠️ Borde de campo de bajo contraste; si se añaden formularios, reforzar borde/estado |

## 3. Tipografía

Fuentes locales WOFF2 (subconjuntos `latin` + `latin-ext`, licencias OFL 1.1 en `src/assets/fonts/`; procedencia Fontsource 5.3.1 vía el archivo UX Pilot). Se sirven con `font-display: swap`. **Eliminadas** Fraunces y DM Sans.

| Familia | Uso | Pesos disponibles |
| --- | --- | --- |
| **Alfa Slab One** (`--font-display`, utilidad `font-display`) | Titulares, h2 de sección, marca textual (siempre mayúsculas) | 400 |
| **Barlow Condensed** (`--font-condensed`, `font-condensed`) | Navegación, botones, etiquetas, pies de foto, nombres/precios | 400–700 |
| **Barlow** (`--font-sans`, `font-sans`) | Cuerpo de texto, UI general | 400–700 |

Escala de referencia del sistema: 12, 14, 16, 18, 20, 24, 32, 48, 64 px; titular de Home 72/72 en la referencia de escritorio; la implementación usa `clamp()` responsive (h1 `clamp(2.6rem, 7vw, 4.5rem)`; banners de sección `clamp(1.75rem, 4vw, 2.75rem)`; cuerpo 16–18 px). Interlineado: 1.1 en titulares, 1.5 en cuerpo.

## 4. Componentes y patrones (Astro + CSS global)

| Patrón UX Pilot | Implementación Astro/CSS | Dónde se usa |
| --- | --- | --- |
| `Navbar` | `SiteHeader.astro` + `SiteNav.astro` (details/summary sin JS; último enlace como botón naranja) | Cabecera; enlace final «Contacto» |
| `Footer` | `SiteFooter.astro` con borde superior naranja, marca naranja y aviso de preview | Pie |
| `Button` (`primary` / `outline` / `ghost`) | Clases `.button`, `.button--outline`, `.button--ghost`; variantes y tamaños con `min-height: 2.75rem` | Hero (Ver la carta / Visítanos), enlaces `.text-link` |
| `SectionBanner` | `SectionBanner.astro` + `.section-banner` (naranja, texto oscuro, Alfa Slab One, mayúsculas) | h2 de Barra, Fachada, Interior, Terraza, Carta, Ambiente |
| `TagBadge` (`novelty` / `orange` / `outline`) | `.tag-badge`, `--novelty`, `--orange`, `--outline` | Etiqueta «Bar · Restaurante» del Hero; verde reservado a futuras «NOVEDAD» |
| `IconChip` | Patrón visual definido en tokens (chip circular; sin uso todavía en la HOME actual) | Reservado para carta/servicios cuando aporten iconos reales |
| `MenuItem` / `MenuPanel` | Patrón de filas con puntos y precio naranja + panel oscuro; definido en este documento y en tokens; la carta actual usa rejilla de tarjetas, no filas de precios porque no hay precios verificados | Carta (estructura actual de categorías) |
| `ServiceCard` | `.panel.panel--padded` + `dt/dd` en `Interior.astro` | Servicio de vino / caña |
| `GalleryCard` | `.gallery-card`, `.gallery-card__caption` (borde naranja al hover, pie naranja con texto oscuro) | Categorías de `Nuestra carta` |
| `FormField` | No hay formularios en la HOME actual; se conservan los tokens `input`, `ring`, `destructive` para cuando exista un formulario real | — |
| Paneles y marcos | `.panel`, `.panel--padded`; imágenes editoriales con borde naranja de 2 px en `.media-frame .editorial-image`; placeholder de Terraza con patrón diagonal naranja | Barra, Fachada, Interior, Terraza, Ambiente |

Clases utilitarias globales: `.shell` (ancho máximo 72 rem / 1152 px), `.section-space` (80 px desktop, fluido en móvil), `.section-heading` (título centrado + intro), `.section-copy`, `.intro`, `.split`, `.media-frame`, `.media-note`, `.actions`, `.button`, `.button--outline`, `.button--ghost`, `.text-link`, `.panel`, `.gallery-card`, `.gallery-card__caption`, `.tag-badge*`, `.skip-link`.

### Mapa de sustitución (sistema anterior → sistema vigente)

| Anterior (GEN-8/GEN-60) | Vigente (GEN-169) |
| --- | --- |
| Paleta clara crema/carbón/granate/caramelo/blanco roto/linea | Tema oscuro carbón `#262626`, superficies `#1E1E1E`, naranja `#F7931E`, crema `#F5EFE3`, verde solo «NOVEDAD» |
| Fraunces + DM Sans | Alfa Slab One + Barlow Condensed + Barlow |
| Botones redondeados granate, enlaces subrayados, secciones claras | Botones rectangulares naranjas/outline, banners naranjas, paneles oscuros con borde naranja, tarjetas con pie naranja |
| `.dark-surface`, `.section-label`, `.editorial-heading` | `.panel`, `.section-heading`, `.section-banner`, `.tag-badge`, `.media-frame`, `.gallery-card` |
| Fondo claro dominante y secciones alternas | Fondo `#262626`; bandas `card` (`#1E1E1E`); cierre `Visítanos` en naranja |

## 5. Reglas de uso

- **Naranja (`primary`)**: fondos de banners/botones siempre con texto oscuro (`primary-foreground`); como texto/borde/enlace solo sobre superficies oscuras.
- **Verde (`success`)**: exclusivamente etiquetas «NOVEDAD»; no usar como decoración ni para otros estados.
- **Tema oscuro único**: no introducir superficies claras ni sombras suaves difusas; mantener bordes naranjas de 2 px y radios 4/6/10 px.
- **Foco**: `:focus-visible` con contorno naranja de 2 px y `outline-offset: 3px`.
- **Movimiento**: solo transiciones de color de ~150 ms (botones, tarjetas, enlaces); `prefers-reduced-motion: reduce` las desactiva. El Hero 3D conserva su contrato de movimiento de GEN-66 (`docs/HERO_3D.md`).
- **Contenido**: textos y datos provisionales se mantienen tal cual; los datos no verificados siguen marcados `TODO(VERIFICAR)` y no se copian los ejemplos de UX Pilot. No hay páginas nuevas de Servicios/Galería: solo la HOME existente.
- **Accesibilidad**: no depender solo del color, mantener jerarquía de encabezados y `alt` reales, objetivos táctiles ≥44 px (clases con `min-height: 2.75rem`).

## 6. Fuentes de licencias y evidencia

- Licencias: `src/assets/fonts/alfa-slab-one-OFL.txt`, `src/assets/fonts/barlow-OFL.txt`, `src/assets/fonts/barlow-condensed-OFL.txt`; aviso en `public/third-party-notices.txt`. Three.js/Meshopt/GSAP se mantienen sin cambios (GEN-66).
- Referencias visuales: `docs/review/gen-169/` (capturas antes/después en escritorio y móvil).
- Pruebas: `tests/unit/design-system.test.ts` (tokens/fuentes y ausencia del sistema anterior) y prueba E2E de estilos computados en `tests/e2e/home.spec.ts`; el resto de pruebas de HOME y Hero 3D se mantienen.
- Documento de referencia cerrado: el brief histórico de dirección «urbano cálido» (GEN-8) y la estructura de GEN-60 se conservan en `docs/DESIGN_BRIEF.md` como antecedentes; para el aspecto visual vigente manda este documento.
