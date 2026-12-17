# BOULEVARD — Inventario consolidado de assets multimedia (H0 · GEN-118)

**Fecha:** 2026-12-17 · **Issue:** GEN-118 (H0) · **Rama:** `chore/GEN-118-incorporar-assets-media` → PR a `rewrite/astro-v2`
**Fuente original:** `C:\Users\jeffe\Pictures\BOULEVARD\Candidatas\ASSETS_INVENTORY.md` (renombrado previo del propietario) y archivos físicos de esa misma carpeta. Este documento es la **fuente única** del inventario en el repositorio; conserva las notas útiles del original y lo reconcilia con los archivos reales.

> **Aviso de procedencia:** el propietario ha autorizado el uso del material, pero **no se ha confirmado archivo a archivo el origen** (fotografía real, edición fiel o generación IA). Los nombres originales indican generación/edición con IA en varios casos. Ninguna imagen debe presentarse como fotografía documental del local hasta confirmación expresa; la columna «Procedencia» recoge solo el indicio disponible y queda pendiente de validación.

## 1. Autorización y decisiones del propietario (17/12/2026)

- **Ruta autorizada:** `C:\Users\jeffe\Pictures\BOULEVARD\Candidatas` (imágenes y los 2 GLB de tortilla que contiene). **No** se autoriza importar directamente el resto de `Downloads`.
- **Permisos:** uso en la web de Boulevard autorizado por el propietario para todo el material de `Candidatas` (17/12/2026). El origen/permisos de terceros siguen pendientes de confirmación por archivo.
- **GLB tortilla:** se incorporan las variantes `balanced` seleccionadas en CNT-2 (`tortilla-mobile-balanced.glb` y `tortilla-desktop-balanced.glb`).
- **GLB cartel:** el propietario indicó que `boulevard-3d-cartel-20k.glb` es la variante **mobile** y `boulevard-3d-cartel-100k.glb` la **desktop**, y que debían optimizarse a pesos similares a la pareja de tortilla. Origen en `Downloads`, optimización realizada en local siguiendo el pipeline y presupuesto de **CNT-2** (ver §4). Uso/sección: **disponible por asignar** (no se le asigna funcionalidad).
- **Vídeo:** `boulevard-interior-camarero-sirviendo.mp4` **pendiente de entrega por el propietario** (lo aportará en el siguiente turno, tras la compresión del cartel). No se localizó en `Candidatas` ni en `Downloads`; el único vídeo de tortilla encontrado (`Tortilla_española_rotating_on_plate_594f192d.mp4`) es una exclusión expresa de la issue y **no se incorpora**.
- **Duplicados:** las **21 copias exactas** con sufijo `-copia` de `Candidatas` **se excluyen del repositorio** (se conservan intactas en la carpeta original y se registran en §5).
- **Correspondencia de 3 IDs de carta sin archivo con nombre propio** (confirmada por el propietario):
  - `boulevard-carta-tapa-oreja` → `boulevard-carta-pincho-moruno.png`
  - `boulevard-carta-pincho-croqueta` → `boulevard-carta-plato-huevos-patatas-croqueta.png`
  - `boulevard-carta-plato-espaguetis` → `boulevard-carta-plato-tortellini.png`
- **Exclusiones:** camiseta 3D (descartada; no existe en la carpeta el 17/12/2026), póster independiente de tortilla (no se solicita; el fallback accesible se renderizará del GLB en H2), y los vídeos/recursos excluidos por la issue. Los 5 PNG de `BOULEVARD\3D` son renders del modelo 3D y no se incorporan como imágenes de la web.

## 2. Resumen real (reconciliado con el árbol de archivos)

