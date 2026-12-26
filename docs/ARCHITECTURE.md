# Architecture Decision Record: Astro como base de la web pública

**Fecha:** 2026-10-16
**Issue:** GEN-5 · **Estado:** Aceptada
**Decisión tomada en:** Linear GEN-5 (descripción de la issue)

## Contexto

La web pública previa de Boulevard (rama `main`) es una landing React 19 + Vite con CSS tradicional y contenido provisional. Se decide reconstruir el prototipo desde cero para la próxima versión pública, sin reutilizar diseño ni contenido, y el framework se fija por decisión directa del usuario.

## Decisión

**Astro 7 + TypeScript (strictest) + Tailwind CSS 4**, salida **estática/prerenderizada** por defecto.

## Por qué

1. **Contenido público indexable**: HTML estático de serie -> SEO local sólido (uno de los requisitos futuros clave para un restaurante).
2. **Cero JS cliente por defecto**: mejor performance/LCP en móvil, donde vive el tráfico de POS local.
3. **Evolutivo sin deuda**: si una funcionalidad real lo exige (interactividad concreta), se pueden añadir islas o SSR por página, sin rehacer la base.
4. **Sin React como dependencia base**: React/Testing Library solo entran si una isla real lo justifica (decisión explícita de la issue).

## Alternativas descartadas

- **Mantener/migrar React (Next.js/SPA)**: reutiliza la base antigua que se quiere descartar; SEO/rendimiento por defecto peores sin trabajo extra.
- **Comparar frameworks a fondo**: la decisión ya fue tomada por el usuario; se registró sin proceso formal.

## Configuración

| Ajuste | Valor | Razón |
| --- | --- | --- |
| `output` | `'static'` | Contenido público prerenderizado por defecto |
| Tailwind | `@tailwindcss/vite` + `@import "tailwindcss"` | Integración Tailwind 4 recomendada por Tailwind/Astro |
| Tokens de diseño | `@theme` en `src/styles/global.css` | Sistema visual vigente: **Boulevard Design System UX Pilot v0** (GEN-169, 26/12/2026), tema oscuro pizarra/naranja; ver `docs/DESIGN_SYSTEM.md` |
| `site` (base URL) | Sin definir | TODO: fijar cuando exista dominio real + canonical |
| `<meta robots>` | `noindex` mientras sea placeholder | Evita indexar contenido provisional |

## Estructura

```
src/
  layouts/       Layout.astro (head común: title/description/viewport/robots)
  pages/         solo index.astro por ahora
  components/    (fase de diseño)
  lib/           utilidades TS testeadas con Vitest (meta.ts)
  styles/        global.css con tokens @theme
public/          favicon.svg (neutral)
tests/
  unit/          Vitest
  e2e/           Playwright (desktop + móvil, webServer sobre preview/4321)
docs/            este documento
.github/workflows/ci.yml
```

Principio: no crear directorios vacíos ni abstracción por adelantado; nuevos directorios entran con su primera pieza real.

## Hero 3D · GEN-66

Astro sirve la figura estática y activa el módulo Three.js de forma progresiva. El [contrato del Hero](HERO_3D.md) documenta la vista reutilizable, el ciclo de vida, los parámetros de pose para GEN-67 y la evidencia de navegador.

## Sistema de diseño · GEN-169 (26/12/2026)

La capa visual de la HOME se migró por completo del sistema «urbano cálido» (GEN-8/GEN-60) al **Boulevard Design System UX Pilot v0** (pizarra oscura/naranja). Referencia vigente: [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md).

- Tokens semánticos en `@theme` de `src/styles/global.css` (`background #262626`, `card #1E1E1E`, `foreground #F5EFE3`, `primary #F7931E`, `success #4CAF3E` solo para «NOVEDAD», etc.).
- Fuentes locales WOFF2 con OFL 1.1 en `src/assets/fonts/`: **Alfa Slab One** (display), **Barlow Condensed** (condensada) y **Barlow** (cuerpo); se retiraron Fraunces y DM Sans.
- Componentes/patrones Astro + CSS: header/nav/footer, `SectionBanner`, botones, paneles, marcos de imagen y tarjetas de galería; sin React, Tailwind 3 ni dependencias nuevas.
- La estructura de la HOME, el contenido provisional, los assets de H0 y el Hero 3D (Three.js/GSAP) se conservan; el Hero 3D adapta solo su envoltorio visual. Las reglas de contenido y `TODO(VERIFICAR)` siguen vigentes.

## Reglas de convivencia con producción

- `main` = producción Vercel (React), intacta durante la reconstrucción, salvo hotfix puntuales evaluados manualmente.
- `develop` integra Astro. Cada issue parte del último `origin/develop` verificado y se entrega en una PR hacia `develop` con preview independiente. Ver [flujo de Git](../README.md#flujo-de-git).
- Las dos ramas permanentes requieren PR y resolución de conversaciones. El responsable conserva el control del merge. CI valida PR hacia ambas y pushes a `develop`.
- El lanzamiento de GEN-71 se realiza mediante una PR de `develop` a `main` con autorización expresa y commit de fusión.

## Datos comerciales pendientes de verificar (inventario)

No se publica ningún dato comercial como hecho. A confirmar con el cliente antes de la fase 2/4:

- [ ] Identidad comercial definitiva (nombre, marca, wording legal)
- [ ] Dirección física exacta (Pamplona) y coordenadas
- [ ] Teléfono(s) de contacto / WhatsApp
- [ ] Horarios (incl. festivos/cierres temporales)
- [ ] Carta, precios y alérgenos
- [ ] Fotografías propias de local, platos y equipo (el material de H0 es provisional/ilustrativo; ver `docs/ASSETS_INVENTORY.md`)
- [ ] Reseñas / valoraciones externas (fuente verificable y con consentimiento de muestra)
- [ ] Servicios extra (reservas, pedidos, delivery, parking, etc.)
- [ ] Dominio real (para `site`, canonical, sitemap, `schema.org`)

> Referencia previa que debe revisarse caso a caso, nunca migrarse por defecto: la landing React en `main` muestra teléfono/datos provisionales (ver commits de `main`). No confiar en su exactitud sin confirmación del cliente.
