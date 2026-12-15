# Singular — interrogatorio

Responde en línea (debajo de cada pregunta, o `P37: …` en el chat). Puedes saltarte las que no sepas: las marcadas
con **★** son las que bloquean el diseño. Donde pongo `→` es mi propuesta por defecto; si te vale, basta con "ok".

---

## 1. Visión y alcance

1. ★ ¿Singular **sustituye** a Claudussy, lo **absorbe** como módulo, o conviven como productos distintos?
   → absorberlo: el proxy pasa a ser la capa de modelos de Singular.
2. ★ ¿Para quién es? ¿Solo tú, devs como los de Claudussy, equipos pequeños, no-programadores?
3. ¿Es solo para programar o para cualquier trabajo (investigar, escribir, diseñar, operar webs, hojas de cálculo)?
4. ¿Qué tarea concreta quieres poder hacer con Singular el día 1 que hoy no puedas hacer con Claude Code?
5. ¿Cuál es la "demo de 30 segundos" que enseñarías para vender la idea?
6. ¿Qué tres cosas haría mal un competidor (OpenHands, Devin, CrewAI, AutoGen, Manus, Claude Code + subagentes) que Singular hace bien?
7. ¿Por qué "Singular"? ¿Es el nombre definitivo? ¿Tiene significado (singularidad, una sola empresa)?
8. ¿Open source, freemium, de pago, SaaS? ¿Misma licencia MIT que Claudussy?
9. ¿Local-first (todo en tu máquina) o puede haber parte en la nube (salas remotas, sincronización)?
10. ¿Qué significa "éxito" a 3 meses? ¿Y a un año?
11. ¿Cuánto tiempo y cuántas personas vais a meterle?
12. ¿Hay alguna cosa que explícitamente **no** quieras que haga (no-objetivos)?
13. ¿La metáfora de "empresa" es solo visual o define la arquitectura (departamentos, jerarquía, nóminas = presupuestos)?
14. ¿Debe funcionar sin conexión con modelos locales (Ollama, LM Studio, llama.cpp)?
15. ¿Seguridad primero (todo en contenedores siempre) o comodidad primero (puede tocar tu máquina si le dejas)?

## 2. El jefe

16. ★ ¿El jefe es **un modelo fijo** (p. ej. Claude Opus) o lo eliges, y puede cambiarse a media conversación?
17. ¿Puede haber varios jefes (uno por proyecto) o siempre uno?
18. ¿El jefe trabaja él mismo (edita archivos, ejecuta) o **solo** planifica y delega?
   → puede hacer cosas pequeñas él mismo; lo grande lo delega.
19. ¿El jefe tiene su propia sala/contenedor o vive "fuera", en el host?
20. ¿El jefe tiene `soul.md` propio (personalidad de empresa)?
21. ¿Cómo decide el jefe a quién asignar: por habilidades declaradas, coste, carga, historial de éxito, tú lo fijas?
22. ¿El jefe puede **contratar** empleados fijos nuevos por su cuenta o solo proponértelo?
23. ¿El jefe puede **despedir** o degradar a un empleado que lo hace mal?
24. ¿Qué pasa si el jefe se queda sin contexto en una tarea larga? ¿Compactación, memoria externa, relevo?
25. ¿El jefe revisa todo lo que entregan los empleados o confía según nivel?
26. ¿Cuánto puede gastar el jefe sin pedirte permiso (dinero, tokens, tiempo)?
27. ¿El jefe te pide aprobación del plan antes de empezar (modo plan) o arranca directamente?
28. ¿El jefe puede trabajar mientras no estás (tareas programadas, nocturnas)?
29. ¿Qué hace el jefe cuando dos empleados entran en conflicto (mismo archivo, opiniones distintas)?
30. ¿Debe haber un "jefe de reserva" si el modelo principal falla o se queda sin cuota?

## 3. Empleados fijos

