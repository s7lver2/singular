# Informe de referencias visuales — Singularity / Singular

Generado por la tarea 001 (análisis de referencias). Este documento describe cada referencia **sin necesidad de ver los vídeos**:
composición, color, tipografía, movimiento fotograma a fotograma, técnica probable para recrearlo en web y qué tomar/ignorar para la marca.

## Cómo se generó

- Por cada vídeo `docs/refs/<N>.mp4` se extrajeron 12 fotogramas repartidos uniformemente
  (`fps = 12 / duración`, escalados a 960 px de ancho) en `docs/refs/frames/<N>/f_01.png … f_12.png`
  y una hoja de contactos `docs/refs/frames/<N>/sheet.png` (4×3, celdas de 480 px).
- El fotograma `f_k` corresponde aproximadamente al instante `(k-1) · duración / 12`.
- La web de referencia se capturó en `docs/refs/frames/dotmatrix/` (4 capturas, 1440×900).
- Material extra de apoyo: `docs/refs/frames/535/crop_a…d.png` (recortes a resolución nativa de las 4 variantes de loader)
  y `docs/refs/frames/535/motion.png` (cada variante en 3 instantes: 0,5 s / 1,5 s / 2,5 s).

| Ref | Archivo | Resolución | fps | Duración | Paso entre fotogramas |
|---|---|---|---|---|---|
| 62 | `docs/refs/62.mp4` | 1080×1440 | 30 | 12,21 s | ~1,02 s |
| 364 | `docs/refs/364.mp4` | 1280×852 | 5 | 1,60 s | ~0,13 s |
| 535 | `docs/refs/535.mp4` | 2580×1936 | 60 | 6,03 s | ~0,50 s |
| 557 | `docs/refs/557.mp4` | 1110×624 | 60 | 7,77 s | ~0,65 s |
| 608 | `docs/refs/608.mp4` | 1688×972 | 60 | 21,50 s | ~1,79 s |
| 625 | `docs/refs/625.mp4` | 1200×1200 | 60 | 9,65 s | ~0,80 s |
| 633 | `docs/refs/633.mp4` | 2880×1800 | 60 | 16,66 s | ~1,39 s |
| 648 | `docs/refs/648.mp4` | 1600×1080 | 60 | 16,60 s | ~1,38 s |
| 655 | `docs/refs/655.mp4` | 1600×1200 | 60 | 4,00 s | ~0,33 s |

> Nota: `docs/REF.md` cita `537.mp4`; el archivo real es `557.mp4`. Se tratan como la misma referencia (el slider).

---

## 1. `62.mp4` — Logo formado por construcción geométrica

**Archivo:** `docs/refs/62.mp4` (1080×1440, 30 fps, 12,21 s) → `docs/refs/frames/62/`.

**Qué quiere el usuario:** «quisiera que nuestro logo, el cual todavía no tengo claro, fuera formado de la misma manera que en el video.
Pero el resto ignoralo». Es decir: **solo el método de formación del logo** (construcción con líneas guía → piezas → marca),
no los colores, ni el wordmark, ni el mockup de navegador.

**Qué se ve**

- Fondo negro puro `#000000` durante toda la pieza; no hay degradados ni texturas.
- Líneas guía *hairline* de ~1–2 px (a 1080 px de ancho) en gris claro `#8c8c8c`, con los extremos desvanecidos
  (parecen trazarse desde fuera hacia el centro). Son verticales, horizontales y **diagonales a 45°**.
- Piezas del logo en gris medio `#4b4b4b` (bloques rectangulares con esquinas redondeadas).
- Guías de radio: **círculos discontinuos** (línea de puntos) en las esquinas de cada pieza, que muestran el radio de redondeo.
- Logo final en lila `#d9a9ea`: **4 piezas** — una barra horizontal superior, dos barras verticales (izquierda y derecha)
  y una barra diagonal abajo a la derecha girada 45°. Es una marca abstracta, geométrica, construida por adición de barras.
- Después, 5 iconos de app (cuadrados redondeados) con el glifo calado en negro, en verde `#5ee08a`, blanco `#f4f4f4`,
  azul `#4a5fe0`, lila `#d9a9ea` y rojo `#e8504a`.
- Cierre: mockup de ventana de navegador (contorno hairline blanco, radio grande) con el favicon apilado y el wordmark
  «RaveAi» en sans grotesca de peso medio, tracking cerrado; navegación y píldora de URL en gris tenue.

**Movimiento (secuencia fotograma a fotograma)**

1. `f_01.png` (0 s): solo una cruz central: una vertical y una horizontal que se cruzan en el centro del lienzo.
2. `f_02.png` (~1 s): se añaden más líneas (dos horizontales, dos verticales) y aparece un **cuadrado gris** en la intersección.
3. `f_03.png` (~2 s): la retícula está completa (verticales + horizontales + diagonales a 45°) y ya se ven **4 bloques grises**
   que dibujan el logo: barra superior, dos verticales y la diagonal inferior derecha.