| Concepto | Cantidad | Peso (MB decimales) |
| --- | ---: | ---: |
| Imágenes únicas incorporadas (`src/assets/images/`, WebP optimizado) | 39 | 9,26 MB |
| Copias exactas `-copia` excluidas (conservadas en `Candidatas`) | 21 | — |
| Modelos GLB incorporados (`public/media/models/`) | 4 | 5,43 MB |
| Vídeo interior (pendiente de entrega) | 0 | — |
| **Total incorporado al repositorio (43 archivos)** | **43** | **14,69 MB** |

- **Assets mínimos de la issue (22):** los **3 GLB** están cubiertos (tortilla mobile, tortilla desktop y cartel, este en dos variantes optimizadas mobile/desktop); las **18 imágenes** están cubiertas (4 principales + 11 de carta + 3 de ambiente, con las correspondencias de §1); el **vídeo (1)** está pendiente de entrega → **21 de 22 mínimos presentes**, 1 pendiente documentado (no se oculta).
- **Variantes adicionales incorporadas:** 21 imágenes extra (variantes de barra, fachada, interior, carta y los detalles de ambiente ampliados) + 1 GLB de cartel extra respecto al identificador único original. Total de imágenes = 18 mínimas + 21 adicionales = 39.
- **Peso y límites GitHub:** imágenes optimizadas a WebP (calidad 82, lado mayor máx. 2400 px) → **9,26 MB frente a 92,30 MB** de los originales en `Candidatas` (−90,0 %). La imagen más pesada es `boulevard-detalle-ambiente-comedor-desktop.webp` (533.910 B ≈ 0,53 MB); el archivo más pesado del repo es `tortilla-desktop-balanced.glb` (1,68 MB), muy por debajo del límite duro de 100 MB por archivo. Total del banco ≈ 14,69 MB, dentro de lo razonable para GitHub sin LFS; no se activa LFS, servicios ni coste nuevo. Los originales sin recomprimir se conservan en `Candidatas`. Astro (`Image`/`Picture`) podrá generar formatos responsive (AVIF/WebP) cuando se usen las imágenes en secciones; los GLB van en `public/media/models` (no se cargan en build).
- **Integridad:** 39/39 imágenes WebP decodifican correctamente; 0 hashes duplicados entre las 39 únicas; originales de `Candidatas`/`Downloads` sin modificar.

## 3. Imágenes incorporadas (39)

Todas: **permisos** = uso web autorizado por el propietario (17/12/2026); **estado de validación** = verificado (formato real, dimensiones, decodificación, SHA-256 distinto); **ruta** = `src/assets/images/<categoría>/<archivo>`. Tamaños en MB decimales (1 MB = 1.000.000 B).

### 3.1 Barra (`src/assets/images/barra/`, 2 archivos, 0,34 MB)

| Identificador | Archivo final | Nombre original | Tipo | Dimensiones | Tamaño | Variante / relación | Procedencia (indicio) | Issue destino |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- |
| `boulevard-barra-dueno-tortilla` | `boulevard-barra-dueno-tortilla.webp` | `Boulevard_restaurant_gastronomic…_80c6cf9e_2K.jpg` | WebP | 2400×1340 | 0,17 MB | Principal (mínimo) | Indicio IA/generado (nombre de origen); confirmar | GEN-67 (H3) |
| `boulevard-barra-dueno-tortilla-02` | `boulevard-barra-dueno-tortilla-02.webp` | `Gastronomic_portrait_in_restaura…_75514610_2K.jpg` | WebP | 2400×1340 | 0,17 MB | Variante 02 | Indicio IA/generado (nombre de origen); confirmar | GEN-67 (H3) |

### 3.2 Fachada (`src/assets/images/fachada/`, 2 archivos, 0,87 MB)

| Identificador | Archivo final | Nombre original | Tipo | Dimensiones | Tamaño | Variante / relación | Procedencia (indicio) | Issue destino |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- |
| `boulevard-fachada` | `boulevard-fachada.webp` | `Fachada_y_interior_de_restaurante_1237f043.jpg` | WebP | 2400×1350 | 0,42 MB | Principal (mínimo) | Indicio IA/generado (nombre de origen); confirmar | GEN-69 (H5) |
| `boulevard-fachada-02` | `boulevard-fachada-02.webp` | `boulevard-fachada-nuevos-angulos-v04_-_copia.png_d6915ee1.jpg` | WebP | 2400×1600 | 0,45 MB | Variante 02 | Sin determinar; confirmar | GEN-69 (H5) |

