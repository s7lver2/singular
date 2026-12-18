# Singular — roadmap

Cada fase cierra con un **hito comprobable**: algo que se puede ejecutar o abrir y verificar, no una sensación.
Una fase no empieza hasta que la anterior pasa su hito (salvo las marcadas ∥, que pueden ir en paralelo).
Construcción: subagentes Hermes con QC (`hermes-crew`). Commit por fase cerrada.

---

## F0 · Diseño y mockups (antes de cualquier código de producto)
| # | Fase | Hito ✔ |
|---|---|---|
| 0.1 ✅ | Marca Singularity: responder bloque A de `RONDA2.md`, rellenar `MARCA.md` | `MARCA.md` completo y aprobado por ti |
| 0.2 ✅ | Arquitectura de información: vistas, navegación, flujos clave (crear proyecto, hablar con el jefe, aprobar entregable, entrar a una sala, móvil) | `docs/design/flujos.md` con mapa de vistas + 5 flujos paso a paso, aprobado |
| 0.3 ✅ | 3 direcciones visuales arriesgadas (paleta, tipografía, forma, movimiento) | 3 láminas HTML estáticas lado a lado; eliges una (o mezcla) |
| 0.4 ✅ | Logo / wordmark Singularity + Singular en la dirección elegida | SVGs en `docs/design/brand/` aprobados |
| 0.5 ✅ | Mockup navegable de escritorio: chat+hilos, log de agentes, bandeja, tablero, ajustes, proveedores, empleados | `docs/mockups/app.html` con rutas por vista, todos los estados (vacío, cargando, error) |
| 0.6 ✅ | Prototipo de la oficina 3D (WebGL): estilo, cámara, 3 salas, 3 empleados, oficina de paquetes con el repartidor | `docs/mockups/office3d.html` a ≥ 60 fps en tu PC, con paquete viajando entre salas |
| 0.7 | Mockup de sala en vivo: escritorio con varios cursores de colores, terminal en vivo, tomar el control | `docs/mockups/room.html` (vídeo/simulado) aprobado |
| 0.8 ✅ | Mockup móvil: chat reducido, oficina, aprobaciones, notificaciones, emparejar por QR | `docs/mockups/mobile.html` en viewport 375 px aprobado |
| 0.9 | Diseño de la "UX para agentes": catálogo de herramientas por preset, formato de salidas que guían, mapa de sala | `docs/design/agent-tools.md` con esquemas y ejemplos de salida |
| 0.10 | Revisión final de diseño + sistema de tokens | `docs/design/tokens.css` + checklist de anti-slop superado |
| 0.11 | Diseño del CLI: comandos, TUI y funcionamiento sin escritorio | `docs/design/cli.md` + mockup de la TUI aprobados |

## F1 · Cimientos
| # | Fase | Hito ✔ |
|---|---|---|
| 1.1 | Repo, workspace Rust, `tools/build.py` / `package.py`, puerto fijo | `python tools/build.py` compila sin errores |
| 1.2 | Migrar de Claudussy: `core::dialect`, `core::provider`, `sse`, `secret` | `cargo check` del workspace OK; prueba manual de un stream contra 1 proveedor |
| 1.3 | Cifrado postcuántico de secretos (ML-KEM híbrido) + llavero del SO | guardar/leer una key tras reiniciar; el archivo en disco no contiene la key en claro |
| 1.4 | "Empresa como código": esquema TOML (`company.toml`, `employees/`, `rooms/`) + validación | un proyecto de ejemplo carga y un TOML roto da error legible con línea |
| 1.5 | SQLite: proyectos, chats, hilos, mensajes, tareas, eventos | crear/leer/listar desde una CLI de depuración interna |
| 1.6 | Daemon + API local (HTTP + WebSocket de eventos) | `curl` a `/health` y suscripción WS recibe eventos de prueba |
| 1.7 | Shell Tauri que se conecta al daemon, con los tokens de F0 | la app abre, muestra estado del daemon, reconecta si se reinicia |