31. ★ ¿Qué contiene exactamente un empleado fijo? Propuesta: `soul.md`, `memory/`, modelo, herramientas, sala por defecto, permisos, presupuesto, avatar. ¿Algo más/menos?
32. ¿El `soul.md` sigue algún estándar (formato OpenClaw/Hermes, AGENTS.md, frontmatter de subagentes de Claude Code)?
33. ¿Los empleados fijos tienen **memoria persistente** entre tareas? ¿Por proyecto o global?
34. ¿Quién puede editar su memoria: él, el jefe, tú?
35. ¿Pueden aprender (mejorar su soul/skills automáticamente tras un fallo)?
36. ¿Tienen "puesto" (rol: frontend, QA, investigador, diseñador) y eso limita qué se les asigna?
37. ¿Pueden trabajar varios a la vez sobre el mismo proyecto?
38. ¿Un empleado fijo puede estar en **varias tareas a la vez** (instancias) o es una persona = un hilo?
39. ¿Tienen horario, estado (trabajando, descansando, bloqueado) que se refleje en la oficina?
40. ¿Hay un catálogo/tienda de empleados predefinidos que se pueda importar/compartir?
41. ¿Se pueden exportar como archivo (un `.singular-agent`) para compartir?
42. ¿Hereda algo de los agentes de Claudussy (`agents.json`: worker/especialista)? ¿Se mantienen esos dos tipos?
43. ¿Cuántos empleados fijos esperas tener normalmente: 3, 10, 50?
44. ¿Puede un empleado fijo usar un modelo distinto según la tarea o va atado a uno?
45. ¿Tienen métricas visibles (tareas hechas, tasa de éxito, coste acumulado) — una "ficha de rendimiento"?

## 4. Empleados desechables

46. ★ ¿El desechable nace de una plantilla (rol) o el jefe le escribe el prompt desde cero cada vez?
47. ¿Qué se conserva de un desechable al morir: nada, su log, su entregable, un resumen?
48. ¿Límite de desechables simultáneos? ¿Lo fijas tú o se calcula por recursos/presupuesto?
49. ¿Un desechable puede crear a su vez otros desechables (recursividad)? ¿Hasta qué profundidad?
50. ¿Un desechable que lo hizo muy bien puede "ascender" a fijo?
51. ¿Los desechables usan modelos baratos por defecto (Nemotron, Qwen, MiniMax) y los fijos los buenos?
52. ¿Tienen avatar en la oficina o aparecen como algo genérico ("becarios")?
53. ¿Timeout por desechable? ¿Qué pasa al vencer: muere, avisa al jefe, pide prórroga?
54. ¿Se les puede hablar directamente o solo a través del jefe?

## 5. Comunicación y chat

55. ★ Cuando hablas en el chat, ¿responde siempre el jefe, o puedes mencionar (`@ana`) a un empleado y que conteste él?
56. ¿Cómo te "pregunta" un empleado: mensaje en el chat principal, hilo propio, notificación, bandeja de entrada?
57. ¿Un empleado puede preguntarte saltándose al jefe, o el jefe filtra/agrupa las preguntas?
   → el jefe filtra por defecto; un empleado puede escalar si está bloqueado.
58. ¿Las preguntas de empleados **bloquean** su trabajo hasta que respondas o siguen con una suposición?
59. ¿Quieres ver las conversaciones entre agentes (jefe↔empleado, empleado↔empleado)? ¿Todas, resumidas, bajo demanda?
60. ¿Los empleados pueden hablar entre sí directamente o todo pasa por el jefe?
61. ¿Sala de reuniones = chat grupal donde varios agentes debaten? ¿Tú puedes entrar?
62. ¿Formato de las reuniones: debate libre, ronda por turnos, votación, el jefe decide?
63. ¿Un chat por proyecto, por tarea, o uno global con hilos?
64. ¿Mensajes con adjuntos (archivos, capturas de la sala, diffs)?
65. ¿Voz? ¿Hablar con el jefe por voz desde el móvil/escritorio?
66. ¿Los agentes tienen "tono" distinto (personalidades) o todos neutros?
67. ¿Interrumpir: puedes parar a un empleado concreto a mitad de tarea y redirigirlo?
68. ¿Historial buscable de todas las conversaciones?
69. ¿Integración con canales externos (Telegram, Discord, Slack, WhatsApp) como alternativa a la app móvil?

## 6. Salas / contenedores — concepto

