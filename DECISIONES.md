# Singular — decisiones (ronda 1)

Fuente: respuestas a `PREGUNTAS.md` (2026-12-15). "Config." = configurable; el valor por defecto se decide en la ronda 2.

## Producto
- Sustituye a Claudussy por completo. Hereda el concepto de la oficina, no el proxy como producto.
- Primer producto de **Singularity** (la compañía). Open source, completamente gratis, local-first, sin plazo.
- Para mí y para desarrolladores que quieren orquestar agentes de forma sencilla y barata. Vale para cualquier trabajo.
- Propuesta de valor: agentes de cualquier proveedor con una API key o un inicio de sesión, cada uno en un entorno
  controlado. Lo diferencial son el aislamiento y unos contenedores adaptados a cada modelo, más una app móvil, la
  compatibilidad y el diseño.
- Éxito: usarlo a diario y que resulte cómodo y útil.
- Funciona sin conexión con modelos locales. Seguridad frente a comodidad: config.
- Idiomas: es, en, de. Identidad visual totalmente nueva (fase de diseño propia).

## Jefe
- Hay un jefe por chat. Lo eliges al empezar y puedes cambiarlo durante el chat. Siempre tiene un modelo de respaldo.
- Vive en la oficina y puede entrar en cualquier sala.
- Por defecto no trabaja él mismo. Un parámetro tipo "temperatura" regula cuánto hace por su cuenta.
- Archivos: `BOSS.md` (personalidad) y `BUSINESS.md` (el proyecto).
- **Modos de trabajo** (copian los modos de permisos de Claude Code) que gobiernan: contratar, aprobar planes, gasto,
  trabajo desatendido y aplicar cambios.
- Puede **mandar a casa** a los fijos y **despedir** a los temporales.
- Conflictos entre empleados: mini-merge coordinado por el jefe.
- Compactación manual y automática, a nivel global o por empleado.

## Empleados
- **Fijos**: `soul` (formato tipo AGENTS.md), modelo + respaldo, herramientas, sala por defecto, permisos,
  presupuesto, avatar y puesto.
  - No tienen memoria persistente, pero al terminar dejan documentación "estilo Hermes" en la Biblioteca. Todos pueden
    leerla (salvo que se desactive) y solo su autor la edita. Todos aprenden de ella.
  - Hacen mitosis: un fijo puede tener varias instancias a la vez. Subdividir proyectos de forma masiva es un objetivo.
  - Se pueden compartir y exportar como archivo; no hay catálogo oficial. Los agentes de Claude Code se pueden importar
    como empleados.
  - Tienen ficha de rendimiento. Sin horario.
  - El modelo se fija por empleado, sin enrutado dinámico. Se recomiendan al menos 2 fijos.
- **Desechables**: el jefe les escribe el prompt.
  - Al terminar se conserva solo su log. No ascienden a fijos y no tienen timeout (el jefe los mata).
  - El usuario fija los límites. Pueden crear otros desechables (recursividad) si se activa, y también pueden
    crearlos los fijos.
  - Su modelo y el enrutado inteligente heredado de Claudussy son config. En la oficina usan avatares genéricos
    elegibles. Se les puede hablar directamente.

## Comunicación
- **Chat**: un chat por proyecto, con hilos (como Claude Code), y varios proyectos a la vez.
  - Responde el jefe. `@nombre` le indica a quién te refieres; un ajuste hace que el mensaje vaya directo al empleado.
    `/say` habla con un empleado concreto.
  - Adjuntos de todo tipo: archivos, carpetas, audio, código, URLs, diffs...
  - Voz con backend configurable y opciones locales.
- **Preguntas de los empleados**: llegan como notificación, pueden saltarse al jefe y **bloquean** el trabajo de ese
  empleado hasta que respondes.
- **Log de agentes** aparte del chat: conversaciones entre agentes con su cadena de pensamiento y filtros por texto y
  por empleado.
