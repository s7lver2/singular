# Tarea 001 — Analizar las referencias visuales de la marca

## Objetivo
Extraer fotogramas de los vídeos de referencia, capturar la web de referencia y escribir un informe visual detallado
para que el diseñador (otro agente) entienda cada referencia sin ver los vídeos.

## Contexto
- Repo: `E:\singular`. Lee primero `docs/REF.md` (qué quiere el usuario de cada referencia) y `MARCA.md`.
- Referencias: `docs/refs/*.mp4`, `docs/refs/selah.jpg`, y la web https://dotmatrix.zzzzshawn.cloud/
- OJO: `REF.md` cita `537.mp4` pero el archivo real es `557.mp4` (el slider). Trátalos como el mismo.
- `ffmpeg` y `ffprobe` están en el PATH.

## Archivos que puedes crear
- Solo dentro de `docs/refs/frames/` y el archivo `docs/refs/INFORME.md`, y el informe `.crew/reports/001.md`.
- No modifiques ni borres ningún otro archivo. No hagas commits. No instales nada.

## Pasos
1. Para cada vídeo `docs/refs/<N>.mp4`:
   a. Crea `docs/refs/frames/<N>/`.
   b. Extrae fotogramas repartidos por toda la duración (unos 12; usa `ffprobe` para la duración):
      `ffmpeg -v error -i docs/refs/<N>.mp4 -vf "fps=12/<duracion>,scale=960:-1" docs/refs/frames/<N>/f_%02d.png`
   c. Crea una hoja de contactos:
      `ffmpeg -v error -i docs/refs/<N>.mp4 -vf "fps=12/<duracion>,scale=480:-1,tile=4x3" -frames:v 1 docs/refs/frames/<N>/sheet.png`
   d. Mira los fotogramas (abre las imágenes) y describe lo que pasa.
2. Abre https://dotmatrix.zzzzshawn.cloud/ con el navegador, haz 2–4 capturas (inicio y al hacer scroll/interactuar)
   y guárdalas en `docs/refs/frames/dotmatrix/`. Si no puedes, dilo en el informe.
3. Mira `docs/refs/selah.jpg`.
4. Escribe `docs/refs/INFORME.md` con una sección por referencia:
   - **Archivo** y lo que el usuario quiere de ella (de `REF.md`).
   - **Qué se ve**: composición, fondo, colores (hex aproximados), tipografía (serif/sans/mono, peso, tamaño relativo),
     grosor de líneas, densidad.
   - **Movimiento**: qué se anima, cómo, duración, easing aparente, secuencia paso a paso con referencia a los
     fotogramas (`f_03.png`...).
   - **Técnica probable para recrearlo** en web (CSS, canvas 2D, WebGL/shaders, SVG, ASCII en `<pre>`, partículas...).
   - **Qué tomar y qué ignorar** para la marca (B/N, minimalista, arquitectónica, precisa).
   Al final: **Síntesis** — 8–12 rasgos comunes que definen el lenguaje visual buscado.
5. Escribe `.crew/reports/001.md`: archivos creados, comandos ejecutados con su salida si hubo error, y dudas.

## Criterios de aceptación
- Existe `docs/refs/frames/<N>/sheet.png` para los 9 vídeos (62, 364, 535, 557, 608, 625, 633, 648, 655).
- `docs/refs/INFORME.md` tiene 11 secciones (9 vídeos + dotmatrix + selah) + Síntesis, y cita fotogramas concretos.
- Ningún archivo fuera de los permitidos ha cambiado (`git status` solo muestra los nuevos).