## F2 · Chat con el jefe
| # | Fase | Hito ✔ |
|---|---|---|
| 2.1 | Proveedores por API key: alta, detección de modelos, ficha por modelo | añadir 3 proveedores y ver su lista de modelos real |
| 2.2 | Jefe: `BOSS.md` + `BUSINESS.md`, elección y cambio de modelo, respaldo | conversación en streaming; cambiar de modelo a mitad; forzar fallo y ver respaldo |
| 2.3 | Chat por proyecto con hilos, adjuntos básicos (archivo, imagen, URL, código) | 2 proyectos con hilos, adjuntar y que el jefe lo use |
| 2.4 | Modos de trabajo (copia de Claude Code) + aprobaciones | en modo "pedir permiso" aparece la aprobación; en autónomo no |
| 2.5 | Compactación manual y automática | conversación que supera el contexto sigue funcionando y se ve el resumen |
| 2.6 | Paleta de comandos, atajos, slash commands básicos | `/model`, `/mode`, `/say` funcionan |

## F3 · Empleados
| # | Fase | Hito ✔ |
|---|---|---|
| 3.1 | Empleados fijos: soul (AGENTS.md), modelo+respaldo, herramientas, puesto, avatar | crear 2 fijos en la UI y que el jefe les asigne trabajo |
| 3.2 | Desechables: el jefe escribe el prompt, límites del usuario, matar | el jefe lanza 3 desechables en paralelo y los cierra; queda su log |
| 3.3 | Mitosis de fijos (instancias) + recursividad opcional | un fijo en 2 tareas a la vez; desechable que crea otro (si está activado) |
| 3.4 | Preguntas bloqueantes + notificaciones nativas | un empleado pregunta, se para, respondes, continúa |
| 3.5 | `@mención` / `/say` / ajuste de mensaje directo | los 3 comportamientos verificados |
| 3.6 | Log de agentes: pensamiento, filtros por texto y empleado | filtrar una sesión de 3 empleados y encontrar un mensaje concreto |
| 3.7 | Mandar a casa / despedir, ficha de rendimiento | métricas visibles tras 5 tareas |
| 3.8 | Importar agentes de Claude Code como empleados; exportar empleado a archivo | importar un `~/.claude/agents/*.md` y exportarlo de vuelta |

## F4 · Salas v1 (runtime)
| # | Fase | Hito ✔ |
|---|---|---|
| 4.1 | Runtime Linux sobre libcontainer: crear/arrancar/parar sala rootless | sala arriba en < 5 s, `exec` devuelve salida |
| 4.2 | Distro WSL2 de Singular + puente con el daemon (Windows) | mismo hito 4.1 en Windows sin Docker |
| 4.3 | Imágenes base propias (básica, programación) + caché de capas | 2 imágenes publicadas; la 2ª sala arranca sin descargar |
| 4.4 | Aislamiento: red (ninguna / lista blanca / total), FS, código total o parcial, recursos, GPU | sala sin red no resuelve DNS; sala con lista blanca solo llega a esos dominios |
| 4.5 | Proxy de egreso con registro e inyección de secretos | la sala llama a una API sin ver la key (`env` y FS limpios) |
| 4.6 | Pool precalentado + snapshots y volver atrás | desechable con sala lista en ≤ 1 s; restaurar snapshot tras `rm -rf /work` |
| 4.7 | Paquetería: `deliver`, `send`, `fetch`, `exec`, `publish` + manifiesto | paquete de sala A a B y a la bandeja, hash verificado |
| 4.8 | Bandeja: diff, aceptar, rechazar con nota, aplicar por hunk | aplicar medio parche al proyecto real |
| 4.9 | Terminal en vivo de la sala + tomar el control | escribes en la terminal del agente y él ve tu comando |
| 4.10 | Evidencia (P214): registro de comandos, re-ejecución limpia | entregable con "tests OK" falso llega marcado ⚠ |
| 4.11 | Presets de sala incluidos en la app: Programación, Navegador, Laboratorio, Documentación, Datos, Pentesting y Personalizada (Containerfile sobre Alpine, Debian, Ubuntu o Arch) | crear una sala desde cada preset y `exec` funciona |
| 4.12 | Preset Android: emulador sin cabeza con `adb` y pantalla en vivo (o Redroid en Linux) | el agente instala un APK, lo abre y entrega captura + log |
| 4.13 | ~~Presets iOS y macOS~~ (aparcado: sin Mac no hay forma legal; se retoma si hace falta) | — |
| 4.14 | Red por sala: IP propia, subred y espacio de red aislados, cortafuegos por sala, tráfico entre salas cifrado (WireGuard) y disco de la sala cifrado | 2 salas con IP distinta no se ven entre sí sin regla; volcar el disco de una sala apagada no muestra nada en claro |
| 4.15 | Preset Diseño: sala para diseñadores (Penpot, Inkscape, GIMP, Figma en navegador, fuentes, paletas) con escritorio en vivo | un agente maqueta una pantalla y entrega el archivo y las capturas |

