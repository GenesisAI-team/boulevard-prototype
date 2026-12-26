# Hero 3D de tortilla · GEN-66

## Escena y recursos

El Hero sirve primero una imagen con texto alternativo, dimensiones intrínsecas y prioridad de descarga. Al entrar el escaparate en el viewport se decodifica el póster y, con WebGL 2 y preferencia normal de movimiento, se carga la escena. El canvas es decorativo y el texto alternativo del póster se mantiene disponible para el lector de pantalla. El plato permanece en el espacio de la figura mientras el texto y los CTA ocupan su propia columna o fila.

| Variante | Ancho inicial del viewport CSS | GLB | Triángulos | Vértices |
| --- | --- | ---: | ---: | ---: |
| `tortilla-mobile-balanced.glb` | Menos de 1024 px | 1.068.584 B | 19.582 | 12.352 |
| `tortilla-desktop-balanced.glb` | Desde 1024 px | 1.677.928 B | 95.926 | 54.328 |

Se elige una variante por instancia del Hero. El resize ajusta el encuadre y el framebuffer con un DPR máximo de 1,75. La variante permanece fija al cambiar tamaño u orientación. La lectura del GLB confirmó `EXT_texture_webp`, `EXT_meshopt_compression` y `KHR_mesh_quantization` como extensiones requeridas. Los dos contienen un mesh con `TEXCOORD_0` y tres WebP embebidos. El color base y la normal son de 2048 × 2048, y el mapa metalicidad/rugosidad es de 1024 × 1024. GLTFLoader interpreta el color base en sRGB y los mapas de datos en espacio lineal. La iluminación del Hero deja visible el relleno, el borde negro y el relieve, con el plato completo en el encuadre de apertura y de acercamiento.

El póster transparente WebP de 960 × 800 se renderiza desde el GLB desktop con la misma cámara, iluminación y pose inicial de la escena. Los GLB conservan los bytes del inventario de GEN-118. Las condiciones sin JS, sin WebGL 2, con movimiento reducido y con fallo de carga o de render usan el póster.

Para reproducir el póster, activa el runtime del proyecto, ejecuta `npm ci` y abre un servidor con `npm run dev`. Luego ejecuta `node scripts/render-tortilla-poster.mjs http://localhost:4321` con Chromium de Playwright instalado. El script admite `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` para usar un Chromium existente. Escribe `src/assets/images/hero/tortilla-poster.webp`. El navegador y su codificador WebP pueden producir diferencias de bytes.

## Ciclo de vida y contrato de pose para GEN-67

- `src/lib/model-view.ts` toma posesión de un canvas con contexto WebGL 2. `load(url)` carga un único GLB mediante GLTFLoader y MeshoptDecoder. `resize(width, height)` recibe dimensiones CSS, `render()` presenta la escena y `dispose()` se puede llamar más de una vez. Al disponer, aborta la petición, libera geometrías, materiales, texturas e `ImageBitmap` del GLB, retira el listener y libera el renderizador y su contexto. Si termina una decodificación pendiente después del aborto, libera también el resultado.
- `src/lib/tortilla-scene.ts` centra el modelo en su caja y normaliza su diámetro horizontal máximo a 1 unidad del mundo. El eje vertical es +Y. La pose recibe `yaw` en radianes del grupo y `zoom` como multiplicador de acercamiento de cámara. La cámara perspectiva de 35° mira al origen desde `(0, 0.96 / zoom, 1.65 / zoom)`. Para alinear la salida con otra imagen, usa el rectángulo CSS del canvas, esta cámara y la pose vigente, incluido el giro que se haya acumulado.
- `getTortillaPose(idle, progress)` abre en `yaw = -0.5`, `zoom = 1`. El giro autónomo suma hasta 0,9 radianes durante una ventana activa de 4,5 s. Se frena con el scroll y el tiempo acumulado se retiene al retroceder. Si Barra está lista, la pose converge al encuadre del corte al 70 % del recorrido. Si falla la imagen, el Hero conserva el giro y la elevación de H2.
- ScrollTrigger parte de `top top` y termina al menor valor entre el 46 % de la altura del Hero, el 54 % de la altura del viewport y el límite calculado desde el rectángulo de la figura para que se vea el retrato. Usa scrub de 0,22 s y desplazamiento nativo. GSAP impulsa el único callback de dibujo por fotograma. Fuera de vista o con la pestaña oculta se pausa el dibujo. Acabado el giro, solo se dibuja si cambia el scroll o el encuadre. Cuando la foto cubre el escaparate, el canvas se conserva para poder regresar y deja de dibujar.
- `boulevard-tortilla` inicia la escena y la retira al desconectarse, en `pagehide`, al pedir movimiento reducido o al fallar. La retirada mata el tween y su ScrollTrigger, retira el callback del ticker, desconecta el observador de tamaño y quita los listeners y la capa fotográfica de la sesión. En `pageshow` puede volver a activar la misma variante. La desconexión del elemento quita también el observador de visibilidad y los listeners de página. ScrollTrigger sigue disponible para otras secciones o para el siguiente montaje del Hero.