70. ★ ¿Sala = contenedor siempre, o una sala puede ser "un espacio lógico" (reuniones) sin contenedor detrás?
71. ★ Tipos de sala que imaginas. Propuesta: **Reuniones** (sin cómputo), **Taller** (shell+código), **Laboratorio** (sin red, pruebas), **Navegador**, **Escritorio**, **Archivo** (documentos). ¿Añades/quitas?
72. ¿Las salas pertenecen a un proyecto, a la empresa o a un empleado?
73. ¿Una sala es persistente (vive entre tareas) o efímera (se crea y destruye por tarea)? ¿Configurable?
74. ¿Varios empleados pueden trabajar en la misma sala a la vez?
75. ¿Un empleado puede moverse de sala durante una tarea (investiga en Navegador, implementa en Taller)?
76. ¿Cómo pasan los archivos de una sala a otra: el jefe hace de mensajero, volumen compartido, "pasillo"?
77. ¿Plantillas de sala (como imágenes) que se instancian, o cada sala se configura a mano?
78. ¿Las salas pueden tener **estado guardado** (snapshot) y volver atrás?
79. ¿Límite de recursos por sala (CPU, RAM, disco, tiempo)?
80. ¿Las salas aparecen como habitaciones en la oficina isométrica?

## 7. Salas — aislamiento y tecnología

81. ★ ¿Qué motor de contenedores: Docker/Podman, microVMs (Firecracker), WSL2, sandbox nativo del SO, o abstracto con varios?
   → Docker/Podman primero, interfaz abstracta para añadir otros.
82. ★ ¿Tiene que funcionar en Windows sin Docker Desktop? (Claudussy es multiplataforma.)
83. ¿Salas remotas (en un servidor tuyo, VPS, cloud) además de locales?
84. Niveles de aislamiento: ¿red (ninguna / lista blanca / total), FS (nada / solo lectura del proyecto / lectura-escritura), credenciales (ninguna / inyectadas)?
85. ¿Lista blanca de dominios por sala? ¿Proxy de salida que registra todo?
86. ¿Las salas pueden ver tu código fuente? ¿Copia, montaje solo-lectura, git clone?
87. ¿Secretos (API keys, tokens) dentro de salas: nunca, inyectados por variable, vía proxy que añade la cabecera?
88. ¿Qué impide que un agente escape del contenedor o haga daño en la red local?
89. ¿Las salas con escritorio son Linux siempre? ¿Necesitas Windows/macOS dentro?
90. ¿Imágenes base mantenidas por vosotros o cualquier imagen de Docker Hub?
91. ¿GPU dentro de salas (para entrenar, render)?
92. ¿Cómo se instalan paquetes: el agente puede `apt install`, o solo lo que tenga la plantilla?
93. ¿Tiempo de arranque aceptable de una sala: <1 s, <5 s, <30 s?
94. ¿Pool de salas precalentadas para que los desechables arranquen al instante?

## 8. Salas — ergonomía para modelos limitados

95. ★ ¿Qué entiendes por "hecho al milímetro para el agente"? ¿Herramientas simplificadas, menos opciones, salidas cortas, errores autoexplicativos, todo?
96. ¿Herramientas con nombres y esquemas mínimos (p. ej. `read`, `write`, `run`, `look`, `click`) iguales en todas las salas?
97. ¿Salidas truncadas/resumidas automáticamente para no reventar contextos pequeños (8k–32k)?
98. ¿Un "mapa de la sala" que el agente recibe al entrar (qué hay, qué puede hacer, dónde están las cosas)?
99. ¿Para el escritorio/navegador: control por **árbol de accesibilidad / DOM con refs** (texto) o por **captura + coordenadas** (visión)? ¿Ambos según el modelo?
   → refs de texto por defecto; visión solo si el modelo la soporta.
100. ¿Modelos sin tool-calling nativo: formato de herramientas en texto (XML/JSON) parseado por Singular?
101. ¿Corrección automática de llamadas mal formadas (JSON roto, argumentos con nombre parecido)?
102. ¿Guardarraíles por modelo: los modelos débiles tienen menos herramientas peligrosas?
103. ¿Un "capataz" barato que vigila al empleado débil y le corrige si se atasca en bucle?
104. ¿Detección de bucles (misma acción N veces) y escalado automático a un modelo mejor?
105. ¿Skills/recetas por sala ("cómo se hace X aquí") inyectadas según la tarea?
106. ¿Qué modelos concretos tienen que funcionar bien sí o sí? (Nemotron ¿qué tamaño?, MiniMax M-?, Qwen 3/3.5 ¿coder?, DeepSeek, GLM, Kimi...)
107. ¿Benchmark interno: una batería de tareas por sala para medir qué modelos sirven para qué?

## 9. Observación en vivo

