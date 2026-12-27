# Transición Hero → Barra · GEN-67

## Elección de imagen

Las dos referencias del inventario están autorizadas para el prototipo por la decisión del 26/12/2026. El revelado usa la imagen principal ya servida en Barra (`boulevard-barra-dueno-tortilla.avif`, 1600 × 893, 142.581 B). En ella el plato abarca aproximadamente el 26 % del ancho. La variante `-02` (1600 × 893, 146.541 B) muestra un plato más ancho, cerca del 33 %, y permanece en el inventario. La descripción de la imagen identifica la acción y el contexto sin atribuir identidad ni procedencia.

[Comparación de las dos referencias y del póster](review/gen-67/sources.webp)

## Implementación

El mismo ScrollTrigger controla el acercamiento y la disolución. La pose acumula el giro inicial y converge gradualmente a un ángulo de cámara más bajo y un giro común antes de mostrar la foto. Al llegar a la mezcla se fijan el ángulo, el giro y la escala. La luz principal baja de intensidad y adopta un tono más neutro. La capa fotográfica usa un recorte CSS centrado en el plato y una máscara elíptica fija. El Hero entrega el primer plano de la tortilla y Barra muestra la fotografía completa. El límite de scroll deja visible el plato cuando termina la mezcla en escritorio.

El desplazamiento sigue siendo nativo. El retrato decorativo reutiliza la URL de Barra y solo aparece tras decodificarse. Si llega una vez iniciada la aproximación, espera a que el usuario vuelva al inicio del recorrido para evitar un salto de cámara. El póster del Hero y la imagen editorial de Barra siguen disponibles como contenido estático. Con movimiento reducido, sin WebGL 2 o sin JS se ve el póster. Si falla la foto, el Hero conserva el render de tortilla. El montaje y la retirada del Hero gestionan su propio trigger y su propio callback de dibujo. Al recorrer la página hacia atrás se conserva el canvas mientras dura la sesión y se recupera el estado correspondiente a ese punto de scroll.

## Primera revisión en Chromium 156 · fd7f312

Capturas de la HOME compilada en el preview local. En la primera columna, las capturas siguen el orden de lectura: apertura, aproximación, disolución y retrato. En la segunda: disolución al bajar, mismo punto al subir y llegada a Barra. En la tercera: movimiento reducido y WebGL 2 deshabilitado. En la comparación de referencias, la variante 02 está arriba a la izquierda, la principal arriba a la derecha y el póster abajo.

| Perfil | Recorrido | Vuelta y llegada a Barra | Fallback |
| --- | --- | --- | --- |
| Escritorio 1440 × 900 | [Secuencia](review/gen-67/desktop-forward.webp) | [Vuelta](review/gen-67/desktop-reverse.webp) | [Estático](review/gen-67/desktop-fallback.webp) |
| Móvil emulado 390 × 844 | [Secuencia](review/gen-67/mobile-forward.webp) | [Vuelta](review/gen-67/mobile-reverse.webp) | [Estático](review/gen-67/mobile-fallback.webp) |

En escritorio, la opacidad durante la mezcla fue 0,51768 a `scrollY=230` al bajar y al subir. En móvil fue 0,539818 a `scrollY=356` en ambos sentidos. La comparación de píxeles de las capturas de ida y vuelta dio cero diferencias en los dos perfiles. Se percibe continuidad en el centro y el borde del plato. En la disolución se distinguen la geometría del relleno y el brillo de ambos planos, y el retrato puede aparecer a la vez en el marco del Hero y en Barra. El acabado del raccord queda sujeto a revisión visual humana antes de considerar otra producción de medios.

Resource Timing registró un cuerpo de respuesta para el AVIF principal (142.581 B), el póster (50.498 B) y un GLB por perfil (1.677.928 B escritorio, 1.068.584 B móvil). El módulo del reproductor pesó 1.647 B codificados en este build. No se descargó la variante 02 ni un vídeo. El AVIF del revelado se comparte con la imagen editorial.

Muestra local de 2,7 s de scroll durante el acercamiento y la disolución, con ANGLE/SwiftShader (software), sin emular una red móvil. Los datos corresponden a una pasada por perfil.