- **Quién habla con quién**: todos hablan con el jefe; entre ellos, solo si están en el mismo contenedor.
- **Reuniones**: dudas, decisiones del proyecto y decisiones importantes. Puedes entrar. Formato config.
- Puedes interrumpir y redirigir a cualquier empleado. El historial se puede buscar. No hay integraciones externas:
  solo la app móvil propia.

## Edificio y salas
- El **edificio es el proyecto**. Cada sala es un contenedor persistente que se puede crear, destruir y reformar.
- Tipos de sala: reuniones, taller, laboratorio, navegador, archivos, programación, hackers, oficina normal y
  **Biblioteca** (logs, documentación, skills y docs de los empleados, que la consultan cuando necesitan información).
- Varios empleados por sala. Cambiar de sala requiere permiso. Las salas tienen snapshots y límites de recursos.
- No hay imágenes de sala: cada sala se representa en 3D generado por código y con su propia decoración.
- **Aislamiento**: red, FS, credenciales, dominios, GPU, paquetes, acceso a todo el código o a parte de él...
  configurables al milímetro.
- **Runtime**: ligero como Docker, sin instalar programas de terceros si es posible. Windows y Linux. Solo Linux dentro
  de las salas. Sin salas remotas por ahora.
  - Imágenes base mantenidas por nosotros, más imágenes custom.
  - Arranque en 1–5 s, con un pool de salas precalentadas.

## Ergonomía para modelos
- Igual que Claude Code está hecho para Claude, Singular se adapta a cada modelo. Hay presets de herramientas por
  modelo.
- Las salidas se truncan y **guían**: si un archivo es enorme, la herramienta sugiere buscar en él.
- Mapa de sala configurable. Navegación por refs de texto, por visión o por ambas: el agente elige.
- Tool-calling en texto para modelos sin tool-calling nativo, como experimento dentro de Ajustes → Experimentos.
- Las llamadas mal formadas se corrigen solas. Hay guardarraíles por modelo, un capataz (config) y detección de bucles
  con escalado.
- Modelos objetivo: Nemotron 3.5 Super 120B, Kimi K3.1 Pro, MiniMax M4, DeepSeek, Qwen, Claude, ChatGPT, Gemini y
  Solar. Benchmarks públicos, no propios.

## Observación
- Mapa 3D animado de la oficina y escritorios en vivo por VNC o WebRTC, con buena calidad y un cursor por agente, cada
  uno de un color.
- Puedes tomar el control del escritorio, ver un mosaico de salas, abrir una terminal en vivo y ver el pensamiento
  sincronizado con las acciones.
- Grabación: config. Alertas visuales. También desde el móvil.

## Entregables
- El empleado llama a `deliver(paths)` y el resultado llega a **mi bandeja** para revisarlo; aplicarlo solo depende
  del modo.
- El jefe puede usar `fetch` y `exec` en cualquier sala.
- Verifican el propio agente, el jefe u otro agente de la sala. Versionado, tamaños y qué hacer con un fallo: config.

## Superficie
- **App**: Tauri (webview). Un daemon y varios clientes. Sin integración con IDEs. ~~Sin CLI/TUI~~: revocado el
  2026-12-18, habrá CLI (ver «CLI» al final).
  - Paleta de comandos, atajos y slash commands.
  - Varias vistas, con la oficina como parte de la interfaz.
- **Navegador**: tanto para mí como para los agentes, con el mismo enfoque que el navegador de Claude.
  - Preview de dev servers.
  - Usar mis cookies requiere permiso (config).
  - Reglas para acciones sensibles.
