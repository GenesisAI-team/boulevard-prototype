# ROADMAP — Boulevard Prototype (astro-v2)

Fases orientativas de la reconstrucción. Cada fase se materializa en issues Linear (equipo Genesis, prefijos `feat|fix|chore/GEN-ID-...`).

## Fase 1 — Infraestructura (completada, GEN-5)

- [x] Astro 7 + TypeScript strictest + Tailwind 4 configurados
- [x] Vitest + Playwright funcionales
- [x] Lint + typecheck + CI básico (Node 22.22.2, fijado en `.node-version` y `package.json > engines`)
- [x] README / ROADMAP / ARCHITECTURE / AGENTS

## Fase 2 — Diseño y contenido (en curso)

Cada issue parte de `origin/develop` actualizado y abre una PR hacia `develop`. El orden inicial es **H0 → H0.1 → H1 → H2 → refactor visual (GEN-169) → corrección de accesibilidad y documentación (GEN-170) → H3...**. Después se aplican las dependencias de GEN-65. El lanzamiento a `main` requiere autorización expresa.

1. **Brief + Motion Direction (GEN-8, hecho):** `docs/DESIGN_BRIEF.md` con la dirección aprobada «Boulevard urbano cálido» (tokens con verificación de contraste, HOME en 8 partes, reglas responsive) como antecedente y el apartado **Motion Direction / Scroll Experience** aprobado (principios, hero cinematográfico, scroll storytelling, galería interactiva y bloque carbón, ritmo por secciones, storyboard de 4 momentos, matriz de efectos/fallback, tecnologías con límites y riesgos).
2. **H0 — Incorporación, organización e inventario de assets multimedia (GEN-118, completada el 19/12/2026):** la [PR #3](https://github.com/GenesisAI-team/boulevard-prototype/pull/3) incorporó el banco multimedia autorizado por el propietario: **39 imágenes únicas** optimizadas a AVIF por uso (3,06 MB; hero/artículo/móvil/tarjetas) en `src/assets/images/{barra,fachada,interior,terraza,carta,ambiente}/`, **6 GLB optimizados** en `public/media/models/{tortilla,cartel,cana}/` (5 identificadores: tortilla ×2, cartel ×2, caña desktop+mobile) y **2 vídeos separados** en `public/media/videos/`: `boulevard-interior-camarero-sirviendo.mp4` (vino, 8,58 MB, H.264/AAC 1280×720 24 fps, 9,04 s) y `boulevard-interior-camarera-sirviendo-cana.mp4` (caña, 3,46 MB, 3,54 s, fotograma de presentación 84 = 3,500 s); excluye las 21 copias exactas `-copia`; consolida permisos, procedencia, variantes y pendientes en `docs/ASSETS_INVENTORY.md`. Estado real: **25 de 25 identificadores mínimos / 47 archivos** (39 AVIF + 6 GLB + 2 MP4; **22,49 MB**; 25 = 5 GLB + 18 imágenes + 2 vídeos). Camiseta 3D descartada (no está en la carpeta); sin póster independiente de tortilla (fallback accesible desde el GLB en H2). **Cartel:** asignado a GEN-70 (H6) como entrada a «Nuestra carta» desde Terraza. **Caña:** GLB optimizados con CNT-2 (balanced; originales en `Downloads`, finales en `Candidatas` y repo) y vídeo generado/ilustrativo (C2PA de ChatGPT; camiseta «Bokal» y clientes al fondo) para H4.1 (GEN-68/GEN-124); limitaciones registradas: material OPAQUE sin transparencia real y rótulo de terceros Estrella Galicia en la textura. Los dos vídeos (12,04 MB) son los archivos más pesados; su compresión/carga diferida y pósters quedan para H4. No implementa secciones ni animaciones.
3. **H0.1 — Flujo de ramas (GEN-125, completada el 19/12/2026):** la [PR #4](https://github.com/GenesisAI-team/boulevard-prototype/pull/4) adoptó `develop` para integrar Astro y conservó el historial de H0.
4. **H1 — Sistema visual y HOME completa (GEN-60, completada — [PR #5](https://github.com/GenesisAI-team/boulevard-prototype/pull/5), 20/12/2026):** cambio de dirección aprobado el 04/12/2026 y ampliado el 19/12/2026. La entrega estática cubre Hero → Barra → Fachada → Interior y experiencia → Terraza → Nuestra carta → Detalle y ambiente, más navegación, Visítanos y footer. El [brief](docs/DESIGN_BRIEF.md#home-vigente--gen-60-h1) registra las tres transiciones previstas, y el [inventario](docs/ASSETS_INVENTORY.md#8-uso-estático-en-home-h1--gen-60) detalla la selección estática. La capa visual de H1 se sustituye por GEN-169.
5. **H2 — Hero 3D de tortilla y acercamiento con scroll (GEN-66, completada — [PR #6](https://github.com/GenesisAI-team/boulevard-prototype/pull/6), 20/12/2026):** hero con los modelos `tortilla-desktop-balanced.glb` y `tortilla-mobile-balanced.glb`; el fallback accesible se renderiza del GLB (no hay póster independiente). El cartel queda asignado a H6 (GEN-70) como entrada a Carta.
6. **Refactor visual total — Boulevard Design System UX Pilot v0 (GEN-169, Done — [PR #7](https://github.com/GenesisAI-team/boulevard-prototype/pull/7), integrada en `develop` el 26/12/2026 en `a386e6b`):** reemplazo total de la capa visual de la HOME por el sistema pizarra oscura/naranja (`#262626`, `#1E1E1E`, texto `#F5EFE3`, naranja `#F7931E`; Alfa Slab One + Barlow Condensed + Barlow; banners naranjas, paneles con borde naranja, tarjetas con pie naranja), basado en la entrega Boulevard UX Pilot v0 del 24/12/2026 y adaptado al contenido existente. **No** cambia textos, imágenes de H0, 3D, alcance ni anclas; conserva el Hero 3D de GEN-66 adaptando su envoltorio visual. El [Design System versionado](docs/DESIGN_SYSTEM.md) es la referencia visual vigente. La migración no añade páginas de Servicios/Galería ni contenido de ejemplo de la referencia.
   - **[GEN-170](https://linear.app/genesisnavarra/issue/GEN-170) — Accesibilidad y documentación:** corregir el primer foco de teclado, reforzar las pruebas de fallback del Hero y consolidar las referencias al Design System. Integrar antes de empezar H3.
7. **H3 — Transición cinematográfica tortilla/dueño (GEN-67):** parte de `boulevard-barra-dueno-tortilla` y su variante `-02`; la transición se probará primero por código y no requiere vídeo de transición. Debe aplicarse sobre el sistema visual vigente de GEN-169.
8. **H4 — Scroll experience del interior con secuencia (GEN-68):** fotografías `boulevard-interior` y variantes (`-02`…`-07`, `-panaderia`) y los dos vídeos interiores controlados hasta el fotograma de presentación (vino `boulevard-interior-camarero-sirviendo.mp4`, 9,04 s, 8,58 MB; caña `boulevard-interior-camarera-sirviendo-cana.mp4`, 3,54 s, 3,46 MB; valorar compresión no destructiva, carga diferida y pósters en H4; no confundir con la fotografía de interior). Conservar intacta la secuencia de vino.
9. **H4.1 — Transición por scroll de la caña en vídeo al modelo 3D y entrada a Terraza (GEN-124):** invierte el movimiento del Hero (la tortilla pasa del 3D a manos del dueño; la caña pasa de las manos de la camarera al 3D para descubrir Terraza). Usa `cana-desktop-balanced.glb` / `cana-mobile-balanced.glb` y el vídeo de la caña hasta el **fotograma 84 (t=3,500 s)**; reutiliza la carga 3D de GEN-66 y se coordina con GEN-68 (instante/encuadre/posición visible del vaso) y GEN-69 (encuadre de entrada a Terraza). Limitaciones a documentar/resolver: GLB OPAQUE, rótulo Estrella Galicia, sin mano ni fondo; el clip no tiene reposo (congelar frame 84 o crossfade). Conserva los bloques de la HOME.
10. **H5 — Perfeccionar fachada y terraza (GEN-69):** `boulevard-fachada` (+ `-02`) y `boulevard-terraza`, tras H4.1 (encuadre de entrada a Terraza).
11. **H6 — Carta interactiva y detalles de ambiente (GEN-70):** 17 fotografías de carta (11 identificadores mínimos con sus correspondencias confirmadas y variantes adicionales) y 9 de ambiente (3 mínimos con variantes desktop/mobile y tomas extra); `boulevard-3d-cartel` (mobile+desktop) como entrada a «Nuestra carta» desde Terraza.
12. **H7 — QA, rendimiento, SEO local y lanzamiento (GEN-71):** revisión integral tras los hitos de experiencia. El lanzamiento requiere autorización expresa (fases 4 y 5).

- Datos de negocio: **solo con datos verificados y confirmados por el cliente**; ver inventario pendiente
- Contenido: textos reales, fotografías propias. Prohibido importar automáticamente textos/fotos/reseñas del prototipo React anterior

### Decidido/aprobado vs pendiente de validar

**Aprobado por el usuario:**

- Narrativa editorial contemporánea y cercana, con fotografía real protagonista. La presentación visual «urbano cálido» de GEN-8 queda como antecedente de GEN-169.
- Motion Direction / Scroll Experience (10/11/2026): narrativa cinematográfica basada en scroll y fotografía documentada en el brief (hero cinematográfico, scroll storytelling, galería interactiva, bloque carbón, storyboard y matriz de efectos/fallback). GEN-8 no incorporó dependencias y dejó Three.js/WebGL/OGL, shaders, Blender, GSAP+ScrollTrigger y Lenis como candidatos para hitos posteriores. El 3D se limita a las escenas aprobadas por hito. H2 incorporó Three.js y GSAP para el Hero bajo el contrato de GEN-66.
- El wireframe de ocho partes y sus CTAs quedan como antecedente de GEN-8. La HOME vigente adopta el recorrido de siete bloques de H1.
- Paleta y tipografías iniciales de GEN-8 (crema, carbón, granate, caramelo, blanco roto; Fraunces + DM Sans): **antecedente histórico**, sustituidas el 26/12/2026 por el Boulevard Design System UX Pilot v0 (ver GEN-169).
- Arquitectura técnica Astro (GEN-5): salida estática, Tailwind 4, cero JS cliente por defecto.
- **H0 (GEN-118, 17/12/2026 · ampliada 19/12/2026):** uso autorizado del material de `C:\Users\jeffe\Pictures\BOULEVARD\Candidatas`; GLB de tortilla `balanced` (selección CNT-2), cartel optimizado en local con CNT-2 (`20k` → mobile, `100k` → desktop; asignado a GEN-70 como entrada a Carta desde Terraza), caña desktop+mobile optimizada con CNT-2 (`balanced`; `beer glass 3d model vfinal 100k.glb` → desktop, `vfinal - 20 k.glb` → mobile; originales en `Downloads`, finales en `Candidatas` y repo; GEN-68/GEN-124) y vídeo de la caña `Female_bartender_pouring_draft_beer_9e5f3646_t0-3.5.mp4` → `boulevard-interior-camarera-sirviendo-cana.mp4` (usos autorizados 19/12/2026 documentando que son generados/ilustrativos; fotograma 84 = 3,500 s); 21 copias `-copia` excluidas; correspondencias confirmadas `tapa-oreja` → `pincho-moruno`, `pincho-croqueta` → `plato-huevos-patatas-croqueta`, `plato-espaguetis` → `plato-tortellini`; camiseta 3D descartada; sin póster independiente de tortilla.
- **Refactor visual (GEN-169, 26/12/2026):** aprobado por el usuario el reemplazo total del sistema visual por el **Boulevard Design System UX Pilot v0** (pizarra oscura/naranja: fondo `#262626`, superficies `#1E1E1E`, texto `#F5EFE3`, naranja `#F7931E`, verde solo «NOVEDAD»; Alfa Slab One + Barlow Condensed + Barlow; banners/paneles/tarjetas). Se conservan textos, imágenes de H0, 3D, alcance y alineación; no se importan las fotos ni el contenido de ejemplo de la referencia. Documentado en `docs/DESIGN_SYSTEM.md`.

**Pendiente de validar con el titular** (nada se publica como hecho hasta su confirmación; se registra en `docs/DESIGN_BRIEF.md` y se marca `TODO(VERIFICAR)` en código):

- [ ] Logo/marca auténtica (la marca es texto provisional)
- [ ] Dirección exacta, teléfono y horarios
- [ ] Carta final, precios y disponibilidad
- [ ] Testimonios/reseñas (si los hay, con fuente y consentimiento)
- [ ] Textos definitivos, titular definitivo del hero y CTAs finales
- [ ] Contexto de ubicación del hero (Pamplona·Rochapea a confirmar)
- [ ] Procedencia y derechos por archivo del banco multimedia de H0 (autorización general del propietario el 17/12/2026 y de los tres recursos nuevos el 19/12/2026; falta confirmar qué imágenes son fotografía real, edición fiel con IA o conceptual/ilustrativa, derechos de imagen en fotos/vídeos con personas y la marca de terceros Estrella Galicia en la textura de la caña). El inventario real sustituye la expectativa inicial de «10 assets × 4 variantes» descrita en el brief de GEN-8: ver `docs/ASSETS_INVENTORY.md`.
- [x] Vídeo de vino `boulevard-interior-camarero-sirviendo.mp4` (H4): entregado por el propietario el 19/12/2026, validado e incorporado en `public/media/videos/` (H.264 High + AAC, 1280×720, 24 fps, 9,04 s, 8,58 MB, faststart). No confundir con la fotografía de interior ni con el vídeo de tortilla girando (excluidos).
- [x] Vídeo de caña `boulevard-interior-camarera-sirviendo-cana.mp4` (H4 → H4.1/GEN-124): entregado en `Downloads` el 19/12/2026, validado e incorporado en `public/media/videos/` (H.264 High + AAC, 1280×720, 24 fps, 3,54 s, 3,46 MB, faststart; C2PA ChatGPT/gpt-image); generado/ilustrativo, camiseta «Bokal» y clientes al fondo; fotograma de presentación 84 (t=3,500 s), sin reposo estable (congelar/crossfade en H4.1).
- [x] GLB de caña (GEN-68/GEN-124): `cana-desktop-balanced.glb` (1,26 MB) y `cana-mobile-balanced.glb` (0,70 MB) optimizados con CNT-2, 0 errores validador, topología/atributos/material conservados (salvo textura); limitaciones: OPAQUE sin transparencia real y rótulo Estrella Galicia.
- [ ] Vídeos (H4/GEN-68): decidir optimización web no destructiva (8,58 MB / 7,59 Mbps + 3,46 MB / 7,83 Mbps = 12,04 MB), carga diferida y pósters extraídos de los propios MP4; los originales se conservan.
- [ ] Servicios anunciados (terraza, para llevar, eventos privados) y cualquier dato de la referencia Eatbu

## Fase 3 — Testing refinado

- Cobertura unitaria de utilidades reales
- E2E de flujos de usuario una vez existan (no antes)
- Visual regression si se estima útil

## Fase 4 — SEO local, acceso, rendimiento

- HTML estático indexable: title/description por página, canonical (con dominio real), sitemap.xml, robots.txt
- `schema.org/Restaurant` **solo con datos verificados** (dirección, teléfono, horarios, coordenadas)
- Imágenes: formatos modernos, optimizadas, mobile-first
- Accesibilidad: contraste, navegación por teclado, landmarks y focus
- Rendimiento: presupuesto básico (LCP/warning en Lighthouse)

## Fase 5 — Lanzamiento (requiere autorización)

- [ ] Revisión completa: CI verde, SEO, contenido, funcionamiento, look final
- [ ] **PR de lanzamiento de `develop` hacia `main` (GEN-71)**
- [ ] No merge sin autorización expresa del usuario; el despliegue a producción pasa por `main` (Vercel)