4. `f_04.png` (~3 s): la cámara hace zoom; las piezas crecen y aparecen los primeros **círculos discontinuos** de radio en las esquinas.
5. `f_05.png` (~4 s): las piezas son ya rectángulos redondeados grandes, con círculos punteados en las 4 esquinas y contorno blanco de 1 px.
6. `f_06.png` (~5 s): la pieza diagonal está girada 45° con sus círculos de radio; el resto de guías se va.
7. `f_07.png` (~6 s): **logo final** en lila, sin guías, centrado. Es el momento de «revelado».
8. `f_08.png` (~7 s): baraja de 5 iconos de colores apilados en diagonal (como un mazo), con el glifo calado.
9. `f_09.png` (~8 s): los 5 iconos repartidos por el lienzo, solapándose.
10. `f_10.png` (~9 s): ventana de navegador (contorno hairline) con el favicon apilado en la esquina superior izquierda.
11. `f_11.png` y `f_12.png` (~10–11 s): navegador completo con el wordmark «RaveAi», navegación y URL.

**Duraciones y easing:** la construcción ocupa ~6 s (de `f_01` a `f_07`), el revelado ~1 s, y las aplicaciones de marca ~5 s.
El trazado de líneas parece lineal (se dibujan de fuera hacia dentro); el zoom de cámara entre `f_03` y `f_06` es suave
(ease-out), sin rebotes.

**Técnica probable para recrearlo**

- **SVG** con `stroke-dasharray` / `stroke-dashoffset` para trazar las líneas guía (y un `linearGradient` o `mask` para los extremos desvanecidos).
- Rectángulos `<rect rx>` cuya opacidad/relleno se anima de gris a color final; círculos de radio como `<circle stroke-dasharray>`.
- Animación por línea de tiempo (GSAP o `@keyframes` con `animation-delay` por elemento).
- El logo final puede ser un `<g>` con 4 `<rect>` redondeados; el giro de 45° es un `transform: rotate(45deg)`.
- Alternativa en canvas 2D si se quiere un trazo con más control; WebGL es innecesario.

**Qué tomar y qué ignorar**

- **Tomar:** el método — *el logo se construye a la vista*: retícula, diagonales a 45°, piezas que se añaden, círculos de radio,
  y un único momento de revelado. También el acabado hairline y la proporción geométrica de las piezas.
- **Ignorar:** los colores (lila, verde, azul, rojo), el wordmark «RaveAi», el mockup de navegador y los iconos de app.
  La marca es blanco y negro: las piezas pueden pasar de gris `#4b4b4b` a blanco `#ffffff`.

---

## 2. `364.mp4` — Imagen de marca / estilo general

**Archivo:** `docs/refs/364.mp4` (1280×852, 5 fps, 1,60 s) → `docs/refs/frames/364/`.

**Qué quiere el usuario:** «eso es un poco la imagen de marca y estilo que quiero conseguir». Es la referencia de **estilo global**.

**Qué se ve**

- Blanco y negro de 1 bit: negros `#000000` y blancos `#ffffff`, con grises solo como resultado de **tramas de puntos / dither**.
- Grano fuerte y ruido en toda la imagen; bandas horizontales de *glitch* que desplazan la imagen.
- Micro-tipografía monoespaciada en mayúsculas (≈8–10 px a 1280 px): `SYS`, marcas de tiempo (`22:22:54:48`),
  códigos (`PU.INT,32-30370:108`, `AM,DX:3-03885`, `0:4`, `-RPI-`, `DAT`, `R113`). Va en blanco sobre bandas negras.
- Cruces de registro (`+`) y ejes numéricos (`-24`, `-38`, `-32`, `-30`) como en un instrumento o un plano técnico.
- Bloques de **ASCII denso** (texto monoespaciado blanco sobre negro) que forman figuras, y glifos enormes construidos
  con trama de puntos (halftone).
- Fotografía en B/N de alto contraste: monitor CRT con una mano sobre un teclado, bokeh de luces nocturnas con trama de puntos
  superpuesta, macro de una mano tecleando, dispositivo inclinado con rejilla de miniaturas.

**Movimiento (secuencia fotograma a fotograma)** — el vídeo son 1,6 s con cortes duros entre escenas:

1. `f_01.png` / `f_02.png`: monitor CRT + mano en el teclado, con bandas de glitch y micro-texto (misma toma, leve desplazamiento).
2. `f_03.png`: negro con un **espectro/waveform vertical** blanco (barras que suben y bajan) y columnas de micro-texto a la izquierda.
3. `f_04.png`: pantalla «terminal AI»: columna de ASCII denso a la izquierda + un glifo enorme («7») en trama de puntos a la derecha,
   con eje numérico vertical y cruces.
4. `f_05.png`: la misma escena con zoom: los glifos enormes (un «5» y un «7») hechos de ASCII y de puntos ocupan el lienzo.
5. `f_06.png`: osciloscopio (línea de onda blanca) con un planeta/esfera en semitono y columnas de texto.
6. `f_07.png` / `f_08.png`: bokeh de luces a la izquierda + trama de puntos a la derecha, con una etiqueta `1000` en matriz de puntos.
7. `f_09.png`: macro de una mano sobre un teclado, con un bloque de micro-texto a la izquierda.
8. `f_10.png` / `f_11.png`: la escena de bokeh **enmarcada** en una ventana con borde de semitono, más texto de glitch a los lados.
9. `f_12.png`: dispositivo inclinado con rejilla de miniaturas, columnas de texto a la izquierda y textura rocosa en semitono.