- **Pizarra**: lista de tareas y canvas, compartida y activada por defecto.
- **Documentos**: todos los formatos son prioritarios. Editor colaborativo, artefactos, diagramas y comentarios.
- **Oficina**: 3D en WebGL, viva, con mucha más animación que en Claudussy. Arrastrar un empleado a una sala lo asigna.
- **Móvil**: control remoto de la app de escritorio.
  - Chat reducido, oficina en vivo, aprobaciones, lanzar tareas, límites de uso y notificaciones.
  - Sin navegador ni pizarra.
  - Conexión por WireGuard o red local; emparejamiento por QR; varios dispositivos a la vez.
  - Se elige la tecnología más fácil que dé animaciones fluidas.

## Modelos y herramientas
- **Proveedores**: los de la v1 más otros menos conocidos pero usados, y sobre todo **muchos servicios a los que se
  entra iniciando sesión**. Siempre hay opción de API key y de login.
- Sin prioridad a lo gratuito: lo decide el usuario. Detección automática de modelos. Ficha por modelo.
- Fallback: config. Para modelos sin visión, fallback a texto.
- Embeddings y búsqueda locales, con alternativas gratuitas y de pago.
- **Extensiones**:
  - MCP (propio y externo), skills, plugins, hooks y API/SDK.
  - Herramientas por sala definidas en un manifiesto.
  - Sin marketplace.
  - Integración con git, GitHub y GitLab.

## Flujo, memoria y costes
- Tablero de tareas, DAG de dependencias, tareas programadas y disparadores (todo config).
- Varios proyectos a la vez.
- Los modos copian los de Claude Code.
- Plantillas de flujo personalizables.
- Puntos de control y reanudar tareas: config.
- La Biblioteca hace de memoria de la empresa. Puede consultar otras bibliotecas (config). RAG.
- Los modelos deciden qué se documenta. Hay memoria privada y memoria compartida.
- Presupuestos totalmente configurables, vista de contabilidad y límite de tiempo (config).
- Sin estimación previa de coste y sin contar recursos locales.

## Seguridad
- Permisos con el mayor detalle posible. Auditoría.
- Detección de prompt injection configurable. Política por proveedor.
- Secretos cifrados con algoritmos postcuánticos.
- Un solo usuario.

## Datos
- **Configuración**: TOML. Todo en una carpeta versionable que funciona como "empresa como código", y se puede
  exportar e importar.
- **Base de datos**: SQLite.
- **Calidad**:
  - Evaluación automática, más refuerzo manual opcional (mío o del jefe).
  - Revisor: config.
  - Trazas.

## Distribución
- Web con la **app completa** dentro y un enlace a GitHub. Sin comunidad por ahora.

## Aprobadas de PROPUESTAS.md (2026-12-15)
- **P76 Paquetería** aprobada (`deliver` / `send` / `fetch` / `exec` / `publish`, `/work` `/inbox` `/out` `/library`,
  manifiesto por hash, bandeja). Representación: **oficina de paquetes** en el edificio; cada sala tiene un buzón/tolva
  donde caen y desde donde se envían los paquetes; en la estación, un **empleado de paquetería** (mascota puramente
  decorativa, no es un agente) los reparte.
- **P81 Runtime** aprobado: propio sobre libcontainer (Linux) + distro WSL2 propia (Windows), proxy de egreso con
  inyección de secretos, WebRTC + cursores pintados por el cliente, backend Docker/Podman opcional.
- **P214 Evidencia** aprobada: comandos registrados por la sala, re-ejecución limpia, revisor de otra familia,
  criterios previos, puntuación de fiabilidad.
- **P220 Login** aprobado: login vía CLI oficial como subproceso, nunca reutilizar tokens; OAuth directo solo si es
  público para terceros; indicador de riesgo. Añadido: **Hermes Agent como CLI por debajo** (y otros agentes CLI
  similares) como forma de usar sus proveedores y logins.
- **P221** sustituida por `ROADMAP.md`.

## Ronda 2 (2026-12-15)
**Modos (B):** mismos nombres que Claude Code (default, acceptEdits, plan, auto/bypass); qué permite cada uno es
configurable a medida (defaults por discutir); el modo va **por proyecto**.