La calibración, las capturas y las mediciones de H3 están en [Transición Hero → Barra](HERO_BARRA.md).

## Licencias

Three.js 0.187.0 y el MeshoptDecoder incluido usan MIT. GSAP y ScrollTrigger 3.15.1 usan la licencia estándar sin coste para este sitio. Los tipos de Three.js son de desarrollo. Se conservan los avisos legales de los módulos en el build y se distribuye `third-party-notices.txt`. [Licencia estándar de GSAP](https://gsap.com/community/standard-license/)

## Validación de la HOME

Base `45cf35408f3d9f462e8408e01aad76314df6f100`, Node 22.22.3 y npm 10.9.8. La base pasó 2 unitarias y 12 E2E. El proyecto pasó `npm ci`, `npm run typecheck`, `npm run lint`, 6 unitarias en `npm run test:run`, `npm run build` y 30 E2E en Chromium 156 de sistema mediante el wrapper publicado `/workspace/scratch/boulevard-cloud/e2e.sh`, que ejecuta `npm run test:e2e`. La revisión de tipo conserva el aviso previo sobre la deprecación de `tseslint.config`. El Chromium empaquetado para Playwright no estaba instalado en este entorno.

Las pruebas pasan por `/` a 375, 390, 768 y 1440 px, comprueban CTA, teclado, ancho, anclas, `noindex`, un único GLB y ausencia de peticiones a caña y cartel. También cubren retirada del elemento, pérdida y liberación de WebGL, cambio de preferencia, aborto de GLB en vuelo, fallo de red y fallback sin JS. El 404 de `favicon.ico` que pide Chromium ya existe en la HOME base. La prueba distingue ese aviso de los errores de escena y de JavaScript.

| Estado | Escritorio 1440 × 900 | Móvil 390 × 844 |
| --- | --- | --- |
| Antes (GEN-60) | [Captura](review/gen-66/before-desktop.webp) | [Captura](review/gen-66/before-mobile.webp) |
| Hero 3D | [Captura](review/gen-66/after-desktop.webp) | [Captura](review/gen-66/after-mobile.webp) |
| Tras desplazar 185 px | [Captura](review/gen-66/scroll-desktop.webp) | [Captura](review/gen-66/scroll-mobile.webp) |
| WebGL 2 deshabilitado | [Captura](review/gen-66/fallback-desktop.webp) | [Captura](review/gen-66/fallback-mobile.webp) |

[375 × 667](review/gen-66/after-mobile-small.webp) · [Tablet 768 × 1024](review/gen-66/after-tablet.webp)

### Red, fluidez y memoria medidas

En el preview local, Resource Timing registró 210.871 B de JS comprimido para el Hero listo (1.581 B para el bootstrap que también se sirve con movimiento reducido). El póster transfirió 50.498 B de cuerpo. Con el único GLB, el coste medido del Hero fue de 1.329.953 B en móvil y 1.939.297 B en escritorio. Los totales son cuerpos de respuesta y excluyen los recursos que ya cargaba la HOME. Con movimiento reducido no se solicitaron los paquetes de la escena ni el GLB. Sin WebGL 2 se probó solo el módulo de arranque y se conservó el póster.

La comprobación de scroll en escritorio midió 472 px de silueta a `scrollY=100`, 539 px a 320 y 472 px al volver a 100, sobre el mismo canvas. El recorrido usó el scroll nativo. A 375 × 667, el plato y los dos CTA quedan dentro del primer viewport. Las capturas muestran la continuidad entre el encuadre del póster y el encuadre WebGL inicial.

Se tomó una muestra de 2,5 s de intervalos de `requestAnimationFrame` durante el giro y se midió el heap de JS con CDP después de forzar GC en cada estado. El entorno usó Chromium headless con ANGLE/SwiftShader, que renderiza por software. El heap incluye otros componentes de la página y módulos ya importados.

| Perfil | Intervalo mediano / p95 | Muestras | Heap inicial / con 3D / tras liberar |
| --- | ---: | ---: | ---: |
| 1440 × 900 | 233,3 / 516,6 ms | 11 | 0,78 / 4,32 / 4,18 MB |
| 390 × 844 emulado | 100,0 / 200,0 ms | 22 | 0,82 / 4,37 / 4,22 MB |

La muestra por software mostró tirones. Quedan por validar la fluidez en GPU real, Safari/iPhone físico y el consumo de memoria gráfica.