108. ★ ¿Ver la sala en vivo = stream de vídeo del escritorio (VNC/noVNC/WebRTC), o representación reconstruida (terminal en vivo, DOM)?
109. ¿El cursor del agente se ve como un cursor "fantasma" con su avatar/nombre?
110. ¿Puedes **tomar el control** (teclado/ratón) de la sala y luego devolvérselo al agente?
111. ¿Ver varias salas a la vez en mosaico ("sala de cámaras")?
112. ¿Grabación/replay de lo que hizo un agente (línea de tiempo con acciones)?
113. ¿Para salas sin escritorio: terminal en vivo tipo tmux compartido?
114. ¿Ver el "pensamiento" del agente sincronizado con lo que hace (como el cajón Pensamiento en vivo de Claudussy)?
115. ¿Desde el móvil también se ve en vivo, o solo estado y capturas?
116. ¿Alertas visuales (sala parpadea) cuando un agente se bloquea, pide ayuda o falla?

## 10. Entregables y archivos

117. ★ ¿Cómo se declara un entregable: el empleado llama a `deliver(paths)`, una carpeta `/out` convencional, el jefe lo pide?
   → carpeta `/out` + `deliver()` con resumen.
118. ¿Dónde aterrizan los entregables: en tu proyecto directamente, en una bandeja para revisar, en una rama git?
119. ¿Los cambios de código llegan como **diff/parche** que revisas o se aplican solos?
120. ¿El jefe puede leer archivos sueltos de una sala sin que el empleado entregue (`fetch(sala, ruta)`)?
121. ¿El jefe puede ejecutar comandos en una sala ajena (`exec(sala, cmd)`) mientras trabaja un empleado?
122. ¿Quién valida que "salió bien": el empleado (tests), el jefe (revisión), un QA, tú?
123. ¿Versionado de entregables (v1, v2) y poder volver atrás?
124. ¿Tamaño máximo de entregables? ¿Binarios grandes (vídeos, builds)?
125. ¿Un entregable fallido se descarta, se archiva o se devuelve con notas para reintentar?

## 11. Navegador integrado

126. ¿El navegador integrado es el que **tú** usas en la app (pestaña), el que usan los agentes en su sala, o ambos?
127. ¿Los agentes pueden usar tu navegador real con tus sesiones (como Claude in Chrome)? ¿Con qué permisos?
128. ¿Motor: Chromium embebido (CEF/WebView2/Tauri), Playwright dentro del contenedor, ambos?
129. ¿Previsualizar el dev server de un proyecto (como el preview de Claude Code)?
130. ¿Herramientas de navegador para el agente: navegar, leer página, rellenar formularios, capturas, consola, red?
131. ¿Reglas para acciones sensibles (comprar, enviar, iniciar sesión) igual que las que yo tengo?

## 12. Pizarra, documentos y artefactos

132. ¿"Pizarra de Claude Code" = la lista de tareas/plan visible, el canvas tipo artefacto, o un whiteboard dibujable?
133. ¿La pizarra es compartida: el jefe escribe el plan, los empleados marcan su parte, tú comentas?
134. ¿Documentos: Markdown, docx, PDF, presentaciones, hojas de cálculo? ¿Cuáles son prioritarios?
135. ¿Editor de documentos integrado en la app (colaborativo humano+agentes en tiempo real)?
136. ¿Artefactos interactivos (HTML/apps) publicables como los de Claude?
137. ¿Diagramas (Mermaid, excalidraw) en la pizarra?
138. ¿Comentarios tuyos sobre un documento que el agente recoge como feedback?

## 13. App de escritorio y stack

139. ★ ¿Seguís con Slint (como Claudussy) o cambiáis a algo con webview (Tauri, Electron) para tener navegador, docs y streaming de vídeo más fácil?
   → Tauri: Rust por detrás (reutilizas core/daemon), web por delante (navegador, noVNC, editor, pizarra salen casi gratis).
140. ¿La misma UI web sirve para escritorio, navegador y móvil?
141. ¿Arquitectura: un servidor (daemon) + clientes (escritorio, web, móvil, CLI) que se conectan?
142. ¿CLI/TUI también (como Claude Code en terminal)?
143. ¿Se integra con IDEs (VS Code, JetBrains) o es su propio entorno?
144. ¿Layout que imaginas: chat a la izquierda, oficina/salas a la derecha, pestañas abajo? ¿Algo como el mockup app-v5?
145. ¿La oficina isométrica con mascotas es la vista principal o una vista más?
146. ¿Atajos, paleta de comandos, slash commands propios?
147. ¿Temas/estética: heredan la marca Claudussy (premium, oscuro, grano) o identidad nueva?
148. ¿Idiomas: español e inglés desde el principio?