## F5 · Ergonomía por modelo
| # | Fase | Hito ✔ |
|---|---|---|
| 5.1 | Herramientas mínimas uniformes + presets por modelo | mismo encargo con 3 presets, se ven esquemas distintos |
| 5.2 | Salidas truncadas que guían (archivo enorme → sugiere búsqueda) | el agente sigue la sugerencia en vez de leer todo |
| 5.3 | Corrección de llamadas mal formadas | llamadas rotas de prueba se reparan o devuelven error útil |
| 5.4 | Detección de bucles + escalado + capataz | bucle provocado se detecta y escala al modelo configurado |
| 5.5 | Mapa de sala | el agente recibe el mapa al entrar y lo usa |
| 5.6 | Prueba de campo con Nemotron 3.5 Super, MiniMax M4, Qwen, Kimi | misma tarea de referencia terminada por los 4 en una sala |
| ★ | **Hito "lo uso a diario"** | una semana usando Singular para trabajo real |

## F6 · Biblioteca ∥
| # | Fase | Hito ✔ |
|---|---|---|
| 6.1 | Documentación estilo Hermes al terminar; permisos de lectura/edición | tras una tarea aparece su doc; otro empleado no puede editarla |
| 6.2 | Embeddings locales + RAG + búsqueda (gratis y de pago) | consulta semántica devuelve el doc correcto |
| 6.3 | Skills, plugins, MCP (propio y externo), hooks | un MCP externo usado por un empleado; un hook bloquea una acción |
| 6.4 | Consultar otras bibliotecas | proyecto B consulta la biblioteca de A |
| 6.5 | Hooks nativos al estilo Claude Code (antes y después de cada herramienta, al terminar, al preguntar), por proyecto y por empleado | un hook bloquea un `rm -rf` y otro formatea cada archivo guardado |
| 6.6 | Plugins y MCP: instalar, activar por empleado o por sala, catálogo | instalar un plugin que añade una herramienta y un MCP, y que un empleado los use |

## F7 · Oficina 3D
| # | Fase | Hito ✔ |
|---|---|---|
| 7.1 | Motor de escena WebGL a partir del prototipo 0.6 | edificio del proyecto real renderizado a 60 fps |
| 7.2 | Salas generadas por código por tipo, crear / reformar / destruir | reformar una sala cambia decoración y contenedor |
| 7.3 | Empleados animados con estados reales (trabajando, pensando, bloqueado, reunión) | los estados coinciden con el log en tiempo real |
| 7.4 | Oficina de paquetes: tolvas por sala, repartidor decorativo, paquetes reales | cada `send`/`deliver` real se ve viajar |
| 7.5 | Interacción: clic, arrastrar empleado a sala para asignar | arrastrar asigna y aparece en el tablero |
| 7.6 | Vida: gags, día/noche, sonido, más animaciones | revisión de diseño aprobada |

## F8 · Navegador y escritorio
| # | Fase | Hito ✔ |
|---|---|---|
| 8.1 | Navegador integrado para ti (pestañas, preview de dev servers) | abrir el dev server de un proyecto dentro de la app |
| 8.2 | Sala navegador para agentes (refs de texto + visión, consola, red) | un agente rellena un formulario de prueba |
| 8.3 | Sala escritorio: Xvfb + WebRTC | escritorio en vivo con latencia aceptable |
| 8.4 | Cursores por agente de colores + tomar el control | 2 agentes en el mismo escritorio, 2 cursores |
| 8.5 | Mosaico de salas, grabación y replay | replay de una sesión con línea de tiempo |
| 8.6 | Cookies con permiso + reglas de acciones sensibles + detección de prompt injection | página trampa detectada y bloqueada |