### 3.3 Interior (`src/assets/images/interior/`, 8 archivos, 1,51 MB)

| Identificador | Archivo final | Nombre original | Tipo | Dimensiones | Tamaño | Variante / relación | Procedencia (indicio) | Issue destino |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- |
| `boulevard-interior` | `boulevard-interior.webp` | `Modern Café Bar with Warm Lighting.png` | WebP | 1672×941 | 0,15 MB | Principal (mínimo) | Indicio IA/generado (nombre de origen); confirmar | GEN-68 (H4) |
| `boulevard-interior-02` | `boulevard-interior-02.webp` | `interior-mobile1.png` | WebP | 1122×1402 | 0,14 MB | Variante 02 (vertical) | Sin determinar; confirmar | GEN-68 (H4) |
| `boulevard-interior-03` | `boulevard-interior-03.webp` | `Modern Café Bar with Pastry Display.png` | WebP | 1448×1086 | 0,27 MB | Variante 03 | Indicio IA/generado (nombre de origen); confirmar | GEN-68 (H4) |
| `boulevard-interior-04` | `boulevard-interior-04.webp` | `ChatGPT_Image_Nov_2,_2026,_40329c6c.jpg` | WebP | 2400×1350 | 0,23 MB | Variante 04 | **IA — ChatGPT** (nombre original) | GEN-68 (H4) |
| `boulevard-interior-05` | `boulevard-interior-05.webp` | `image.png_de1e95fe.jpg` | WebP | 2400×1350 | 0,11 MB | Variante 05 | Sin determinar; confirmar | GEN-68 (H4) |
| `boulevard-interior-06` | `boulevard-interior-06.webp` | `image.png_e35218cd.jpg` | WebP | 2400×1614 | 0,13 MB | Variante 06 | Sin determinar; confirmar | GEN-68 (H4) |
| `boulevard-interior-07` | `boulevard-interior-07.webp` | `imagen_1c7c6e67_2K.jpg` | WebP | 2400×1340 | 0,35 MB | Variante 07 | Sin determinar; confirmar | GEN-68 (H4) |
| `boulevard-interior-panaderia` | `boulevard-interior-panaderia.webp` | `Interior_bar_photography_transfo…_0419a447.jpg` | WebP | 1376×768 | 0,13 MB | Variante de ambiente (interior de panadería/obrador; sin rótulo Boulevard visible) | Sin determinar; confirmar | GEN-68 (H4) |

### 3.4 Terraza (`src/assets/images/terraza/`, 1 archivo, 0,21 MB)

| Identificador | Archivo final | Nombre original | Tipo | Dimensiones | Tamaño | Variante / relación | Procedencia (indicio) | Issue destino |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- |
| `boulevard-terraza` | `boulevard-terraza.webp` | `Boulevard Café_ Coffee and Warmth.png` | WebP | 1536×1024 | 0,21 MB | Principal (mínimo) | Indicio IA/generado (nombre de origen); confirmar | GEN-69 (H5) |

### 3.5 Carta (`src/assets/images/carta/`, 17 archivos, 2,80 MB)

