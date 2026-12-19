# BOULEVARD — Inventario consolidado de assets multimedia (H0 · GEN-118)

**Fecha:** 2026-12-17 · **Issue:** GEN-118 (H0) · **Rama:** `chore/GEN-118-incorporar-assets-media` → PR a `rewrite/astro-v2`
**Fuente original:** `C:\Users\jeffe\Pictures\BOULEVARD\Candidatas\ASSETS_INVENTORY.md` (renombrado previo del propietario) y archivos físicos de esa misma carpeta. Este documento es la **fuente única** del inventario en el repositorio; conserva las notas útiles del original y lo reconcilia con los archivos reales.

> **Aviso de procedencia:** el propietario ha autorizado el uso del material, pero **no se ha confirmado archivo a archivo el origen** (fotografía real, edición fiel o generación IA). Los nombres originales indican generación/edición con IA en varios casos. Ninguna imagen debe presentarse como fotografía documental del local hasta confirmación expresa; la columna «Procedencia» recoge solo el indicio disponible y queda pendiente de validación.

## 1. Autorización y decisiones del propietario (17/12/2026)

- **Ruta autorizada:** `C:\Users\jeffe\Pictures\BOULEVARD\Candidatas` (imágenes y los 2 GLB de tortilla que contiene). **No** se autoriza importar directamente el resto de `Downloads`.
- **Permisos:** uso en la web de Boulevard autorizado por el propietario para todo el material de `Candidatas` (17/12/2026). El origen/permisos de terceros siguen pendientes de confirmación por archivo.
- **GLB tortilla:** se incorporan las variantes `balanced` seleccionadas en CNT-2 (`tortilla-mobile-balanced.glb` y `tortilla-desktop-balanced.glb`).
- **GLB cartel:** el propietario indicó que `boulevard-3d-cartel-20k.glb` es la variante **mobile** y `boulevard-3d-cartel-100k.glb` la **desktop**, y que debían optimizarse a pesos similares a la pareja de tortilla. Origen en `Downloads`, optimización realizada en local siguiendo el pipeline y presupuesto de **CNT-2** (ver §4). Uso/sección: **disponible por asignar** (no se le asigna funcionalidad).
- **Vídeo:** `boulevard-interior-camarero-sirviendo.mp4` **entregado por el propietario el 19/12/2026** en `C:\Users\jeffe\Pictures\BOULEVARD\Candidatas\` (8.577.751 B), validado e incorporado en `public/media/videos/`. Uso web autorizado por el propietario junto con la entrega (extiende la autorización general del 17/12/2026). El único vídeo de tortilla encontrado (`Tortilla_española_rotating_on_plate_594f192d.mp4`) es una exclusión expresa de la issue y **no se incorpora**.
- **Duplicados:** las **21 copias exactas** con sufijo `-copia` de `Candidatas` **se excluyen del repositorio** (se conservan intactas en la carpeta original y se registran en §5).
- **Correspondencia de 3 IDs de carta sin archivo con nombre propio** (confirmada por el propietario):
  - `boulevard-carta-tapa-oreja` → `boulevard-carta-pincho-moruno.png`
  - `boulevard-carta-pincho-croqueta` → `boulevard-carta-plato-huevos-patatas-croqueta.png`
  - `boulevard-carta-plato-espaguetis` → `boulevard-carta-plato-tortellini.png`
- **Exclusiones:** camiseta 3D (descartada; no existe en la carpeta el 17/12/2026), póster independiente de tortilla (no se solicita; el fallback accesible se renderizará del GLB en H2), y los vídeos/recursos excluidos por la issue. Los 5 PNG de `BOULEVARD\3D` son renders del modelo 3D y no se incorporan como imágenes de la web.

## 2. Resumen real (reconciliado con el árbol de archivos)

| Concepto | Cantidad | Peso (MB decimales) |
| --- | ---: | ---: |
| Imágenes únicas incorporadas (`src/assets/images/`, AVIF optimizado por uso) | 39 | 3,06 MB |
| Copias exactas `-copia` excluidas (conservadas en `Candidatas`) | 21 | — |
| Modelos GLB incorporados (`public/media/models/`) | 4 | 5,43 MB |
| Vídeo interior incorporado (`public/media/videos/`) | 1 | 8,58 MB |
| **Total incorporado al repositorio (44 archivos)** | **44** | **17,07 MB** |

- **Assets mínimos de la issue (22):** **22 de 22 presentes y verificados** — los **3 GLB** (tortilla mobile, tortilla desktop y cartel, este en dos variantes optimizadas mobile/desktop), las **18 imágenes** (4 principales + 11 de carta + 3 de ambiente, con las correspondencias de §1) y el **vídeo interior (1)** incorporado el 19/12/2026.
- **Variantes adicionales incorporadas:** 21 imágenes extra (variantes de barra, fachada, interior, carta y los detalles de ambiente ampliados) + 1 GLB de cartel extra respecto al identificador único original. Total de imágenes = 18 mínimas + 21 adicionales = 39.
- **Peso y límites GitHub:** imágenes optimizadas a **AVIF** con presupuesto por uso (hero, artículo/galería y tarjetas; ver §3.7) → **3,06 MB frente a 92,30 MB** de los originales en `Candidatas` (−96,7 %). La imagen más pesada es `boulevard-fachada.avif` (149.867 B ≈ 0,15 MB); el **archivo más pesado del repo es el vídeo** `boulevard-interior-camarero-sirviendo.mp4` (8,58 MB), seguido de `tortilla-desktop-balanced.glb` (1,68 MB), ambos muy por debajo del límite duro de 100 MB por archivo. Total del banco ≈ **17,07 MB**, dentro de lo razonable para GitHub sin LFS; no se activa LFS, servicios ni coste nuevo. Los originales sin recomprimir se conservan en `Candidatas`. Astro (`Image`/`Picture`) podrá generar formatos responsive a partir de estos AVIF cuando se usen las imágenes en secciones; los GLB van en `public/media/models` y el vídeo en `public/media/videos` (no se cargan en build).
- **Integridad:** 39/39 imágenes AVIF decodifican correctamente; el vídeo MP4 decodifica de principio a fin sin errores (ffmpeg exit 0, 217 fotogramas); 0 hashes duplicados entre las 39 imágenes únicas; originales de `Candidatas`/`Downloads` sin modificar.

## 3. Imágenes incorporadas (39)

Todas: **permisos** = uso web autorizado por el propietario (17/12/2026); **estado de validación** = verificado (formato real, dimensiones, decodificación, SHA-256 distinto); **ruta** = `src/assets/images/<categoría>/<archivo>`. Tamaños en MB o KB decimales (1 MB = 1.000.000 B).

### 3.1 Barra (`src/assets/images/barra/`, 2 archivos, 0,29 MB)

| Identificador | Archivo final | Nombre original | Tipo | Dimensiones | Tamaño | Variante / relación | Procedencia (indicio) | Issue destino |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- |
| `boulevard-barra-dueno-tortilla` | `boulevard-barra-dueno-tortilla.avif` | `Boulevard_restaurant_gastronomic…_80c6cf9e_2K.jpg` | AVIF | 1600×893 | 0,14 MB | Principal (mínimo) | Indicio IA/generado (nombre de origen); confirmar | GEN-67 (H3) |
| `boulevard-barra-dueno-tortilla-02` | `boulevard-barra-dueno-tortilla-02.avif` | `Gastronomic_portrait_in_restaura…_75514610_2K.jpg` | AVIF | 1600×893 | 0,15 MB | Variante 02 | Indicio IA/generado (nombre de origen); confirmar | GEN-67 (H3) |

### 3.2 Fachada (`src/assets/images/fachada/`, 2 archivos, 0,30 MB)

| Identificador | Archivo final | Nombre original | Tipo | Dimensiones | Tamaño | Variante / relación | Procedencia (indicio) | Issue destino |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- |
| `boulevard-fachada` | `boulevard-fachada.avif` | `Fachada_y_interior_de_restaurante_1237f043.jpg` | AVIF | 1600×900 | 0,15 MB | Principal (mínimo) | Indicio IA/generado (nombre de origen); confirmar | GEN-69 (H5) |
| `boulevard-fachada-02` | `boulevard-fachada-02.avif` | `boulevard-fachada-nuevos-angulos-v04_-_copia.png_d6915ee1.jpg` | AVIF | 1600×1067 | 0,15 MB | Variante 02 | Sin determinar; confirmar | GEN-69 (H5) |

### 3.3 Interior (`src/assets/images/interior/`, 8 archivos, 0,76 MB)

| Identificador | Archivo final | Nombre original | Tipo | Dimensiones | Tamaño | Variante / relación | Procedencia (indicio) | Issue destino |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- |
| `boulevard-interior` | `boulevard-interior.avif` | `Modern Café Bar with Warm Lighting.png` | AVIF | 1600×900 | 0,15 MB | Principal (mínimo) | Indicio IA/generado (nombre de origen); confirmar | GEN-68 (H4) |
| `boulevard-interior-02` | `boulevard-interior-02.avif` | `interior-mobile1.png` | AVIF | 800×1000 | 79 KB | Variante 02 (vertical) | Sin determinar; confirmar | GEN-68 (H4) |
| `boulevard-interior-03` | `boulevard-interior-03.avif` | `Modern Café Bar with Pastry Display.png` | AVIF | 1000×750 | 100 KB | Variante 03 | Indicio IA/generado (nombre de origen); confirmar | GEN-68 (H4) |
| `boulevard-interior-04` | `boulevard-interior-04.avif` | `ChatGPT_Image_Nov_2,_2026,_40329c6c.jpg` | AVIF | 1000×563 | 99 KB | Variante 04 | **IA — ChatGPT** (nombre original) | GEN-68 (H4) |
| `boulevard-interior-05` | `boulevard-interior-05.avif` | `image.png_de1e95fe.jpg` | AVIF | 1000×563 | 64 KB | Variante 05 | Sin determinar; confirmar | GEN-68 (H4) |
| `boulevard-interior-06` | `boulevard-interior-06.avif` | `image.png_e35218cd.jpg` | AVIF | 1000×673 | 73 KB | Variante 06 | Sin determinar; confirmar | GEN-68 (H4) |
| `boulevard-interior-07` | `boulevard-interior-07.avif` | `imagen_1c7c6e67_2K.jpg` | AVIF | 1000×558 | 98 KB | Variante 07 | Sin determinar; confirmar | GEN-68 (H4) |
| `boulevard-interior-panaderia` | `boulevard-interior-panaderia.avif` | `Interior_bar_photography_transfo…_0419a447.jpg` | AVIF | 1000×558 | 97 KB | Variante de ambiente (interior de panadería/obrador; sin rótulo Boulevard visible) | Sin determinar; confirmar | GEN-68 (H4) |

### 3.4 Terraza (`src/assets/images/terraza/`, 1 archivo, 0,15 MB)

| Identificador | Archivo final | Nombre original | Tipo | Dimensiones | Tamaño | Variante / relación | Procedencia (indicio) | Issue destino |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- |
| `boulevard-terraza` | `boulevard-terraza.avif` | `Boulevard Café_ Coffee and Warmth.png` | AVIF | 1536×1024 | 0,15 MB | Principal (mínimo) | Indicio IA/generado (nombre de origen); confirmar | GEN-69 (H5) |

### 3.5 Carta (`src/assets/images/carta/`, 17 archivos, 0,83 MB)

| Identificador | Archivo final | Nombre original | Tipo | Dimensiones | Tamaño | Variante / relación | Procedencia (indicio) | Issue destino |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- |
| `boulevard-carta-hamburguesa-01` | `boulevard-carta-hamburguesa-01.avif` | `ChatGPT Image Nov 2, 2026, 04_01_30 PM.png` | AVIF | 600×400 | 49 KB | Mínimo | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-hamburguesa-02` | `boulevard-carta-hamburguesa-02.avif` | `ChatGPT Image Nov 2, 2026, 04_01_37 PM.png` | AVIF | 600×750 | 50 KB | Mínimo | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-hamburguesa-03` | `boulevard-carta-hamburguesa-03.avif` | `Gourmet Burger and Golden Wedges.png` | AVIF | 600×750 | 50 KB | Variante adicional | Indicio IA/generado (nombre de origen); confirmar | GEN-70 (H6) |
| `boulevard-carta-desayuno-cafe` | `boulevard-carta-desayuno-cafe.avif` | `Cozy Boulevard Café Breakfast(1).png` | AVIF | 600×750 | 48 KB | Mínimo | Indicio IA/generado (nombre de origen); confirmar | GEN-70 (H6) |
| `boulevard-carta-desayuno-cafe-02` | `boulevard-carta-desayuno-cafe-02.avif` | `boulevard-gastronomia-02-dos-cafes.png` | AVIF | 600×750 | 50 KB | Variante 02 | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-carta-desayuno-vermut` | `boulevard-carta-desayuno-vermut.avif` | `boulevard-gastronomia-05-tortilla-y-refrescos.png` | AVIF | 600×750 | 49 KB | Mínimo | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-carta-empanadillas-vermut` | `boulevard-carta-empanadillas-vermut.avif` | `boulevard-gastronomia-03-tapa-y-bebidas.png` | AVIF | 600×750 | 48 KB | Variante adicional | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-carta-ensalada-queso-plancha` | `boulevard-carta-ensalada-queso-plancha.avif` | `ChatGPT Image Nov 2, 2026, 04_01_55 PM.png` | AVIF | 600×750 | 50 KB | Variante adicional | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-pincho-moruno` | `boulevard-carta-pincho-moruno.avif` | `ChatGPT Image Nov 2, 2026, 04_01_23 PM.png` | AVIF | 600×400 | 49 KB | Mínimo → **`boulevard-carta-tapa-oreja`** | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-pinchos-comida-vermut` | `boulevard-carta-pinchos-comida-vermut.avif` | `boulevard-gastronomia-04-pintxo-y-bebidas.png` | AVIF | 600×750 | 49 KB | Mínimo | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-carta-pisto-pollo` | `boulevard-carta-pisto-pollo.avif` | `ChatGPT Image Nov 2, 2026, 04_01_46 PM.png` | AVIF | 600×750 | 48 KB | Variante adicional | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-plato-huevos-patatas-croqueta` | `boulevard-carta-plato-huevos-patatas-croqueta.avif` | `ChatGPT Image Nov 2, 2026, 04_01_05 PM.png` | AVIF | 600×400 | 49 KB | Mínimo → **`boulevard-carta-pincho-croqueta`** | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-plato-huevos-patatas-croqueta-02` | `boulevard-carta-plato-huevos-patatas-croqueta-02.avif` | `Creamy Eggs, Fries, and Croquette.png` | AVIF | 600×400 | 50 KB | Variante 02 | Indicio IA/generado (nombre de origen); confirmar | GEN-70 (H6) |
| `boulevard-carta-plato-solomillo` | `boulevard-carta-plato-solomillo.avif` | `ChatGPT Image Nov 2, 2026, 04_00_56 PM.png` | AVIF | 600×400 | 50 KB | Mínimo | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-plato-tortellini` | `boulevard-carta-plato-tortellini.avif` | `Creamy Tortellini at Boulevard Café.png` | AVIF | 600×750 | 49 KB | Mínimo → **`boulevard-carta-plato-espaguetis`** | Indicio IA/generado (nombre de origen); confirmar | GEN-70 (H6) |
| `boulevard-carta-sarten` | `boulevard-carta-sarten.avif` | `ChatGPT Image Nov 2, 2026, 04_01_14 PM.png` | AVIF | 600×400 | 49 KB | Mínimo | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-cazuela` | `boulevard-carta-cazuela.avif` | `Cozy Boulevard Café Feast.png` | AVIF | 600×750 | 48 KB | Mínimo | Indicio IA/generado (nombre de origen); confirmar | GEN-70 (H6) |

**Notas heredadas del inventario original (criterios de identificación):** `boulevard-carta-desayuno-vermut` se asigna a la imagen de tortilla con dos bebidas oscuras con hielo y limón, interpretadas como vermut; `boulevard-carta-pinchos-comida-vermut` se asigna a la imagen de pincho/bikini con cerveza y vermut; `boulevard-interior-panaderia` se identificó como interior de panadería/obrador, sin rótulo Boulevard visible.

### 3.6 Ambiente (`src/assets/images/ambiente/`, 9 archivos, 0,73 MB)

| Identificador | Archivo final | Nombre original | Tipo | Dimensiones | Tamaño | Variante / relación | Procedencia (indicio) | Issue destino |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- |
| `boulevard-detalle-ambiente-01` | `boulevard-detalle-ambiente-comedor-desktop.avif` | `boulevard-detalle-ambiente1-desktop.jpg` | AVIF | 1000×750 | 100 KB | Mínimo (escena comedor, desktop) | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-comedor-mobile` | `boulevard-detalle-ambiente-comedor-mobile.avif` | `boulevard-detalle-ambiente1-mobile.jpg` | AVIF | 499×887 | 50 KB | Variante mobile de la escena comedor | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-02` | `boulevard-detalle-ambiente-barra-desktop.avif` | `boulevard-detalle-ambiente2-desktop.jpg` | AVIF | 1000×563 | 96 KB | Mínimo (escena barra, desktop) | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-barra-mobile` | `boulevard-detalle-ambiente-barra-mobile.avif` | `boulevard-detalle-ambiente2-mobile.jpg` | AVIF | 589×1047 | 48 KB | Variante mobile de la escena barra | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-03` | `boulevard-detalle-ambiente-terraza-dia-desktop.avif` | `boulevard-detalle-ambiente3-desktop.jpg` | AVIF | 1000×989 | 97 KB | Mínimo (escena terraza día, desktop) | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-terraza-dia-mobile` | `boulevard-detalle-ambiente-terraza-dia-mobile.avif` | `boulevard-detalle-ambiente3-mobile.jpg` | AVIF | 499×887 | 50 KB | Variante mobile de la escena terraza día | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-comedor-02` | `boulevard-detalle-ambiente-comedor-02.avif` | `image.png_64407357.jpg` | AVIF | 846×1504 | 97 KB | Variante adicional (segunda toma vertical del comedor) | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-terraza-noche` | `boulevard-detalle-ambiente-terraza-noche.avif` | `image.png_d0644fad.jpg` | AVIF | 1000×805 | 97 KB | Variante adicional (terraza nocturna horizontal) | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-terraza-noche-02` | `boulevard-detalle-ambiente-terraza-noche-02.avif` | `image.png_f0f8810c.jpg` | AVIF | 1000×1333 | 100 KB | Variante adicional (terraza nocturna vertical) | Sin determinar; confirmar | GEN-70 (H6) |

**Correspondencia de los 3 mínimos de ambiente:** se asignan a las escenas `ambiente1/2/3-desktop` del inventario original (comedor, barra y terraza de día). Las variantes mobile y las tomas extra (`comedor-02`, `terraza-noche`, `terraza-noche-02`) son adicionales.

### 3.7 Optimización para web (17/12/2026 · revisión 2)

Las 39 imágenes de `src/assets/images/` se sustituyeron por copias optimizadas **AVIF** generadas en local con `sharp` (effort 4) desde los originales de `Candidatas` (que no se modifican). Se aplican los presupuestos de tamaño y peso por uso de la tabla de referencia aportada por el propietario:

| Uso | Perfil | Archivos | Ancho final | Presupuesto máx. | Peso real máx. |
| --- | --- | ---: | --- | ---: | ---: |
| Hero / Banner principal | desktop: 1600–1920 px · 100–150 KB | 6 | 1536–1600 px (sin ampliar) | 150 KB | 149.867 B (0,15 MB) |
| Hero / Banner principal | móvil: 640–800 px · 50–80 KB | 1 | 800 px | 80 KB | 79 KB |
| Artículo / galería | desktop: 800–1200 px · 60–100 KB | 12 | 846–1000 px | 100 KB | 100 KB |
| Artículo / galería | móvil: 480–640 px · 30–50 KB | 3 | 499–589 px | 50 KB | 50 KB |
| Tarjetas / Productos (grid) | desktop: 400–600 px · 30–50 KB | 17 | 600 px | 50 KB | 50 KB |
| **Total** | | **39** | | | **3,06 MB** |

Reparto de perfiles: `hero` = barra ×2, fachada ×2, interior principal y terraza; `mobile-hero` = interior-02; `article` = variantes de interior (03–07, panadería) y ambiente no-mobile (3 desktop + comedor-02 + terraza-noche + terraza-noche-02); `mobile-article` = ambiente `*-mobile` ×3; `card` = las 17 fotos de carta. Si en H1+ una imagen cambia de uso (por ejemplo, una carta usada a pantalla completa), se regenera desde el original con el perfil correspondiente.

La calidad se eligió automáticamente por archivo (rango 49–85) bajando resolución dentro del rango permitido antes de perder calidad; se eligió **AVIF** frente a WebP porque, con el mismo presupuesto de bytes, ofrece mejores métricas de fidelidad (p. ej. fachada-02 SSIM 0,938 vs 0,905; interior-03 SSIM 0,955 vs 0,942). Orientación EXIF aplicada y metadatos eliminados; sin recortes, regeneración ni cambios de contenido. Los nombres base se conservan y solo cambia la extensión a `.avif`. Las tablas de §3.1–§3.6 muestran las dimensiones y pesos finales en el repositorio.

| Categoría | Archivos | Original (MB) | AVIF (MB) | Reducción |
| --- | ---: | ---: | ---: | ---: |
| Barra | 2 | 5,51 | 0,29 | −94,8 % |
| Fachada | 2 | 5,23 | 0,30 | −94,3 % |
| Interior | 8 | 16,38 | 0,76 | −95,4 % |
| Terraza | 1 | 2,40 | 0,15 | −93,8 % |
| Carta | 17 | 39,19 | 0,83 | −97,9 % |
| Ambiente | 9 | 23,60 | 0,73 | −96,9 % |
| **Total** | **39** | **92,30** | **3,06** | **−96,7 %** |

- **Calidad:** cada AVIF se comparó contra el original reescalado al mismo tamaño (LANCZOS): **SSIM medio 0,95964** (mín. 0,91351, en `comedor-02`) y **PSNR medio 36,21 dB** (mín. 31,26 dB, en `terraza-dia-mobile`). Las diferencias son de compresión/resolución, no de contenido; la revisión visual final se hará al montar las secciones en H1/H2/H6.
- **Trazabilidad e informes locales:** `C:\Users\jeffe\.ai3d\outputs\boulevard-optimized\reports\image-optimization.json` (perfil, bytes, dimensiones, calidad y reducción por archivo) e `image-quality.json` (SSIM/PSNR por archivo).
- **Script local reutilizable:** `C:\Users\jeffe\.ai3d\tools\glb-optimize\optimize-images.mjs` (perfiles y presupuestos en `TIERS`; lee de `Candidatas` y escribe en `src/assets/images`; fuera del repo).
- **Originales:** se conservan intactos en `C:\Users\jeffe\Pictures\BOULEVARD\Candidatas` (formato y peso originales) para regenerar con otro perfil si hiciera falta.

## 4. Modelos GLB y vídeo (5 archivos, 14,01 MB)

Ruta en el repositorio: `public/media/models/`. Copias locales de trabajo y entregables de optimización en `C:\Users\jeffe\.ai3d\outputs\boulevard-optimized\`. Originales **no modificados** (hashes en `.ai3d\outputs\boulevard-optimized\inputs\baseline-hashes.json`).

### 4.1 Tortilla (selección aprobada en CNT-2, 02/12/2026)

| Identificador de la issue | Archivo en repo | Original de referencia | Caras / vértices | Texturas | Peso final | Reducción | Validación | Issue destino |
| --- | --- | --- | --- | --- | ---: | ---: | --- | --- |
| `boulevard-3d-tortilla-desktop` | `public/media/models/tortilla/tortilla-desktop-balanced.glb` | `spanish tortilla 3d model.glb` (11.869.392 B) | 95.926 / 54.328 | 3 → base 2K WebP q95, RM 1K WebP q95, normal 2K WebP q95 | 1.677.928 B (1,68 MB) | −85,9 % | CNT-2: 0 errores validador, topología idéntica, SSIM 0,9966 / PSNR 45,8 dB | GEN-66 (H2) |
| `boulevard-3d-tortilla-mobile` | `public/media/models/tortilla/tortilla-mobile-balanced.glb` | `spanish tortilla 3d model(1).glb` (10.146.672 B) | 19.582 / 12.352 | 3 → base 2K WebP q92, RM 1K WebP q92, normal 2K WebP q95 | 1.068.584 B (1,07 MB) | −89,5 % | CNT-2: 0 errores validador, topología idéntica, SSIM 0,9978 / PSNR 47,8 dB | GEN-66 (H2) |

### 4.2 Cartel (optimizado el 17/12/2026 con el pipeline CNT-2; **disponible por asignar**)

El propietario indicó: `boulevard-3d-cartel-20k.glb` → variante **mobile**; `boulevard-3d-cartel-100k.glb` → variante **desktop**. Se generaron en local las tres variantes del pipeline CNT-2 (High / Balanced / Lightweight) sin decimar ni alterar topología, UVs, materiales ni transformaciones; los originales quedan intactos en `Downloads` y copiados en `.ai3d\outputs\boulevard-optimized\inputs\cartel-{mobile,desktop}-original.glb`.

| Identificador | Archivo en repo | Original | Caras / vértices | Texturas originales | Peso final | Reducción | Validación | Uso |
| --- | --- | --- | --- | --- | ---: | ---: | --- | --- |
| `boulevard-3d-cartel` (mobile) | `public/media/models/cartel/cartel-mobile-balanced.glb` | `boulevard-3d-cartel-20k.glb` (10.157.388 B) | 19.008 / 11.369 | 3 × 4096² (baseColor, RM, normal) | 1.028.128 B (1,03 MB) | −89,9 % | 0 errores validador (1 aviso: sin `TANGENT`); topología idéntica; error centroide máx. 0,0108 mm; SSIM 0,99805 / PSNR 50,43 dB | Disponible por asignar |
| `boulevard-3d-cartel` (desktop) | `public/media/models/cartel/cartel-desktop-balanced.glb` | `boulevard-3d-cartel-100k.glb` (12.170.532 B) | 94.812 / 52.182 | 3 × 4096² (baseColor, RM, normal) | 1.653.412 B (1,65 MB) | −86,4 % | 0 errores validador (1 aviso: sin `TANGENT`); topología idéntica; error centroide máx. 0,0119 mm; SSIM 0,99843 / PSNR 51,60 dB | Disponible por asignar |

- **Configuración aplicada (Balanced):** Mobile baseColor 2048 WebP q92, metallicRoughness 1024 WebP q92, normal 2048 WebP q95; Desktop baseColor 2048 WebP q95, metallicRoughness 1024 WebP q95, normal 2048 WebP q95; geometría Meshopt con cuantización 16/16/8 bits (posiciones/UV/normales). Salida WebP (`EXT_texture_webp`), geometría Meshopt (`EXT_meshopt_compression`); los loaders web necesitan `MeshoptDecoder` (three.js `GLTFLoader.setMeshoptDecoder`) y soporte WebP.
- **Variantes adicionales locales (no incorporadas al repo):** `cartel-{mobile,desktop}-{high,lightweight}.glb` en `.ai3d\outputs\boulevard-optimized\cartel\`; Mobile High 2,41 MB / Lightweight 0,44 MB; Desktop High 2,42 MB / Lightweight 1,13 MB. Renders comparativos de 6 ángulos en `.ai3d\outputs\boulevard-optimized\renders\cartel-{mobile,desktop}\`, métricas en `reports\validation-cartel.json` y `build-cartel-*.json`.
- **Script reutilizable:** `C:\Users\jeffe\.ai3d\tools\glb-optimize\build.mjs` y `verify.mjs` admiten ahora `--profile cartel-mobile|cartel-desktop` y `--asset cartel` además de los perfiles de tortilla (cambio local en `.ai3d`, fuera del repo).
- **Dependencias:** cada GLB es autocontenido (texturas embebidas, sin dependencias externas). No se añade código de carga en H0.

### 4.3 Vídeo interior (H4 · GEN-68)

| Campo | Valor |
| --- | --- |
| Identificador / archivo original | `boulevard-interior-camarero-sirviendo.mp4` |
| Archivo en repo | `public/media/videos/boulevard-interior-camarero-sirviendo.mp4` |
| Original entregado | `C:\Users\jeffe\Pictures\BOULEVARD\Candidatas\boulevard-interior-camarero-sirviendo.mp4` (intacto) |
| Tipo / contenedor | MP4 (`ftyp isom`, compatible `isomiso2avc1mp41`), faststart: `moov` antes de `mdat` |
| Vídeo | H.264 High (`avc1.640020`), yuv420p, 1280×720, 24 fps, 217 fotogramas, 7,43 Mbps |
| Audio | AAC LC (`mp4a.40.2`), estéreo, 48 kHz, 128 kbps |
| Duración | 9,04 s |
| Peso | 8.577.751 B (8,58 MB) |
| Bitrate total | 7,59 Mbps |
| SHA-256 | `b86c9ac5622dc3dcccab2f894e944697efff8b581580b05f026ce2276b34cf12` |
| Metadatos | solo `encoder=Lavf58.76.100`; sin tags personales |
| Permisos | uso web autorizado por el propietario (entrega 19/12/2026) |
| Validación | **Verificado**: códec/navegador compatibles (H.264/AAC en MP4), decodificación completa sin errores (ffmpeg exit 0); fotogramas revisados: camarero sirviendo vino tinto en la barra, con tortillas y bocadillos en el mostrador |
| Issue destino | GEN-68 (H4) — no se reproduce ni integra en H0 |

- **Peso:** 8,58 MB para 9 s (7,59 Mbps) es pesado para carga web; en H0 se incorpora **sin recomprimir** para conservar la calidad entregada. En H4 (GEN-68) decidir compresión no destructiva (p. ej. H.264 con CRF más alto, AV1/WebM o HLS por segmentos), carga diferida y póster (puede extraerse del propio MP4); el original queda en `Candidatas` y en el repo.
- **Sin póster independiente:** no se solicita ni incorpora en H0; no confundir con el póster de tortilla descartado (H2 usará el GLB como fallback).
- Los vídeos excluidos (`Tortilla_española_rotating_on_plate_594f192d.mp4`, etc.) no se incorporan.

## 5. Duplicados exactos excluidos (21) y trazabilidad

El inventario original verificó por MD5 que los 21 archivos con ` - copia` / `-copy` eran idénticos byte a byte a su original. **Decisión del propietario (17/12/2026):** no se commitean al repositorio; se conservan sin tocar en `C:\Users\jeffe\Pictures\BOULEVARD\Candidatas\`.

Listado de copias excluidas (nombre en `Candidatas`): `boulevard-carta-cazuela-copia.png`, `boulevard-carta-desayuno-cafe-02-copia.png`, `boulevard-carta-desayuno-cafe-copia.png`, `boulevard-carta-desayuno-vermut-copia.png`, `boulevard-carta-empanadillas-vermut-copia.png`, `boulevard-carta-ensalada-queso-plancha-copia.png`, `boulevard-carta-hamburguesa-01-copia.png`, `boulevard-carta-hamburguesa-02-copia.png`, `boulevard-carta-hamburguesa-03-copia.png`, `boulevard-carta-pincho-moruno-copia.png`, `boulevard-carta-pinchos-comida-vermut-copia.png`, `boulevard-carta-pisto-pollo-copia.png`, `boulevard-carta-plato-huevos-patatas-croqueta-02-copia.png`, `boulevard-carta-plato-huevos-patatas-croqueta-copia.png`, `boulevard-carta-plato-solomillo-copia.png`, `boulevard-carta-plato-tortellini-copia.png`, `boulevard-carta-sarten-copia.png`, `boulevard-interior-02-copia.png`, `boulevard-interior-03-copia.png`, `boulevard-interior-copia.png`, `boulevard-terraza-copia.png`.

**Desviaciones respecto al inventario original del propietario (reconciliadas):**
- El original indicaba que `Candidatas` estaba vacía y que las imágenes estaban en la raíz de `BOULEVARD`; el 17/12/2026 las 60 imágenes y `ASSETS_INVENTORY.md` están en `Candidatas` (más 2 GLB). Se conserva el inventario original junto a los archivos.
- El original hablaba de «12 assets obligatorios de esta carpeta» y daba 3 IDs de carta por cubiertos sin archivo; el propietario confirmó la correspondencia registrada en §1.
- `boulevard-merch-camiseta-negra.png` (mencionado en el inventario del 12/12) no está presente y está descartado por la issue. No se solicita.
- El inventario original no incluía los GLB de cartel ni el vídeo; el cartel se ha optimizado e incorporado (2 variantes) y el vídeo interior se entregó el 19/12/2026, se validó y se incorporó en `public/media/videos/`.

## 6. Pendientes y observaciones (no bloquean la incorporación, sí el cierre)

- [x] **Vídeo** `boulevard-interior-camarero-sirviendo.mp4` (entrega 19/12/2026): validado (H.264 High/AAC, 1280×720, 24 fps, 9,04 s, faststart, hash y decodificación completos) e incorporado en `public/media/videos/`; **mínimo 22/22 completo**.
- [ ] **Vídeo — optimización web (H4/GEN-68):** pesa 8,58 MB (7,59 Mbps) para 9,04 s; estudiar compresión no destructiva, carga diferida y póster del vídeo antes de publicarlo. No se recomprime en H0.
- [ ] **Procedencia por archivo:** confirmar con el propietario qué imágenes son fotografía real del local, cuáles edición fiel con IA y cuáles conceptuales/ilustrativas (la web no debe presentar como real nada generado; §7 del brief).
- [ ] **Cartel:** definir su sección/uso en una fase posterior (GEN-66 o la que corresponda); no se asigna funcionalidad en H0.
- [ ] **Personas en imágenes:** varias fotos de ambiente/comedor/barra/terraza muestran clientes y personal; el brief (§6.1) pedía interiores/barra/fachada/terraza sin personas en las fotos finales. Se registra para revisión de diseño en H4/H6, sin alterar archivos en H0.
- [ ] **Permisos de terceros / derechos de imagen:** confirmar antes de publicar (especialmente en imágenes con personas y en las marcadas como IA).
- [x] **Optimización de imágenes (17/12/2026, revisión 2):** 39 imágenes en AVIF (hero / artículo / móvil / tarjetas) → **3,06 MB (−96,7 % respecto a 92,30 MB)**, todos los archivos dentro del presupuesto de peso y rango de ancho por uso; originales intactos en `Candidatas`.
- [ ] **Revisión visual de las imágenes optimizadas** al montar las secciones (H1/H2/H6): confirmar que la calidad AVIF es suficiente en cada uso; si no, regenerar desde los originales con otro perfil del script.
- [ ] **Vídeo excluido:** no incorporar `Tortilla_española_rotating_on_plate_594f192d.mp4` ni los renders `3D\*.png`; no crear póster independiente de tortilla.

## 7. Trazabilidad de esta incorporación

- **Rama:** `chore/GEN-118-incorporar-assets-media` (creada desde `rewrite/astro-v2`).
- **Archivos incorporados:** 39 imágenes AVIF optimizadas en `src/assets/images/{barra,fachada,interior,terraza,carta,ambiente}/`, 4 GLB en `public/media/models/{tortilla,cartel}/` y 1 vídeo en `public/media/videos/`. Sin cambios de código, componentes, animaciones, configuración ni dependencias. `main`, producción, preview y `noindex` intactos.
- **Documentos actualizados:** `docs/ASSETS_INVENTORY.md` (este archivo), `docs/DESIGN_BRIEF.md` (estado H0 e inventario), `ROADMAP.md` (orden H0 → H1 → resto y estado real de assets).
- **Validación:** ver resultados reales reportados en la PR/issue (typecheck, lint, test:run, test:e2e, build; inventario contra `git diff --stat`; comprobación de rutas y ausencia de temporales/secretos).