## F9 · Pizarra, documentos, reuniones
| # | Fase | Hito ✔ |
|---|---|---|
| 9.1 | Pizarra compartida (tareas + canvas); las salas se colocan en ella como máquinas reales (monitor, teléfono, terminal) y se arrastran notas, archivos o tareas de la pizarra a una sala para encargárselos | jefe planifica, empleados marcan, tú comentas; arrastrar una nota a una sala se la encarga a quien está dentro |
| 9.2 | Tablero kanban + DAG de tareas en paralelo | DAG de 6 tareas ejecuta respetando dependencias |
| 9.3 | Editor de documentos colaborativo (md, docx, pdf, slides, hojas) | editar a la vez con un agente |
| 9.4 | Artefactos y diagramas | artefacto HTML generado y previsualizado |
| 9.5 | Sala de reuniones: debate entre agentes, tú puedes entrar | reunión de 3 agentes con decisión registrada en la Biblioteca |
| 9.6 | Conflictos: mini-merge coordinado por el jefe | 2 empleados editan el mismo archivo y se resuelve |
| 9.7 | Crear desde el chat documentos, pizarras, hojas, diagramas y presentaciones, tú o los agentes | pedir «hazme una pizarra con el plan» y abrirla editable |

## F10 · Móvil ∥ (tras F7)
| # | Fase | Hito ✔ |
|---|---|---|
| 10.1 | Emparejar por QR, red local | el móvil ve los proyectos |
| 10.2 | WireGuard | funciona fuera de casa |
| 10.3 | Chat reducido + oficina en vivo | hablar con el jefe y ver la oficina desde el móvil |
| 10.4 | Aprobaciones, lanzar tareas, límites de uso, push | aprobar un entregable desde una notificación |
| 10.5 | Enlace web de supervisión: versión reducida de la app en el navegador, como las sesiones remotas de Claude; enlace firmado, caducable y revocable | abrir el enlace desde otro equipo fuera de casa y ver chat, salas y aprobaciones |

## F11 · Proveedores ampliados y login
| # | Fase | Hito ✔ |
|---|---|---|
| 11.1 | Login vía CLI oficial (Claude, Codex, Gemini...) como subproceso | un empleado trabaja con tu suscripción vía su CLI |
| 11.2 | Hermes Agent (y similares) como CLI por debajo | un empleado corre sobre Hermes con su proveedor |
| 11.3 | Más proveedores por API (lista larga) + indicador de riesgo | tabla de proveedores con riesgo y enlace a términos |
| 11.4 | Voz (backends locales y externos) | dictar al jefe |

## F12 · Automatización, costes y cierre
| # | Fase | Hito ✔ |
|---|---|---|
| 12.1 | Tareas programadas y disparadores, trabajo desatendido | tarea nocturna ejecutada y notificada |
| 12.2 | Presupuestos, contabilidad, auditoría inmutable | coste por tarea/empleado/modelo cuadra con los proveedores |
| 12.3 | Plantillas de flujo y de edificio; exportar/importar empresa | exportar un proyecto e importarlo en otra máquina |
| 12.4 | Git/GitHub/GitLab: ramas por tarea, PRs, issues como tareas | issue → PR abierto por la empresa |
| 12.5 | Evaluación automática + refuerzo manual | puntuaciones visibles y usadas al asignar |
| 12.6 | i18n es/en/de | la app completa en los 3 idiomas |
| 12.7 | Web con la app completa dentro + enlace a GitHub | la web carga la app funcional |
| 12.8 | Pulido: crash screens, carga, skeletons, accesibilidad, Linux | pasada completa en Windows y Linux |

## F13 · CLI ∥ (tras F2)
TUI + comandos en Rust, independiente del escritorio. Las fases se detallan al cerrar 0.11.
| # | Fase | Hito ✔ |
|---|---|---|
| 13.1 | Por definir en 0.11 | — |