**Defaults (C):** desechables → un modelo barato fijo · recursividad apagada · temperatura del jefe en posiciones ·
revisor desactivado · grabación desactivada · presupuesto ninguno · fallback de modelo **pregunta** · detección de
prompt injection **activada**.

**Edificio (D):** de serie: oficina del jefe + oficinas normales (mesas de los empleados que no están en ningún
contenedor) · planta única ampliable · sala hackers = pentesting/seguridad · **taller eliminado**: programación (programar)
y laboratorio (testear) · reformar cambia contenedor y decoración (ambas config.) · capacidad máxima por sala · plantillas
de edificio sí · el jefe **no** crea/reforma salas por su cuenta.

**Oficina 3D (E):** vóxel, mucho más grande y detallada · cámara mixta · sin sonido · coger y soltar empleados en
cualquier parte del edificio; clic muestra su info · el jefe lleva un cosmético (corona que levita) ·
"vida" = interacciones con significado: p. ej. mitosis visible cuando el jefe pide 2 del mismo tipo y los de alrededor
aplauden; choques: si es el jefe se disculpan mucho, si es otro empleado, menos.

**Contenedores (F):** runtime propio aprobado · macOS fuera · distro configurable, Debian por defecto · imagen básica =
coreutils, git, python, node, ripgrep + lo que necesiten los agentes · código montado o dentro: config. · snapshot
automático antes de acciones destructivas.

**App (G):** el chat muestra solo al jefe; abajo, una barra desplegable con el pensamiento de todos los empleados en
tiempo real · notificaciones nativas (config.) · ventana única con paneles arrastrables a ventanas aparte · pantalla de
**Inicio**: gráfico tipo contribuciones de GitHub con tokens por día, proyectos recientes, novedades · onboarding con
entrevista del jefe: config.

**Biblioteca (H):** cuándo documentar: config. · por proyecto + global (config.) · Markdown en git + índice vectorial
en SQLite.

**Login (I):** CLI oficial como subproceso aceptado; lista amplia de servicios con login.

## Repo y forma de construir
- Repo nuevo `E:\singular`. No hay que cerrar nada de Claudussy antes.
- **Construcción con subagentes Hermes** (MiniMax M4, Nemotron 3.5 Super, Solar) en lugar de Sonnet, con planes,
  instrucciones detalladas y control de calidad. Si fallan, se pregunta al usuario. Skill: `hermes-crew`.

## CLI (2026-12-18)
- Revoca «Sin CLI/TUI» de Superficie: **Singular tendrá un CLI**, otro cliente más del daemon, junto al escritorio,
  el móvil y la web.
- **Forma**: TUI + comandos, como Claude Code. `singular` a secas abre la TUI para hablar con el jefe; los subcomandos
  sueltos sirven para scripts.
- **Alcance completo e independiente**: funciona sin la app de escritorio, de principio a fin.
- **Daemon, en dos modos**: `singular` se conecta al daemon si está corriendo y, si no, lo arranca en segundo plano
  (comparte daemon y datos con el escritorio). `singular serve` lo corre headless en un servidor.
- **Lo visual**: terminal de sala en vivo dentro del CLI (entrar y tomar el control, como `tmux attach`). Lo que no
  cabe en texto (escritorio en vivo, oficina 3D, pizarra, documentos) se abre en el navegador con un enlace local.
- **Configuración completa**: proveedores, empleados, salas y ajustes por subcomandos y por los TOML de la «empresa
  como código». La TUI añade asistentes para el alta y el emparejamiento del móvil (QR en la terminal).
- **Estética**: basada en Claude Code, adaptada al lenguaje de diseño de Singular. Tres direcciones en
  `docs/design/cli.md`.
- **Lenguaje**: Rust, en el mismo workspace que el daemon.
- **Roadmap**: diseño en F0 (0.11) y fase de construcción propia (F13).
