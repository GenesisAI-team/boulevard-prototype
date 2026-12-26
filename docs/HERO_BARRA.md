# Transición Hero → Barra · GEN-67

## Elección de imagen

Las dos referencias del inventario están autorizadas para el prototipo por la decisión del 26/12/2026. La imagen principal (`boulevard-barra-dueno-tortilla.avif`, 1600 × 893, 142.581 B) tiene un plato más ancho y una abertura del corte más cercana a la del GLB. En `-02` (1600 × 893, 146.541 B) el plato ocupa menos ancho y el relleno forma una abertura más estrecha, por lo que exige un acercamiento mayor. Se usa la imagen principal, que ya se sirve en Barra, tanto en el revelado como en el plano editorial. La variante queda en el inventario. La descripción de la imagen identifica la acción y el contexto sin atribuir identidad ni procedencia.

[Comparación de las dos referencias y del póster](review/gen-67/sources.webp)

## Implementación

El mismo ScrollTrigger controla el acercamiento y la disolución. La pose acumula el giro inicial y converge gradualmente a un ángulo de cámara más bajo y un giro común antes de mostrar la foto. Se reduce la intensidad de la luz principal durante esa convergencia. La capa fotográfica parte de las coordenadas del plato en la foto y ajusta escala y encuadre al rectángulo del Hero. Una máscara elíptica suaviza la disolución alrededor del plato. Después se abre el encuadre para descubrir el retrato. El límite de scroll termina antes de que el retrato se recorte en escritorio.

El desplazamiento sigue siendo nativo. El retrato decorativo reutiliza la URL de Barra y solo aparece tras decodificarse. Si llega una vez iniciada la aproximación, espera a que el usuario vuelva al inicio del recorrido para evitar un salto de cámara. El póster del Hero y la imagen editorial de Barra siguen disponibles como contenido estático. Con movimiento reducido, sin WebGL 2 o sin JS se ve el póster. Si falla la foto, el Hero conserva el render de tortilla. El montaje y la retirada del Hero gestionan su propio trigger y su propio callback de dibujo. Al recorrer la página hacia atrás se conserva el canvas mientras dura la sesión y se recupera el estado correspondiente a ese punto de scroll.

## Revisión en Chromium 156

Capturas de la HOME compilada en el preview local. En la primera columna, las capturas siguen el orden de lectura: apertura, aproximación, disolución y retrato. En la segunda: disolución al bajar, mismo punto al subir y llegada a Barra. En la tercera: movimiento reducido y WebGL 2 deshabilitado. En la comparación de referencias, la principal está arriba a la izquierda, la variante 02 arriba a la derecha y el póster abajo.

| Perfil | Recorrido | Vuelta y llegada a Barra | Fallback |
| --- | --- | --- | --- |
| Escritorio 1440 × 900 | [Secuencia](review/gen-67/desktop-forward.webp) | [Vuelta](review/gen-67/desktop-reverse.webp) | [Estático](review/gen-67/desktop-fallback.webp) |
| Móvil emulado 390 × 844 | [Secuencia](review/gen-67/mobile-forward.webp) | [Vuelta](review/gen-67/mobile-reverse.webp) | [Estático](review/gen-67/mobile-fallback.webp) |

En escritorio, la opacidad durante la mezcla fue 0,51768 a `scrollY=230` al bajar y al subir. En móvil fue 0,539818 a `scrollY=356` en ambos sentidos. La comparación de píxeles de las capturas de ida y vuelta dio cero diferencias en los dos perfiles. Se percibe continuidad en el centro y el borde del plato. En la disolución se distinguen la geometría del relleno y el brillo de ambos planos, y el retrato puede aparecer a la vez en el marco del Hero y en Barra. El acabado del raccord queda sujeto a revisión visual humana antes de considerar otra producción de medios.

Resource Timing registró un cuerpo de respuesta para el AVIF principal (142.581 B), el póster (50.498 B) y un GLB por perfil (1.677.928 B escritorio, 1.068.584 B móvil). El módulo del reproductor pesó 1.647 B codificados en el build final. No se descargó la variante 02 ni un vídeo. El AVIF del revelado se comparte con la imagen editorial.

Muestra local de 2,7 s de scroll durante el acercamiento y la disolución, con ANGLE/SwiftShader (software), sin emular una red móvil. Los datos corresponden a una pasada por perfil.

| Perfil | Intervalo entre frames, mediana / p95 | Muestras | LCP observado | CLS observado |
| --- | ---: | ---: | ---: | ---: |
| 1440 × 900 | 200,0 / 233,3 ms | 15 | 412 ms | 0,038 |
| 390 × 844, DPR 2,75 | 99,9 / 100,1 ms | 31 | 5.440 ms | 0 |

SwiftShader mostró tirones y el LCP de la muestra móvil superó el objetivo del brief. Quedan pendientes las métricas de campo, INP y la fluidez en GPU física, Safari e iPhone.

## Comprobaciones automatizadas

Base `b8cb3fb13d0843aa531bde3dc8689e5c710726ff`, Node 22.22.3 y npm 10.9.8. Pasaron `npm ci`, `typecheck`, `lint`, `test:run`, `test:e2e` y `build`. TSR 100 % (11 unitarias y 46 E2E, sin omisiones). El wrapper publicado de Cloud ejecutó Playwright con Chromium 156 de sistema. Se conserva el hint de deprecación de `tseslint.config` en la base.

E2E cubre reversión, resize, CTA, primer Tab, entrada directa a Barra sin carga de escena, fallback de foto y de GLB, pérdida de WebGL 2, movimiento reducido, navegación sin JS, decodificación tardía y un ScrollTrigger independiente que arranca después de retirar el Hero y sigue operativo en su siguiente ciclo.