**Duraciones y easing:** cortes cada ~0,15–0,4 s; el movimiento dentro de cada plano es desplazamiento de trama y zoom lento.
No hay easing perceptible: es un montaje rítmico.

**Técnica probable para recrearlo**

- **WebGL / fragment shader**: dither ordenado (matriz de Bayer) o semitono por umbral sobre una textura, más ruido de grano
  y desplazamiento por bandas (glitch) en el shader. Es lo más fiel.
- Alternativa sin WebGL: **canvas 2D** con una imagen pre-procesada (dither) y `globalCompositeOperation` para las bandas.
- ASCII: `<pre>` con `font-family: monospace` para bloques estáticos, o canvas con `fillText` por celda.
- Micro-texto y cruces de registro: HTML/CSS con fuente mono y `position: absolute`.

**Qué tomar y qué ignorar**

- **Tomar:** el blanco y negro radical, el grano, el dither/semitono como textura de imagen, la micro-tipografía mono con datos
  (coordenadas, timestamps), las cruces de registro, el ASCII como textura y la estética de instrumento/terminal.
- **Ignorar:** el contenido fotográfico (manos, CRT, bokeh, dispositivo), el glitch caótico y la densidad de ruido que impide leer.
  La marca es precisa: el ruido debe ser controlado y no competir con el contenido.

---

## 3. `535.mp4` — Loaders (4 variantes)

**Archivo:** `docs/refs/535.mp4` (2580×1936, 60 fps, 6,03 s) → `docs/refs/frames/535/`.

**Qué quiere el usuario:** «mas loaders».

**Qué se ve**

- Lienzo oscuro `#0d0d0d` con **4 variantes en rejilla 2×2**. Cada una lleva un icono circular a la izquierda y dos líneas de texto:
  título **«Agent thinking.»** (blanco, sans de peso medio, ~24 px a 2580 px de ancho) y subtítulo **«State variant N»**
  (gris `#8a8a8a`, ~16 px).
- Los iconos son **monocromos**: líneas de 1–2 px en gris `#3a3a3a` y elementos blancos `#ffffff`.
- Recortes a resolución nativa en `crop_a.png` … `crop_d.png`; comparativa temporal en `motion.png`.

| Variante | Forma | Qué se mueve |
|---|---|---|
| 1 (`crop_a.png`) | Esfera de **bandas horizontales** (como un globo de franjas), con sombreado por banda | Las bandas se desplazan verticalmente y cambian de brillo |
| 2 (`crop_b.png`) | Círculo formado por ~11 **barras verticales** finas (más altas en el centro → máscara circular) | 3 **puntos blancos** que viajan por las barras y se desvanecen |
| 3 (`crop_c.png`) | Círculo formado por **líneas horizontales** finas | **Rectángulos blancos** que se desplazan de izquierda a derecha, escalonados por línea |
| 4 (`crop_d.png`) | Círculo de **barras verticales** | **Rectángulos blancos** que se desplazan verticalmente, escalonados por columna |

**Movimiento**

- En `motion.png` (columnas = 0,5 s / 1,5 s / 2,5 s): la variante 1 pasa de esfera clara con bandas grises → esfera casi negra
  con una única banda blanca abajo → esfera blanca con banda oscura abajo. Las variantes 2–4 muestran los bloques/puntos
  en distintas posiciones y, en el instante central, casi ningún elemento visible (los bloques entran y salen).
- En la hoja `sheet.png` (12 fotogramas, ~0,5 s cada uno) el ciclo completo de cada loader dura ~1,5–2 s.
- Easing aparente: **lineal**, con desvanecido por opacidad; sin rebotes ni escalado.

**Técnica probable para recrearlo**

- **SVG**: líneas (`<line>`) agrupadas con un `clipPath` circular; los bloques blancos son `<rect>` animados con `translate`
  y `opacity`; las barras se generan por código (altura = f(distancia al centro)).
- Alternativa: CSS con `mask-image: radial-gradient(...)` sobre un `display: grid` de barras.
- Animación: `@keyframes` con `animation-delay` escalonado por línea/columna, o GSAP.

**Qué tomar y qué ignorar**

- **Tomar:** el icono de 1–2 px monocromo enmascarado en círculo; los bloques blancos como «datos» que recorren las líneas;
  el texto de estado en dos niveles (título + subtítulo gris); el movimiento lineal y discreto.
- **Ignorar:** el sombreado 3D de la esfera (variante 1) si se busca minimalismo puro, y el tamaño enorme del icono
  (en la marca el loader debe ser pequeño, ~24–40 px).

---

## 4. `557.mp4` — Slider

**Archivo:** `docs/refs/557.mp4` (1110×624, 60 fps, 7,77 s) → `docs/refs/frames/557/`. (`REF.md` lo llama `537.mp4`.)

**Qué quiere el usuario:** «un slider que me gusta bastante».

**Qué se ve**

- Cabecera: **«Checkout page»** a la izquierda (blanco, sans semibold ~20 px) y **«Budget 300 ms»** a la derecha (gris `#8a8a8a`).
- **Pista de barras**: ~60 barras verticales de 2 px en gris `#3a3a3a` (altura base ~14 px). Las barras a la izquierda del
  *thumb* están **coloreadas** y su altura crece cerca del thumb, formando una silueta de ecualizador; a la derecha quedan grises.