## 14. App móvil y control remoto

149. ★ ¿Qué haces desde el móvil: chatear con el jefe, aprobar acciones, ver salas en vivo, lanzar tareas, ver costes? Prioriza.
150. ¿App nativa (Swift/Kotlin), multiplataforma (Flutter/React Native) o PWA?
   → PWA primero; nativa si hace falta push fiable.
151. ¿Cómo se conecta el móvil a tu PC: túnel propio, Tailscale/WireGuard, relay en la nube, red local solo?
152. ¿Notificaciones push cuando un agente te pregunta o termina?
153. ¿Aprobaciones de un toque (permitir comando, aceptar entregable)?
154. ¿Varios dispositivos a la vez con estado sincronizado?
155. ¿Autenticación del móvil: emparejamiento por QR, cuenta, passkey?

## 15. Modelos y proveedores

156. ★ ¿Lista mínima de proveedores para v1? (Claudussy ya tiene Anthropic, OpenAI-chat, Responses, Gemini, Nous OAuth.) ¿Añadir OpenRouter, NVIDIA NIM, Groq, Cerebras, Together, DeepSeek, Moonshot, Zhipu, MiniMax, Ollama, LM Studio?
157. ¿Usar suscripciones (Claude Pro/Max, ChatGPT Plus, Gemini) vía sus CLIs/OAuth, o solo API keys?
158. ¿Prioridad a gratis: rotar entre tiers gratuitos para que el usuario pague 0?
159. ¿Detección automática de modelos de cada proveedor (estaba en el TODO de Claudussy)?
160. ¿Ficha por modelo: contexto, precio, velocidad, visión, tool-calling, calidad por tipo de tarea? ¿De dónde salen los datos (models.dev)?
161. ¿Fallback automático si un proveedor cae o da rate limit?
162. ¿Enrutado inteligente heredado de Claudussy (fácil/medio/difícil → modelo)?
163. ¿El usuario elige modelo por empleado, o el jefe asigna dinámicamente?
164. ¿Modelos de visión obligatorios para salas con escritorio, o fallback a texto?
165. ¿Embeddings/rerankers para memoria y búsqueda? ¿Locales?

## 16. Herramientas y extensibilidad

166. ¿Compatibilidad con MCP (servidores MCP como herramientas de empleados)?
167. ¿Compatibilidad con skills de Claude Code (SKILL.md) y plugins?
168. ¿Hooks (antes/después de cada acción) como en Claude Code?
169. ¿API/SDK para que otros programen empleados, salas o herramientas?
170. ¿Herramientas por sala definidas en un manifiesto (YAML/TOML)?
171. ¿Marketplace de salas/empleados/herramientas?
172. ¿Integración con git (ramas por tarea, PRs automáticos, worktrees)?
173. ¿Integración con GitHub/GitLab issues como fuente de tareas?

## 17. Tareas, planificación y flujo

174. ★ ¿Unidad de trabajo: "tarea" con estado (pendiente, en curso, revisión, hecha) visible en un tablero?
175. ¿Tablero tipo kanban de la empresa?
176. ¿Dependencias entre tareas (DAG) que el jefe construye y ejecuta en paralelo?
177. ¿Tareas programadas / recurrentes (cron) y disparadores (webhook, archivo nuevo, email)?
178. ¿Proyectos: varios a la vez, cada uno con sus salas y empleados asignados?
179. ¿Modo "pide permiso para todo" / "autónomo" / intermedio, como los permission modes de Claude Code?
180. ¿Puntos de control humano obligatorios (antes de push, antes de gastar X, antes de borrar)?
181. ¿Reanudar una tarea tras cerrar la app o reiniciar el PC?
182. ¿Plantillas de flujo ("feature completa": investigar → diseñar → implementar → test → revisar)?

## 18. Memoria y conocimiento

183. ¿Memoria de empresa compartida (wiki interna) que todos los empleados pueden consultar?
184. ¿Memoria por proyecto (convenciones, decisiones) tipo CLAUDE.md?
185. ¿Ingesta de documentación (repos, PDFs, webs) como base de conocimiento con RAG?
186. ¿Quién decide qué se recuerda y qué se olvida?
187. ¿Memoria privada de cada empleado vs compartida?