| Identificador | Archivo final | Nombre original | Tipo | Dimensiones | Tamaño | Variante / relación | Procedencia (indicio) | Issue destino |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- |
| `boulevard-carta-hamburguesa-01` | `boulevard-carta-hamburguesa-01.webp` | `ChatGPT Image Nov 2, 2026, 04_01_30 PM.png` | WebP | 1536×1024 | 0,18 MB | Mínimo | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-hamburguesa-02` | `boulevard-carta-hamburguesa-02.webp` | `ChatGPT Image Nov 2, 2026, 04_01_37 PM.png` | WebP | 1122×1402 | 0,18 MB | Mínimo | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-hamburguesa-03` | `boulevard-carta-hamburguesa-03.webp` | `Gourmet Burger and Golden Wedges.png` | WebP | 1122×1402 | 0,16 MB | Variante adicional | Indicio IA/generado (nombre de origen); confirmar | GEN-70 (H6) |
| `boulevard-carta-desayuno-cafe` | `boulevard-carta-desayuno-cafe.webp` | `Cozy Boulevard Café Breakfast(1).png` | WebP | 1122×1402 | 0,17 MB | Mínimo | Indicio IA/generado (nombre de origen); confirmar | GEN-70 (H6) |
| `boulevard-carta-desayuno-cafe-02` | `boulevard-carta-desayuno-cafe-02.webp` | `boulevard-gastronomia-02-dos-cafes.png` | WebP | 1122×1402 | 0,10 MB | Variante 02 | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-carta-desayuno-vermut` | `boulevard-carta-desayuno-vermut.webp` | `boulevard-gastronomia-05-tortilla-y-refrescos.png` | WebP | 1122×1402 | 0,14 MB | Mínimo | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-carta-empanadillas-vermut` | `boulevard-carta-empanadillas-vermut.webp` | `boulevard-gastronomia-03-tapa-y-bebidas.png` | WebP | 1122×1402 | 0,15 MB | Variante adicional | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-carta-ensalada-queso-plancha` | `boulevard-carta-ensalada-queso-plancha.webp` | `ChatGPT Image Nov 2, 2026, 04_01_55 PM.png` | WebP | 1122×1402 | 0,19 MB | Variante adicional | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-pincho-moruno` | `boulevard-carta-pincho-moruno.webp` | `ChatGPT Image Nov 2, 2026, 04_01_23 PM.png` | WebP | 1536×1024 | 0,17 MB | Mínimo → **`boulevard-carta-tapa-oreja`** | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-pinchos-comida-vermut` | `boulevard-carta-pinchos-comida-vermut.webp` | `boulevard-gastronomia-04-pintxo-y-bebidas.png` | WebP | 1122×1402 | 0,16 MB | Mínimo | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-carta-pisto-pollo` | `boulevard-carta-pisto-pollo.webp` | `ChatGPT Image Nov 2, 2026, 04_01_46 PM.png` | WebP | 1122×1402 | 0,20 MB | Variante adicional | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-plato-huevos-patatas-croqueta` | `boulevard-carta-plato-huevos-patatas-croqueta.webp` | `ChatGPT Image Nov 2, 2026, 04_01_05 PM.png` | WebP | 1536×1024 | 0,19 MB | Mínimo → **`boulevard-carta-pincho-croqueta`** | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-plato-huevos-patatas-croqueta-02` | `boulevard-carta-plato-huevos-patatas-croqueta-02.webp` | `Creamy Eggs, Fries, and Croquette.png` | WebP | 1536×1024 | 0,18 MB | Variante 02 | Indicio IA/generado (nombre de origen); confirmar | GEN-70 (H6) |
| `boulevard-carta-plato-solomillo` | `boulevard-carta-plato-solomillo.webp` | `ChatGPT Image Nov 2, 2026, 04_00_56 PM.png` | WebP | 1536×1024 | 0,18 MB | Mínimo | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-plato-tortellini` | `boulevard-carta-plato-tortellini.webp` | `Creamy Tortellini at Boulevard Café.png` | WebP | 1122×1402 | 0,11 MB | Mínimo → **`boulevard-carta-plato-espaguetis`** | Indicio IA/generado (nombre de origen); confirmar | GEN-70 (H6) |
| `boulevard-carta-sarten` | `boulevard-carta-sarten.webp` | `ChatGPT Image Nov 2, 2026, 04_01_14 PM.png` | WebP | 1536×1024 | 0,19 MB | Mínimo | **IA — ChatGPT** (nombre original) | GEN-70 (H6) |
| `boulevard-carta-cazuela` | `boulevard-carta-cazuela.webp` | `Cozy Boulevard Café Feast.png` | WebP | 1122×1402 | 0,14 MB | Mínimo | Indicio IA/generado (nombre de origen); confirmar | GEN-70 (H6) |

**Notas heredadas del inventario original (criterios de identificación):** `boulevard-carta-desayuno-vermut` se asigna a la imagen de tortilla con dos bebidas oscuras con hielo y limón, interpretadas como vermut; `boulevard-carta-pinchos-comida-vermut` se asigna a la imagen de pincho/bikini con cerveza y vermut; `boulevard-interior-panaderia` se identificó como interior de panadería/obrador, sin rótulo Boulevard visible.

### 3.6 Ambiente (`src/assets/images/ambiente/`, 9 archivos, 3,53 MB)

| Identificador | Archivo final | Nombre original | Tipo | Dimensiones | Tamaño | Variante / relación | Procedencia (indicio) | Issue destino |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- |
| `boulevard-detalle-ambiente-01` | `boulevard-detalle-ambiente-comedor-desktop.webp` | `boulevard-detalle-ambiente1-desktop.jpg` | WebP | 2336×1752 | 0,53 MB | Mínimo (escena comedor, desktop) | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-comedor-mobile` | `boulevard-detalle-ambiente-comedor-mobile.webp` | `boulevard-detalle-ambiente1-mobile.jpg` | WebP | 1350×2400 | 0,39 MB | Variante mobile de la escena comedor | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-02` | `boulevard-detalle-ambiente-barra-desktop.webp` | `boulevard-detalle-ambiente2-desktop.jpg` | WebP | 2400×1350 | 0,38 MB | Mínimo (escena barra, desktop) | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-barra-mobile` | `boulevard-detalle-ambiente-barra-mobile.webp` | `boulevard-detalle-ambiente2-mobile.jpg` | WebP | 1350×2400 | 0,30 MB | Variante mobile de la escena barra | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-03` | `boulevard-detalle-ambiente-terraza-dia-desktop.webp` | `boulevard-detalle-ambiente3-desktop.jpg` | WebP | 1547×1530 | 0,39 MB | Mínimo (escena terraza día, desktop) | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-terraza-dia-mobile` | `boulevard-detalle-ambiente-terraza-dia-mobile.webp` | `boulevard-detalle-ambiente3-mobile.jpg` | WebP | 1350×2400 | 0,44 MB | Variante mobile de la escena terraza día | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-comedor-02` | `boulevard-detalle-ambiente-comedor-02.webp` | `image.png_64407357.jpg` | WebP | 1350×2400 | 0,42 MB | Variante adicional (segunda toma vertical del comedor) | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-terraza-noche` | `boulevard-detalle-ambiente-terraza-noche.webp` | `image.png_d0644fad.jpg` | WebP | 1901×1530 | 0,32 MB | Variante adicional (terraza nocturna horizontal) | Sin determinar; confirmar | GEN-70 (H6) |
| `boulevard-detalle-ambiente-terraza-noche-02` | `boulevard-detalle-ambiente-terraza-noche-02.webp` | `image.png_f0f8810c.jpg` | WebP | 1752×2336 | 0,35 MB | Variante adicional (terraza nocturna vertical) | Sin determinar; confirmar | GEN-70 (H6) |