- **Badge de valor**: píldora redondeada (fondo `#1a1a1a`, borde del color de estado) con el número grande en el color de estado,
  flotando sobre el thumb.
- **Marcador de presupuesto**: rombo fijo sobre la pista.
- Etiquetas de extremo **«80 ms»** (izquierda) y **«600 ms»** (derecha) en gris; línea de estado inferior
  **«140 ms inside the budget»** (gris, con la cifra en el color de estado).
- Cursor de mano (grab) sobre el thumb.

**Movimiento (secuencia fotograma a fotograma)** — el usuario arrastra el thumb y el estado cambia por umbral:

1. `f_01.png` / `f_02.png`: valor **130**, verde, «70 ms inside the budget».
2. `f_03.png`: valor **160**, verde, «140 ms inside».
3. `f_04.png`: valor **120**, verde, «160 ms inside».
4. `f_05.png`: valor **280**, verde, «20 ms inside» (a punto de cruzar el presupuesto).
5. `f_06.png`: valor **530**, **rojo** `#ef4444`, «230 ms over the budget»; las barras coloreadas son rojas.
6. `f_07.png`: valor **370**, **naranja** `#f97316`, «70 ms over the budget».
7. `f_08.png`: vuelve a **280**, verde, «20 ms inside».
8. `f_09.png`–`f_12.png`: valores **440 / 430 / 440 / 430**, naranja, «140 ms over the budget».

Cada movimiento del thumb dura ~0,6–1 s con ease-out; las barras crecen al acercarse el thumb y el color cambia de forma
instantánea al cruzar el umbral.

**Técnica probable para recrearlo**

- Barras: **SVG** o `div`s en flex, con la altura de cada barra calculada en JS como función de la distancia al thumb
  (p. ej. `h = base + k · max(0, 1 − |x − thumb| / r)`).
- Interacción: `pointerdown/move/up` sobre la pista o un `<input type="range">` estilizado; el badge se posiciona con
  `transform: translateX()`.
- Estado: un único valor numérico del que derivan color, texto y alturas; transiciones CSS para el color.

**Qué tomar y qué ignorar**

- **Tomar:** la pista de **barras/ticks** en lugar de una línea continua; el badge con el valor sobre el thumb; el texto de
  estado en dos niveles; la respuesta del componente al valor (alturas + estado), no solo el desplazamiento del thumb.
- **Ignorar:** el sistema de color verde/naranja/rojo (la marca es B/N: usar blanco/gris y, como mucho, un acento semántico),
  el cursor de mano y la etiqueta «Checkout page» / «Budget».

---

## 5. `608.mp4` — Fondos ASCII

**Archivo:** `docs/refs/608.mp4` (1688×972, 60 fps, 21,50 s) → `docs/refs/frames/608/`.

**Qué quiere el usuario:** «me gusta mucho este recurso de usar ascii para fondos».

**Qué se ve**

- Web personal con **fondo de glifos**: una rejilla de celdas cuadradas (~10 px) donde cada celda es un bloque con un glifo
  dentro (`x`, `#`, `8`, `@`), coloreado según la imagen de origen.
- La imagen son **peces koi** nadando, resueltos en 4–5 tonos: blanco `#f2f2f2`, naranja `#e8572a`, gris `#6b6b6b`,
  gris oscuro `#3a3a3a` y gris claro `#d8d8d8`.