| Perfil | Intervalo entre frames, mediana / p95 | Muestras | LCP observado | CLS observado |
| --- | ---: | ---: | ---: | ---: |
| 1440 × 900 | 200,0 / 233,3 ms | 15 | 412 ms | 0,038 |
| 390 × 844, DPR 2,75 | 99,9 / 100,1 ms | 31 | 5.440 ms | 0 |

SwiftShader mostró tirones y el LCP de la muestra móvil superó el objetivo del brief. Quedan pendientes las métricas de campo, INP y la fluidez en GPU física, Safari e iPhone.

## Comprobaciones automatizadas

Base `b8cb3fb13d0843aa531bde3dc8689e5c710726ff`, Node 22.22.3 y npm 10.9.8. Pasaron `npm ci`, `typecheck`, `lint`, `test:run`, `test:e2e` y `build`. TSR 100 % (11 unitarias y 46 E2E, sin omisiones). El wrapper publicado de Cloud ejecutó Playwright con Chromium 156 de sistema. Se conserva el hint de deprecación de `tseslint.config` en la base.

E2E cubre reversión, resize, CTA, primer Tab, entrada directa a Barra sin carga de escena, fallback de foto y de GLB, pérdida de WebGL 2, movimiento reducido, navegación sin JS, decodificación tardía y un ScrollTrigger independiente que arranca después de retirar el Hero y sigue operativo en su siguiente ciclo.

## Ajuste de la PR nº 9

El ancho del plato en el recorte pasa de aproximadamente el 68 % al 92 % del escaparate al usar las coordenadas del AVIF principal. La escala del 3D ya está fijada al comenzar la mezcla. Eso reduce el doble borde y deja la tortilla centrada al invertir el scroll. Aún se distinguen diferencias entre el relleno y los reflejos. El recorte incluye parte de las manos, el borde del plato y un fragmento de la barbilla. Barra conserva el retrato completo y su texto alternativo.

| Perfil | Capturas en orden de lectura | Opacidad y comparación al invertir |
| --- | --- | --- |
| Escritorio 1440 × 900 | [Aproximación, ida, vuelta y llegada](review/gen-67/desktop-crop-review.webp) | 0,490840 a `scrollY=236`, cero píxeles distintos |
| Móvil emulado 390 × 844 | [Aproximación, ida, vuelta y llegada](review/gen-67/mobile-crop-review.webp) | 0,494185 a `scrollY=366`, cero píxeles distintos |

### LCP móvil comparable

Cinco pasadas por versión, en orden alterno, con un contexto limpio por navegación. Las tres compilaciones se sirvieron desde el mismo servidor estático local, sin compresión HTTP ni emulación de red. Se usó Chromium 156 con ANGLE/SwiftShader, viewport 390 × 844 y DPR 2,75. Cada navegación permaneció siete segundos en la apertura antes de medir el scroll por separado; se registraron los candidatos de `PerformanceObserver`. En las 15 pasadas se montó la escena y se pidió un GLB.

| Build | LCP en apertura, cinco pasadas (ms) | Mediana (ms) | Último candidato tras `scrollTo(0, 428)` (ms) |
| --- | --- | ---: | --- |
| Base `b8cb3fb` | 300, 248, 200, 256, 208 | 248 | 300, 248, 200, 256, 208 |
| PR inicial `fd7f312` | 248, 212, 196, 204, 260 | 212 | 7624, 7576, 7500, 7444, 7664 |
| PR con recorte | 304, 284, 264, 188, 152 | 264 | 304, 284, 264, 188, 152 |

El póster fue el candidato final de apertura en todos los casos. Los rangos se solapan y la mediana del ajuste es 16 ms mayor que la base. En la PR inicial, el scroll programático hizo que el retrato decorativo se convirtiera en el candidato mayor en 5 de 5 pasadas (90.729 px² renderizados frente a 90.698 px² del póster). El recorte evita ese cambio en 5 de 5 pasadas. La espera antes de desplazar explica por qué esos valores diagnósticos tardíos son superiores a los 5.440 ms de la primera captura. Son observaciones durante scroll programático sin interacción, separadas del LCP de apertura. Se mantiene el objetivo del brief de 2.500 ms. Las cifras locales no representan rendimiento en un dispositivo físico.