**Correspondencia de los 3 mínimos de ambiente:** se asignan a las escenas `ambiente1/2/3-desktop` del inventario original (comedor, barra y terraza de día). Las variantes mobile y las tomas extra (`comedor-02`, `terraza-noche`, `terraza-noche-02`) son adicionales.

### 3.7 Optimización para web (17/12/2026)

Las 39 imágenes de `src/assets/images/` se sustituyeron por copias optimizadas **WebP** generadas en local con `sharp` desde los originales de `Candidatas` (que no se modifican). Configuración: WebP calidad 82, effort 6, lado mayor máximo 2400 px sin ampliar, orientación EXIF aplicada y metadatos eliminados. No hay recortes, regeneración ni cambios de contenido; los nombres base se conservan y solo cambia la extensión a `.webp`. Las tablas de §3.1–§3.6 muestran ya las dimensiones y pesos finales en el repositorio.

| Categoría | Archivos | Original (MB) | WebP (MB) | Reducción |
| --- | ---: | ---: | ---: | ---: |
| Barra | 2 | 5,51 | 0,34 | −93,8 % |
| Fachada | 2 | 5,23 | 0,87 | −83,4 % |
| Interior | 8 | 16,38 | 1,51 | −90,8 % |
| Terraza | 1 | 2,40 | 0,21 | −91,4 % |
| Carta | 17 | 39,19 | 2,80 | −92,9 % |
| Ambiente | 9 | 23,60 | 3,53 | −85,0 % |
| **Total** | **39** | **92,30** | **9,26** | **−90,0 %** |