- Dos modos: **oscuro** (`f_01.png`, fondo `#0a0a0a`, glifos claros) y **claro** (`f_07.png`, fondo `#f2f2f0`, glifos grises/naranjas).
- Decoración: anillos de puntos, líneas discontinuas y «bigotes» de los peces hechos con trazos cortos.
- Texto en **monoespaciada de ~11 px**: navegación `pond  projects  gallery  blog  light|dark` arriba al centro, contador
  `10 / 7` arriba a la derecha, versos «in an ocean of gluttony, / cast a fine net», y bloque de bio con negritas
  («**Xin chao, I'm Dao.**», «Software Engineer @ Google…») y enlaces `github / linkedin / x`.

**Movimiento**

- Los peces se desplazan por el lienzo y su máscara de celdas se mueve con ellos; las celdas cambian de glifo y de brillo
  al pasar (los glifos «parpadean»).
- El vídeo recorre la página: de `f_01.png` (modo oscuro, texto abajo a la izquierda) a `f_07.png` (modo claro, texto centrado)
  y de vuelta; hay scroll del texto y cambios de posición de los peces entre fotogramas.
- Ciclo largo (21,5 s): es un fondo ambiente, no una animación de carga.

**Técnica probable para recrearlo**

- **Canvas 2D**: se renderiza la escena de origen (peces) en un canvas offscreen a baja resolución, se muestrea por celda y
  se dibuja cada celda con `fillRect` (fondo del bloque) + `fillText` (glifo). Es lo más simple y da el efecto exacto.
- **WebGL**: textura con un atlas de glifos + shader que elige el glifo según luminancia/máscara; mejor rendimiento con muchas celdas.
- Texto: `<pre>` o HTML con fuente mono para los bloques de texto (no hace falta canvas).

**Qué tomar y qué ignorar**

- **Tomar:** el **glifo como píxel** (la celda es la unidad mínima de imagen), la paleta reducida a 3–4 tonos, la dualidad
  claro/oscuro con el mismo sistema, la micro-tipografía mono y el vacío generoso alrededor del texto.
- **Ignorar:** el naranja como acento (la marca es B/N; como mucho un único acento muy restringido), los peces y la animación
  orgánica. El fondo debe quedar por debajo del contenido, con poco contraste.

---

## 6. `625.mp4` — Autenticación / emparejar teléfono

**Archivo:** `docs/refs/625.mp4` (1200×1200, 60 fps, 9,65 s) → `docs/refs/frames/625/`.

**Qué quiere el usuario:** «se podría usar esto para la autentificacion y conexion al telefono».

**Qué se ve**

- Fondo `#0d0d0d`; etiqueta **«Verification Code»** en sans de peso medio, blanca, ~34 px (a 960 px de ancho).
- **6 cajas cuadradas** (~104 px) con radio generoso (~20 px, tipo *squircle*) y fondo `#262626`; dígitos en gris claro `#e5e5e5`.
- Caret: línea vertical blanca de ~2 px.
- Estados de resultado: las 6 cajas **se funden en una sola píldora**:
  - éxito → píldora verde oscuro `#0f2e1c` con «P A S S E D» en verde `#22c55e`;
  - error → píldora rojo oscuro `#3a1a1a` con «F A I L E D» en rojo `#e05252`.
  - En ambos casos las letras van con *tracking* amplio.

**Movimiento (secuencia fotograma a fotograma)** — dos ciclos completos (éxito y error):

1. `f_01.png`: 6 cajas vacías, sin foco.
2. `f_02.png`: primera caja enfocada con el caret.
3. `f_03.png`: «1 2 3 4» escritos, caret en la quinta caja.
4. `f_04.png`: al completar, las cajas **se fusionan en una píldora** y los caracteres entran en *scramble*: «P 2 S V C G»
   (letras y dígitos mezclados).
5. `f_05.png` / `f_06.png`: píldora verde con «P A S S E D» ya estable.
6. `f_07.png` / `f_08.png`: reinicio: cajas vacías con caret.
7. `f_09.png`: «4 8 2 9 1» + caret.
8. `f_10.png`: fusión en píldora roja con *scramble* «F A 8 R H C» (el «8» en rosa más vivo `#ff6b6b`).
9. `f_11.png` / `f_12.png`: «F A I L E D» estable en rojo.

**Duraciones y easing:** tecleo ~0,3 s por dígito; fusión de cajas + *scramble* ~1 s; el cambio de color es una transición
corta. El *scramble* es discreto (salta de carácter en carácter), no interpolado.

**Técnica probable para recrearlo**

- Inputs OTP: 6 `<input>` (o un único input con `inputmode="numeric"` y `autocomplete="one-time-code"`) y cajas como
  `div`s con `border-radius` y `gap` animados (el gap se cierra y el radio se iguala para fundirlas en píldora).
- *Scramble*: bucle `requestAnimationFrame` que sustituye cada carácter por uno aleatorio de un alfabeto durante N ms antes
  de fijar el final (o librería tipo `scramble-text`).
- Colores de estado con `transition: background-color, color`.

**Qué tomar y qué ignorar**

- **Tomar:** las cajas grandes con radio generoso, el foco con caret fino, la **fusión en píldora** como transición de estado,
  el *scramble* de caracteres y el estado de éxito/error explícito.
- **Ignorar:** el tamaño enorme de las cajas (reducir a ~48–64 px) y el verde/rojo como sistema de color
  (usar blanco/gris y, si hace falta, un único acento semántico).

---

## 7. `633.mp4` — Showcase del producto en la web

**Archivo:** `docs/refs/633.mp4` (2880×1800, 60 fps, 16,66 s) → `docs/refs/frames/633/`.

**Qué quiere el usuario:** «me encantaría tener algo asi en la web que haga showcase al proyecto».

**Qué se ve**

- Fondo crema `#f1efe8` (cálido, mate). Todo el contenido flota sobre él.
- `f_01.png`: cabecera con marca (cuadrado negro redondeado con un punto blanco), «Hello,» y un párrafo en sans de ~14–15 px
  (`#1a1a1a`); debajo, una **ventana de aplicación** blanca con radio ~16 px y sombra suave: barra lateral (Spaces, Threads,
  Calls, canales `#engineering`, `#design`…) y lista de mensajes con avatares, nombres y marcas de tiempo. Botón de micro flotante.
- `f_03.png`: la ventana se ha inclinado en perspectiva y se convierte en una **pila de tarjetas** (capas apiladas con
  desplazamiento en Z), con sombras entre capas y una tarjeta inferior en salmón `#f6cdb8`.
- `f_11.png`: la pila muestra los nombres de las capas (**Multiplayer, Knowledge, Inference, Compute, Governance**) y
  etiquetas tipo `company-wide`, `any AI model`, `works while you sleep`, `access control`, `approvals`, `audit trail`,
  `cost tracking`. La capa inferior (Governance) va en salmón con texto rojo oscuro.
- Alrededor, un **plano de suelo** con etiquetas de integraciones en píldoras con borde fino (`Salesforce`, `Jira`,
  `Postgres`, `Stripe`, `MCP servers`, `Your APIs`…), rotadas en perspectiva; algunas se resaltan con borde rojo oscuro.
- Título **«Integrations»** en gris oscuro, también rotado sobre el plano.
- Bloque de texto: caption en mono (`↑ the app is the top layer. Under it: what your team shares, and every tool it connects.`),
  párrafos en sans, un párrafo atenuado en gris, firma «— Leverage Computer», botón negro **«Open yours →»** con texto mono
  blanco y dos líneas «P.S.» / «P.P.S.» en texto pequeño.

**Movimiento (secuencia fotograma a fotograma)**

1. `f_01.png` / `f_02.png`: la app en plano (2D), con la cabecera de texto encima.
2. `f_03.png`–`f_10.png`: la ventana **se inclina** (~30°) y se descompone en capas apiladas; las capas se separan en Z,
   las etiquetas de integraciones aparecen sobre el plano del suelo y el título «Integrations» entra.
3. `f_11.png` / `f_12.png`: la pila sube y se coloca arriba; entra el bloque de texto con el botón y los «P.S.».

**Duraciones y easing:** 16,6 s en total; el movimiento está **ligado al scroll** (la pila se abre al bajar la página),
con easing suave (ease-in-out) y sin rebotes.

**Técnica probable para recrearlo**

- **CSS 3D**: contenedor con `perspective`, tarjetas con `transform: rotateX() rotateZ() translateZ()` y sombras por capa
  (`box-shadow` o `filter: drop-shadow`). El plano de suelo es un contenedor rotado con las etiquetas dentro.
- Animación ligada al scroll: `animation-timeline: scroll()` / `view()`, o IntersectionObserver + GSAP ScrollTrigger.
- Alternativa más pesada: Three.js (no hace falta para 5 capas).

**Qué tomar y qué ignorar**

- **Tomar:** el producto mostrado como **objeto arquitectónico** (capas apiladas, sombras suaves, plano de suelo con
  etiquetas), la combinación de texto editorial con caption en mono, y la relación scroll → transformación.
- **Ignorar:** el fondo crema y la paleta cálida (la marca es B/N: usar negro/gris y sombras), los avatares y el contenido
  concreto de la app, y el botón negro con flecha si se busca neutralidad.

---

## 8. `648.mp4` — Efecto de modo dictado

**Archivo:** `docs/refs/648.mp4` (1600×1080, 60 fps, 16,60 s) → `docs/refs/frames/648/`.

**Qué quiere el usuario:** «me encanta este4 efecto para cuando el modo dictado está activo».

**Qué se ve**

- Una **píldora de entrada** oscura (`#1a1a1a`, radio completo) con el botón «+» a la izquierda, el botón de micro y una «x»
  a la derecha; el texto cambia entre «Ask me anything…», «Listening…» y «Thinking…» (sans, gris claro).
- En el **borde inferior** de la píldora, una banda de ~14–18 px de alto hecha de **puntos en rejilla (semitono)** cuyo tamaño
  varía, con un degradado de color que recorre cian `#22d3ee`, magenta `#ec4899`, naranja `#f97316`, violeta `#8b5cf6`
  y verde `#22c55e`.
- En algunos fotogramas la píldora aparece **inclinada en perspectiva** (3D), y hay una tarjeta pequeña aparte con
  «Set a timer for ten minutes and…» y una píldora «Agent».

**Movimiento**

- En `f_02.png` («Listening…») la banda de puntos está activa: los puntos se desplazan horizontalmente y su tamaño/densidad
  sigue la amplitud de la voz; el degradado de color se mueve con ellos.
- En `f_08.png` («Thinking…») la banda forma una **onda** más regular (puntos que suben y bajan).
- En la hoja `sheet.png`: `f_01` reposo («Ask me anything…», banda apagada); `f_02`–`f_07` escucha con la banda activa y la
  píldora girando en perspectiva; `f_08`–`f_09` pensamiento; `f_10`–`f_12` vuelta a reposo y transiciones.
- Transiciones de ~0,5 s; el movimiento de los puntos es continuo y lineal.

**Técnica probable para recrearlo**

- **Canvas 2D o WebGL** recortado al borde inferior de la píldora: una rejilla de puntos cuyo radio depende de
  `ruido(x, y, t) · amplitud`, con la amplitud coming de `AnalyserNode` (WebAudio) si hay voz real, o de un generador
  de ruido si es decorativo.
- Alternativa CSS: `radial-gradient` repetido como patrón de puntos + `mask-image` para recortar al borde + animación de
  `background-position`; menos flexible pero suficiente para un efecto estático.

**Qué tomar y qué ignorar**

- **Tomar:** el **borde inferior vivo** de la píldora como único indicador de que el dictado está activo, los puntos en
  rejilla con tamaño variable y la píldora como único elemento de la pantalla.
- **Ignorar:** el arcoíris (la marca es B/N: blanco/gris con un único acento) y la rotación 3D de la píldora.

---

## 9. `655.mp4` — Loaders simples (matriz de puntos)

**Archivo:** `docs/refs/655.mp4` (1600×1200, 60 fps, 4,00 s) → `docs/refs/frames/655/`.

**Qué quiere el usuario:** «unos loaders simples».

**Qué se ve**

- Fondo `#1a1a1a` con una **rejilla de puntos tenue** (`#2a2a2a`, ~24 px de paso) que ocupa todo el lienzo.
- Dos **píldoras negras** (`#000000`, radio completo) apiladas verticalmente, con sombra/resplandor suave.
- Dentro de cada píldora: una **matriz de 7×7 puntos** (puntos de ~5 px, separación ~7 px). Puntos apagados en marrón
  `#4a2c12`, puntos encendidos en ámbar `#ffb020` con halo.
- Texto **«Thinking»** en sans (tipo Inter) de ~64 px con degradado de crema `#ffe9c4` (izquierda) a gris `#8a8a8a` (derecha)
  y un resplandor cálido detrás.

**Movimiento (secuencia fotograma a fotograma)** — `sheet.png`, ~0,33 s por fotograma:

- **Píldora superior (glifos):** la matriz dibuja pictogramas sucesivos: cruz (`f_01`) → anillo (`f_02`) → círculo (`f_03`)
  → marco (`f_04`) → línea horizontal (`f_05`) → diagonal (`f_06`) → círculo (`f_07`) → cuadrado (`f_08`) → cruz (`f_09`)
  → cuadrado (`f_10`) → L (`f_11`) → marco (`f_12`). El cambio es discreto, celda a celda, sin interpolación de forma.
- **Píldora inferior (onda):** una línea de puntos encendidos recorre la matriz (horizontal/diagonal) con estela que se
  apaga; en `f_01.png` se ve una diagonal de puntos encendidos y en `f_05`–`f_08` la onda se desplaza.
- El resplandor del texto late con el loader.

**Técnica probable para recrearlo**

- **CSS puro**: un `display: grid` de 49 `span` con `border-radius: 50%`, `background-color` y `@keyframes` por celda;
  la fase se calcula con `animation-delay` a partir de la posición (fila/columna). Es exactamente lo que hace la web de
  referencia (ver sección 10).
- Alternativa: canvas 2D con 49 círculos (más control si hay que cambiar de pictograma en caliente).
- Texto con degradado: `background: linear-gradient(...)`, `-webkit-background-clip: text`, `color: transparent`.

**Qué tomar y qué ignorar**

- **Tomar:** la **matriz de 7×7 como «carácter»** (el loader es un glifo hecho de puntos), la píldora negra, el texto con
  degradado y el resplandor sutil.
- **Ignorar:** el ámbar/naranja (usar blanco/gris) y el halo, si se busca precisión en lugar de calidez.

---

## 10. https://dotmatrix.zzzzshawn.cloud/ — Web de referencia

**Archivo:** capturas en `docs/refs/frames/dotmatrix/`:
`01-inicio.png` (inicio), `02-grid.png` (rejilla tras scroll), `03-detalle-neon-drift.png` (al hacer clic en una tarjeta:
página de detalle del loader), `04-preset-neon.png` (tras pulsar el preset «Neon»).

**Qué quiere el usuario:** la cita en `REF.md` sin comentario; se entiende como referencia de **sistema de loaders
dot-matrix** y de página de catálogo.

**Qué se ve**

- Fondo `#000000`; texto principal `#fafafa` / `#e4e4e7`; texto secundario `#71717a`.
- Tarjetas de loader: superficie `#0c0c0c`, radio 24 px, cuadradas (248 px), en rejilla de 5 columnas con separación amplia.
- Tipografía: **Geist Pixel Circle** (fuente pixelada de puntos circulares) para el H1 y las etiquetas, con **Geist Mono**
  como fallback; el H1 «Dot matrix loaders for every app.» se compone a 96 px.
- Etiqueta de cada tarjeta: 11 px, centrada, en la parte inferior de la tarjeta.
- Botones de preset: `Theme`, `Mint`, `Sunset`, `Ocean`, `Neon`, `Aurora`, `Fire`, `Prism`.
- 55+ loaders con nombre (`Neon Drift`, `Pulse Ladder`, `Core Spiral`, `Twin Orbit`, `Prism Sweep`, `Flux Columns`,
  `Block Drop`, `Strobe Stack`, `Glyph Pulse`, `CRT Glide`, `Echo Ring`, …).
- Pie: «by shawn.», `@dotmatrix - v1.5.0`, enlaces a documentación y repositorio (open source, MIT).

**Cómo está construido (inspeccionado en el DOM)**

- No hay `<canvas>`: cada loader es un `div.dmx-root` con variables CSS `--dmx-speed`, `--dmx-dot-size`, `--dmx-halo-level`,
  `--dmx-dot-fill`; dentro, un `div.dmx-grid` (`gap: 2px`) con `span.dmx-dot` (5×5 px, `border-radius: 999px`).
- Cada punto lleva variables propias calculadas: `--dmx-row`, `--dmx-col`, `--dmx-x`, `--dmx-y`, `--dmx-angle`,
  `--dmx-radius`, `--dmx-manhattan`, `--dmx-path`, `--dmx-distance`, `--dmx-diagonal-parity`.
- La animación es una clase CSS por loader (p. ej. `dmx-diagonal-alt-sweep`), con duración `1,36 s` y `linear`.
- Colores del tema por defecto: `--color-dot-on: #f4f4f5`, `--color-dot-off: #52525b`, `--color-surface: #0c0c0c`.
  Con el preset **Neon** (`04-preset-neon.png`) los puntos encendidos pasan a verde `#2dd4a7`.

**Movimiento**

- Cada loader es un ciclo corto (1–3 s), lineal, en el que la fase de cada celda depende de su posición en la matriz:
  el patrón «viaja» (barridos diagonales, ondas, anillos, órbitas).
- Las tarjetas no animan nada más; la página es estática salvo los loaders.

**Técnica probable para recrearlo**

- **CSS puro** (grid + custom properties + `@keyframes` con `animation-delay` por celda). No necesita canvas ni WebGL.
- La librería es open source y se instala con `npx shadcn@latest add @dotmatrix/dotm-square-3` (React + TypeScript +
  Tailwind + shadcn).

**Qué tomar y qué ignorar**

- **Tomar:** el **sistema** (matriz de puntos parametrizada: tamaño, velocidad, forma del punto, patrón), la página en negro
  con tarjetas `#0c0c0c`, la tipografía pixel/mono, la etiqueta de 11 px bajo cada tarjeta y la idea de catálogo con nombres.
- **Ignorar:** los presets de color, los halos/resplandores y la proliferación de loaders (elegir 3–4 y mantenerlos consistentes).

---

## 11. `selah.jpg` — Referencia artística

**Archivo:** `docs/refs/selah.jpg` (2047×1265) → imagen fija.

**Qué quiere el usuario:** «otra referencia artística».

**Qué se ve**

- Fondo negro `#0b0b0b` con **grano fino** en toda la superficie.
- **Tres palomas en vuelo** renderizadas en **semitono**: puntos blancos sobre negro cuyo tamaño/densidad sigue el tono
  (de blanco casi sólido en las zonas iluminadas a puntos mínimos en las sombras). Es una imagen fotográfica reducida a
  una trama de puntos, sin grises continuos.
- Wordmark **«Selah®»** centrado, en sans humanista de peso ligero, blanco, con tracking amplio; a la izquierda, una marca
  de 4 estrellas de 4 puntas (destellos).
- Composición muy aireada: las aves ocupan los bordes y el centro queda libre para la marca.

**Movimiento:** ninguno (imagen fija). La referencia es de lenguaje visual, no de animación.

**Técnica probable para recrearlo**

- **Semitono en canvas/WebGL**: para cada celda de una rejilla, radio del punto = f(luminancia de la imagen de origen).
- Alternativa: pre-procesar la imagen con dithering/semitono (ImageMagick, shader offline) y servirla como PNG/JPEG.
- El grano se puede añadir con un `feTurbulence` en SVG o con una textura de ruido en CSS.

**Qué tomar y qué ignorar**

- **Tomar:** el **semitono como lenguaje de imagen** de la marca (blanco y negro, sin grises continuos), el grano fino,
  el wordmark ligero con tracking amplio y el vacío central.
- **Ignorar:** las palomas y la marca de estrellas (la marca no tiene mascota).

---

## Síntesis — rasgos comunes del lenguaje visual buscado

1. **Blanco y negro como base absoluta.** Todas las referencias parten de negro o blanco puro; el color aparece solo como
   acento semántico puntual (éxito/error) y nunca como sistema.
2. **La rejilla como unidad mínima.** Puntos, barras, glifos y celdas: todo se construye sobre una matriz (7×7, celdas de
   10 px, pistas de barras, retículas de construcción).
3. **Hairlines de 1–2 px.** Líneas guía, pistas, contornos y barras de loader son siempre finas; el peso se reserva para
   los elementos activos (bloques blancos, dígitos, texto).
4. **Micro-tipografía mono con datos.** Etiquetas de 11 px, coordenadas, marcas de tiempo, contadores y captions en
   monoespaciada; los títulos en sans neutra de peso medio.
5. **Mucho vacío y un único elemento activo.** Cada pantalla tiene un solo foco; la densidad se concentra en el detalle
   pequeño, no en la composición.
6. **Movimiento lineal, por celdas y sin rebotes.** La fase depende de la posición (distancia, ángulo, fila/columna);
   ciclos de 1–3 s; sin escalados elásticos.
7. **Construcción geométrica visible.** Guías, radios, diagonales a 45° y capas apiladas: la forma se explica a sí misma.
8. **Dither / semitono / grano como textura de imagen.** La imagen nunca es continua: se reduce a puntos, tramas o ASCII.
9. **ASCII y glifos como textura de fondo, no como contenido.** El texto decorativo vive en el fondo, con poco contraste,
   y el contenido real va encima.
10. **Formas redondeadas generosas.** Píldoras, *squircles* y ventanas con radio amplio sobre fondos planos.
11. **Estados explícitos con feedback.** Badges, *scramble*, cambios de color y fusiones de forma comunican el estado de
    forma inequívoca.
12. **Estética de instrumento / terminal.** Precisión técnica (cruces de registro, ejes, coordenadas), no decoración:
    minimalista, expresiva y precisa, en ese orden.
