# ROADMAP — Boulevard Prototype (astro-v2)

Fases orientativas de la reconstrucción. Cada fase se materializa en issues Linear (equipo Genesis, prefijos `feat|fix|chore/GEN-ID-...`).

## Fase 1 — Infraestructura (actual, GEN-5)

- [x] Astro 7 + TypeScript strictest + Tailwind 4 configurados
- [x] Vitest + Playwright funcionales
- [x] Lint + typecheck + CI básico (Node 22.22.2, fijado en `.node-version` y `package.json > engines`)
- [x] README / ROADMAP / ARCHITECTURE / AGENTS

## Fase 2 — Diseño y contenido (en curso)

Orden incremental de PR (cada rama y PR sale y apunta a `rewrite/astro-v2`; nunca a `main`). Orden vigente **H0 → H1 → resto**: cada paso de implementación es una issue/PR posterior aprobada.

1. **Brief + Motion Direction (GEN-8, hecho):** `docs/DESIGN_BRIEF.md` con la dirección aprobada «Boulevard urbano cálido» (tokens con verificación de contraste, HOME en 8 partes, reglas responsive) y el apartado **Motion Direction / Scroll Experience** aprobado (principios, hero cinematográfico, scroll storytelling, galería interactiva y bloque carbón, ritmo por secciones, storyboard de 4 momentos, matriz de efectos/fallback, tecnologías con límites y riesgos).
2. **H0 — Incorporación, organización e inventario de assets multimedia (GEN-118, en curso):** incorpora en una PR el banco multimedia autorizado por el propietario: **39 imágenes únicas** optimizadas a AVIF por uso (3,06 MB; hero/artículo/móvil/tarjetas) en `src/assets/images/{barra,fachada,interior,terraza,carta,ambiente}/`, **4 GLB optimizados** en `public/media/models/{tortilla,cartel}/` y **1 vídeo** en `public/media/videos/boulevard-interior-camarero-sirviendo.mp4` (8,58 MB, H.264/AAC 1280×720 24 fps, 9,04 s); excluye las 21 copias exactas `-copia`; consolida permisos, procedencia, variantes y pendientes en `docs/ASSETS_INVENTORY.md`. Estado real: **22 de 22 assets mínimos presentes y verificados** (3 GLB + 18 imágenes + 1 vídeo); camiseta 3D descartada (no está en la carpeta); sin póster independiente de tortilla (fallback accesible desde el GLB en H2); `boulevard-3d-cartel` disponible por asignar. Peso total del banco ≈ 17,07 MB; el vídeo es el archivo más pesado y su compresión/carga diferida queda para H4. No implementa secciones ni animaciones. **Bloquea H1.**
3. **H1 — Sistema visual y home completa (GEN-60):** tokens `@theme` en `src/styles/global.css`, tipografías Fraunces + DM Sans autogestionadas y estructura de layout del header y la HOME, con el sistema visual sobre la base técnica de GEN-5 y el brief de GEN-8.
4. **H2 — Hero 3D de tortilla y acercamiento con scroll (GEN-66):** hero con los modelos `tortilla-desktop-balanced.glb` y `tortilla-mobile-balanced.glb`; el fallback accesible se renderiza del GLB (no hay póster independiente). `boulevard-3d-cartel` queda disponible por asignar.
5. **H3 — Transición cinematográfica tortilla/dueño (GEN-67):** parte de `boulevard-barra-dueno-tortilla` y su variante `-02`; la transición se probará primero por código y no requiere vídeo de transición.
6. **H4 — Scroll experience del interior con secuencia (GEN-68):** fotografías `boulevard-interior` y variantes (`-02`…`-07`, `-panaderia`) y el vídeo `boulevard-interior-camarero-sirviendo.mp4` ya incorporado y validado en H0 (H.264/AAC 1280×720, 9,04 s, 8,58 MB; valorar compresión no destructiva, carga diferida y póster en H4; no confundir con la fotografía de interior).
7. **H5 — Perfeccionar fachada y terraza (GEN-69):** `boulevard-fachada` (+ `-02`) y `boulevard-terraza`.
8. **H6 — Carta interactiva y detalles de ambiente (GEN-70):** 17 fotografías de carta (11 identificadores mínimos con sus correspondencias confirmadas y variantes adicionales) y 9 de ambiente (3 mínimos con variantes desktop/mobile y tomas extra).
9. **Sección piloto de scroll storytelling:** única sección narrativa (desayuno → barra/pintxos → comida/ambiente) según el storyboard del brief; GSAP+ScrollTrigger/Lenis solo si se aprueban en su issue y aportan; alternativa móvil y `prefers-reduced-motion` desde el diseño.
10. **Galería interactiva y sección carbón:** galería con táctil + teclado + controles visibles y bloque carbón de contraste con foto real en expand/reveal.
11. **Resto de secciones:** franja de tres momentos, «Así es Boulevard», «Nuestra oferta», «Visítanos» y footer, dato a dato conforme se valide.
12. **SEO, accesibilidad y QA:** SEO local, accesibilidad WCAG 2.2 AA, rendimiento (LCP/CLS/INP en móvil de gama media) y QA completo (detalle en fase 4).
13. **Lanzamiento:** fase 5 (requiere autorización).