- **Calidad:** cada WebP se comparó contra el original reescalado al mismo tamaño (LANCZOS): **SSIM medio 0,95696** (mín. 0,94306) y **PSNR medio 37,60 dB** (mín. 34,31 dB). Las diferencias son de compresión/resolución, no de contenido; la revisión visual final se hará al montar las secciones en H1/H2. Si se necesita más calidad, los originales permiten regenerar con `QUALITY=85` o `MAX_SIDE` mayor.
- **Trazabilidad e informes locales:** `C:\Users\jeffe\.ai3d\outputs\boulevard-optimized\reports\image-optimization.json` (bytes, dimensiones y reducción por archivo) e `image-quality.json` (SSIM/PSNR por archivo).
- **Script local reutilizable:** `C:\Users\jeffe\.ai3d\tools\glb-optimize\optimize-images.mjs` (variables de entorno `MAX_SIDE` y `QUALITY`; lee de `Candidatas` y escribe en `src/assets/images`; fuera del repo).
- **Originales:** se conservan intactos en `C:\Users\jeffe\Pictures\BOULEVARD\Candidatas` (formato y peso originales).

## 4. Modelos GLB (4 archivos, 5,43 MB)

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

## 5. Duplicados exactos excluidos (21) y trazabilidad

El inventario original verificó por MD5 que los 21 archivos con ` - copia` / `-copy` eran idénticos byte a byte a su original. **Decisión del propietario (17/12/2026):** no se commitean al repositorio; se conservan sin tocar en `C:\Users\jeffe\Pictures\BOULEVARD\Candidatas\`.

Listado de copias excluidas (nombre en `Candidatas`): `boulevard-carta-cazuela-copia.png`, `boulevard-carta-desayuno-cafe-02-copia.png`, `boulevard-carta-desayuno-cafe-copia.png`, `boulevard-carta-desayuno-vermut-copia.png`, `boulevard-carta-empanadillas-vermut-copia.png`, `boulevard-carta-ensalada-queso-plancha-copia.png`, `boulevard-carta-hamburguesa-01-copia.png`, `boulevard-carta-hamburguesa-02-copia.png`, `boulevard-carta-hamburguesa-03-copia.png`, `boulevard-carta-pincho-moruno-copia.png`, `boulevard-carta-pinchos-comida-vermut-copia.png`, `boulevard-carta-pisto-pollo-copia.png`, `boulevard-carta-plato-huevos-patatas-croqueta-02-copia.png`, `boulevard-carta-plato-huevos-patatas-croqueta-copia.png`, `boulevard-carta-plato-solomillo-copia.png`, `boulevard-carta-plato-tortellini-copia.png`, `boulevard-carta-sarten-copia.png`, `boulevard-interior-02-copia.png`, `boulevard-interior-03-copia.png`, `boulevard-interior-copia.png`, `boulevard-terraza-copia.png`.

**Desviaciones respecto al inventario original del propietario (reconciliadas):**
- El original indicaba que `Candidatas` estaba vacía y que las imágenes estaban en la raíz de `BOULEVARD`; el 17/12/2026 las 60 imágenes y `ASSETS_INVENTORY.md` están en `Candidatas` (más 2 GLB). Se conserva el inventario original junto a los archivos.
- El original hablaba de «12 assets obligatorios de esta carpeta» y daba 3 IDs de carta por cubiertos sin archivo; el propietario confirmó la correspondencia registrada en §1.
- `boulevard-merch-camiseta-negra.png` (mencionado en el inventario del 12/12) no está presente y está descartado por la issue. No se solicita.
- El inventario original no incluía los GLB de cartel ni el vídeo; el cartel se ha optimizado e incorporado (2 variantes), el vídeo sigue pendiente de entrega.

## 6. Pendientes y observaciones (no bloquean la incorporación, sí el cierre)

- [ ] **Vídeo** `boulevard-interior-camarero-sirviendo.mp4`: pendiente de entrega por el propietario; al recibirlo se validará extensión/códec/duración/peso y se incorporará en `public/media/videos/` (o la ruta que corresponda) actualizando este inventario. Hasta entonces **el mínimo 22 no está completo**.
- [ ] **Procedencia por archivo:** confirmar con el propietario qué imágenes son fotografía real del local, cuáles edición fiel con IA y cuáles conceptuales/ilustrativas (la web no debe presentar como real nada generado; §7 del brief).
- [ ] **Cartel:** definir su sección/uso en una fase posterior (GEN-66 o la que corresponda); no se asigna funcionalidad en H0.
- [ ] **Personas en imágenes:** varias fotos de ambiente/comedor/barra/terraza muestran clientes y personal; el brief (§6.1) pedía interiores/barra/fachada/terraza sin personas en las fotos finales. Se registra para revisión de diseño en H4/H6, sin alterar archivos en H0.
- [ ] **Permisos de terceros / derechos de imagen:** confirmar antes de publicar (especialmente en imágenes con personas y en las marcadas como IA).
- [x] **Optimización de imágenes (17/12/2026):** 39 imágenes en WebP q82 (lado mayor máx. 2400 px) → 9,26 MB (−90,0 % respecto a 92,30 MB); originales intactos en `Candidatas`; pendiente revisión visual final al integrar secciones en H1+.
- [ ] **Revisión visual de las imágenes optimizadas** al montar las secciones (H1/H2/H6): confirmar que la calidad WebP q82 es suficiente en cada uso; si no, regenerar desde los originales con otra calidad/tamaño.
- [ ] **Vídeo excluido:** no incorporar `Tortilla_española_rotating_on_plate_594f192d.mp4` ni los renders `3D\*.png`; no crear póster independiente de tortilla.

## 7. Trazabilidad de esta incorporación

- **Rama:** `chore/GEN-118-incorporar-assets-media` (creada desde `rewrite/astro-v2`).
- **Archivos incorporados:** 39 imágenes WebP optimizadas en `src/assets/images/{barra,fachada,interior,terraza,carta,ambiente}/` y 4 GLB en `public/media/models/{tortilla,cartel}/`. Sin cambios de código, componentes, animaciones, configuración ni dependencias. `main`, producción, preview y `noindex` intactos.
- **Documentos actualizados:** `docs/ASSETS_INVENTORY.md` (este archivo), `docs/DESIGN_BRIEF.md` (estado H0 e inventario), `ROADMAP.md` (orden H0 → H1 → resto y estado real de assets).
- **Validación:** ver resultados reales reportados en la PR/issue (typecheck, lint, test:run, test:e2e, build; inventario contra `git diff --stat`; comprobación de rutas y ausencia de temporales/secretos).
