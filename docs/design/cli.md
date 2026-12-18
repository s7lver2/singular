# CLI de Singular · diseño (fase 0.11)

Estado: alcance decidido (2026-12-18), dirección visual pendiente de elegir. Decisiones en `DECISIONES.md` § CLI.

## Qué es
`singular`: TUI + comandos en Rust, otro cliente del daemon. Funciona sin la app de escritorio, de principio a fin.

- `singular` abre la TUI en el proyecto de la carpeta actual: chat con el jefe, hilos, modos, slash commands.
- Hay subcomandos para scripts (`singular status`, `singular rooms ls`, `singular employee add`…). La lista cerrada sale
  en 0.11.
- Gestión del daemon: si no está corriendo, lo arranca en segundo plano. `singular serve` lo corre headless.
- Salas: la terminal de una sala se ve en vivo y se toma el control, como `tmux attach`.
- Lo visual (escritorio en vivo, oficina 3D, pizarra, documentos) se abre en el navegador con un enlace local.
- Configuración completa por subcomandos y TOML, con asistentes de alta y QR del móvil en la terminal.

## Constantes de las tres direcciones
- La base es Claude Code: transcript con scroll, compositor abajo, línea de estado, `/` para comandos, `@` para menciones,
  Shift+Tab para cambiar de modo.
- Blanco y negro puro. Los estados se expresan con glifo, patrón y movimiento, nunca con color. Si la terminal lo
  permite, se usa negrita o tenue.
- Martian Mono como fuente recomendada para la terminal. Hairlines con caracteres de caja (`─ │ ┌ ┼`).
- Lo que bloquea sube: las preguntas, aprobaciones y entregas interrumpen arriba del compositor.
- Respeta `NO_COLOR`, terminales sin Unicode (modo ASCII) y la reducción de movimiento.

## Direcciones

### A · Plano
Claude Code casi tal cual, con la marca solo en los detalles.
- Una columna: transcript del jefe y compositor enmarcado con hairline.
- En la línea de estado, el equipo como fila de glifos de estado: `● trabaja ◐ piensa ○ libre ▲ bloqueado`.
- Spinners de matriz de puntos en braille (refs 655 y 535).
- El pensamiento de los empleados va en una franja plegable sobre el compositor, como la barra del escritorio.
- Riesgo: que no se distinga de Claude Code. Ventaja: cero curva de aprendizaje.

### B · Instrumento
Lo de la ref 364 llevado a la terminal: un panel de instrumentos técnico.
- Cabecera con micro-texto en mayúsculas mono: proyecto, modo, modelo del jefe, tokens, coste y hora; marcas de
  registro `┼` en las esquinas.
- Lateral derecho plegable con salas y empleados en columnas.
- Arranque con el símbolo construido a la vista en braille (método de la ref 62).
- Vacíos y esperas con textura ASCII o dither (ref 608).
- Riesgo: demasiada información a la vez. Ventaja: es la que más se parece a Singular.

### C · tmux de la empresa
Sigue el camino de las salas tipo tmux de 0.7: la TUI es un multiplexor.
- Panel principal: el jefe. Con un prefijo se parte la pantalla y se abren paneles con la terminal en vivo de cualquier
  sala o el log de un empleado.
- La barra inferior estilo tmux lista las salas como ventanas, con su estado en glifos.
- Tomar el control de una sala ocurre en su panel, sin salir del chat.
- Riesgo: se aleja de Claude Code y cuesta más aprenderla. Ventaja: la más potente para vigilar mucho trabajo a la vez.

## Siguiente
Elegir una dirección (o mezclar) → mockup de la TUI (HTML que simula la terminal, en `docs/mockups/cli.html`) → lista de
comandos → fases de F13.