## 19. Costes, límites y contabilidad

188. ¿Presupuesto global, por proyecto, por empleado, por tarea? ¿Corte duro o solo aviso? (Claudussy: solo medidor.)
189. ¿Vista "contabilidad": cuánto ha costado cada tarea, desglosado por empleado y modelo?
190. ¿Estimación de coste **antes** de lanzar una tarea?
191. ¿Contar recursos locales (CPU/RAM de salas) además de dinero?
192. ¿Límite de tiempo de pared por tarea?

## 20. Seguridad, privacidad y permisos

193. ¿Modelo de permisos: por empleado, por sala, por herramienta, por acción?
194. ¿Registro de auditoría inmutable de todo lo que hace cada agente?
195. ¿Defensa contra prompt injection (una web dentro del Navegador que le dice al agente que haga algo)?
196. ¿Datos que nunca salen de tu máquina (código privado solo a modelos locales)?
197. ¿Política por proveedor ("a este proveedor chino no mandes código del proyecto X")?
198. ¿Cifrado de secretos como en Claudussy (`secret.rs`)? ¿Llavero del SO?
199. ¿Multiusuario: varios humanos en la misma empresa con roles?

## 21. Oficina visual y "vida"

200. ¿La oficina es puramente decorativa o es **la** interfaz (clic en sala = abrir sala, arrastrar empleado a sala = asignarlo)?
201. ¿Arrastrar un empleado a una sala para asignarle trabajo?
202. ¿Se reaprovechan las mascotas vóxel y los gags de Claudussy?
203. ¿Estados visibles: trabajando, pensando, bloqueado, esperando tu respuesta, de café, en reunión?
204. ¿Día/noche, crecimiento de la oficina al contratar, "decoración" desbloqueable? ¿O nada de gamificación?
205. ¿2D isométrico, 3D, o vista de planta simple?
206. ¿Rendimiento: la oficina en Claudussy tardaba ~160 ms por escena; ¿canvas/WebGL esta vez?

## 22. Datos y configuración

207. ¿Formato de configuración: TOML como Claudussy, YAML, JSON?
208. ¿Todo en una carpeta tipo `~/.singular/` (empresa, empleados, salas, proyectos) versionable en git?
209. ¿"Empresa como código": un repo con `company.toml`, `employees/*.md`, `rooms/*.toml` que se puede compartir?
210. ¿Base de datos (SQLite) para historial, tareas y métricas?
211. ¿Exportar/importar empresas completas?

## 23. Calidad, evaluación y fiabilidad

212. ¿Cómo sabes si un empleado es bueno? ¿Evaluaciones automáticas, tu puntuación (👍/👎), tasa de tests verdes?
213. ¿Revisor obligatorio (otro agente) antes de entregar código?
214. ¿Qué haces con resultados que parecen buenos pero no lo son (alucinaciones de "tests pasan")?
215. ¿Reintentos automáticos con otro modelo si la revisión falla?
216. ¿Logs y trazas tipo OpenTelemetry para depurar orquestaciones?

## 24. Comercial y comunidad

217. ¿Monetización: gratis + salas en la nube de pago, licencia pro, donaciones, nada?
218. ¿Web/escaparate como la de Claudussy con demo WASM?
219. ¿Comunidad (Discord), documentación pública, contribuciones externas?
220. ¿Relación con Anthropic/OpenAI ToS al usar suscripciones vía OAuth (riesgo de bloqueo)?

## 25. MVP y orden

221. ★ Si solo pudieras tener **5 cosas** en la primera versión usable, ¿cuáles?
   → propuesta: (1) chat con jefe, (2) empleados fijos + desechables, (3) sala Taller (Docker, sin red/con red), (4) entregables `/out`→diff, (5) vista en vivo de terminal. Navegador, escritorio, móvil, pizarra después.
222. ¿Qué de Claudussy hay que terminar antes (o abandonar) para empezar Singular?
223. ¿Mismo monorepo/workspace de Rust o repo nuevo que importa crates de Claudussy?
   → repo nuevo en `E:\singular`, con `core`/`providers` movidos a crates compartidos o como dependencia por ruta.
224. ¿Plazo para una primera demo?
225. ¿Hay algo de la idea que no te he preguntado y que para ti es lo más importante?