- Datos de negocio: **solo con datos verificados y confirmados por el cliente**; ver inventario pendiente
- Contenido: textos reales, fotografías propias. Prohibido importar automáticamente textos/fotos/reseñas del prototipo React anterior

### Decidido/aprobado vs pendiente de validar

**Aprobado por el usuario:**

- Dirección «urbano cálido, editorial contemporáneo y cercano» con fotografía real protagonista (descartada la alternativa de alta cocina/noir).
- Motion Direction / Scroll Experience (10/11/2026): narrativa cinematográfica basada en scroll y fotografía documentada en el brief (hero cinematográfico, scroll storytelling, galería interactiva, bloque carbón, storyboard y matriz de efectos/fallback); la web no se convierte en 3D (Three.js/WebGL/OGL, shaders y Blender solo como experimentos en issues futuras) y GSAP+ScrollTrigger/Lenis son candidatos para PR futuras; cero dependencias nuevas en GEN-8.
- Estructura de la HOME en 8 partes y sus CTAs propuestos (titular provisional «Un lugar para cada momento»; «Ver la carta» y «Cómo llegar»).
- Paleta y tipografías iniciales (crema, carbón, granate, caramelo, blanco roto; Fraunces + DM Sans), revisables tras ver las fotos reales.
- Arquitectura técnica Astro (GEN-5): salida estática, Tailwind 4, cero JS cliente por defecto.
- **H0 (GEN-118, 17/12/2026):** uso autorizado del material de `C:\Users\jeffe\Pictures\BOULEVARD\Candidatas`; GLB de tortilla `balanced` (selección CNT-2) y cartel optimizado en local con el pipeline CNT-2 (`20k` → mobile, `100k` → desktop, disponibles por asignar); 21 copias `-copia` excluidas del repo; correspondencias confirmadas `tapa-oreja` → `pincho-moruno`, `pincho-croqueta` → `plato-huevos-patatas-croqueta`, `plato-espaguetis` → `plato-tortellini`; camiseta 3D descartada; sin póster independiente de tortilla.

**Pendiente de validar con el titular** (nada se publica como hecho hasta su confirmación; se registra en `docs/DESIGN_BRIEF.md` y se marca `TODO(VERIFICAR)` en código):

- [ ] Logo/marca auténtica (la marca es texto provisional)
- [ ] Dirección exacta, teléfono y horarios
- [ ] Carta final, precios y disponibilidad
- [ ] Testimonios/reseñas (si los hay, con fuente y consentimiento)
- [ ] Textos definitivos, titular definitivo del hero y CTAs finales
- [ ] Contexto de ubicación del hero (Pamplona·Rochapea a confirmar)
- [ ] Procedencia y derechos por archivo del banco multimedia de H0 (autorización general del propietario el 17/12/2026; falta confirmar qué piezas son fotografía real, edición fiel con IA o conceptual/ilustrativa, y derechos de imagen en las fotos de ambiente que muestran personas). El inventario real sustituye la expectativa inicial de «10 assets × 4 variantes» descrita en el brief de GEN-8: ver `docs/ASSETS_INVENTORY.md`.
- [x] Vídeo `boulevard-interior-camarero-sirviendo.mp4` (H4): entregado por el propietario el 19/12/2026, validado e incorporado en `public/media/videos/` (H.264 High + AAC, 1280×720, 24 fps, 9,04 s, 8,58 MB, faststart). No confundir con la fotografía de interior ni con el vídeo de tortilla girando (excluidos).
- [ ] Vídeo (H4/GEN-68): decidir optimización web no destructiva (pesa 8,58 MB / 7,59 Mbps), carga diferida y póster extraído del propio MP4; el original se conserva.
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
- [ ] **Un único PR de `rewrite/astro-v2` hacia `main`**
- [ ] No merge sin autorización expresa del usuario; el despliegue a producción pasa por `main` (Vercel)
