# Singular — ronda 2

Responde con `R12: …`, igual que en la ronda 1. ★ = bloquea el diseño.

## A. Singularity (la compañía) → alimenta `MARCA.md`
1. ★ ¿Qué es Singularity en una frase? ¿Solo software de IA o algo más amplio?
2. ¿Por qué "Singularity"? ¿Qué significa para ti?
3. ¿Qué otros productos imaginas bajo la marca? ¿Sería Singular la "suite" o un producto entre varios?
4. ¿Dónde está la compañía (España / Alemania)? ¿Es real legalmente o de momento es una marca?
5. Tres adjetivos para cómo debe *sentirse* Singularity. Tres que **no** quieres.
6. ¿Marcas que admiras (cualquier sector) y por qué? ¿Y marcas que odias?
7. ¿Tono de voz: cercano y con humor, técnico y sobrio, épico y visionario, otro?
8. ¿Mascota o personaje de marca? ¿Los empleados vóxel siguen siendo la cara del producto?
9. ¿Restricciones de logo/nombre: dominio que ya tengas, usuario de GitHub (`s7lver2`?), redes?
10. ¿Color o forma que ya te ronde la cabeza, o empezamos de cero total?
11. ¿Público de la marca a largo plazo: desarrolladores indie, empresas, gente no técnica?
12. ¿Valores que no negocias (open source siempre, privacidad, gratuidad...)?

## B. Modos de trabajo
13. ★ Claude Code tiene: *default* (pide permiso), *acceptEdits*, *plan*, *bypassPermissions/auto*. ¿Los mismos cuatro con los mismos nombres, o nombres "de empresa" (p. ej. Supervisado, Confianza, Planificación, Autónomo)?
14. Para cada modo, ¿qué puede hacer el jefe sin preguntarte: contratar desechables, crear salas, gastar, aplicar entregables, trabajar desatendido?
15. ¿El modo se cambia por chat, por proyecto o es global?

## C. Defaults de lo "configurable"
16. ★ Desechables: ¿modelo por defecto = el del jefe, uno barato fijo, o el enrutado inteligente?
17. Recursividad de desechables: ¿apagada por defecto?
18. Temperatura de trabajo del jefe: ¿escala 0–1, o 3 posiciones (delega todo / mixto / hace él)?
19. Revisor de entregables: ¿activado por defecto?
20. Grabación de salas: ¿activada por defecto? (coste de disco)
21. Presupuesto por defecto: ¿ninguno con medidor, o un tope por tarea?
22. Fallback de modelo: ¿automático con aviso, o pregunta?
23. Detección de prompt injection: ¿activada por defecto?

## D. Edificio y salas
24. ★ Al crear un proyecto, ¿qué salas vienen de serie? (propuesta: Recepción/oficina del jefe, Reuniones, Programación, Biblioteca)
25. ¿El edificio crece en plantas, en planta única ampliable, o libre (tú colocas salas)?
26. ¿La sala "hackers" qué es exactamente: pentesting/CTF con herramientas tipo Kali, o algo distinto?
27. ¿Diferencia entre "taller", "laboratorio" y "programación"? Propón el uso de cada una.
28. ¿"Oficina normal" es una sala genérica sin especialidad, o donde están las mesas de los empleados?
29. ¿Reformar una sala cambia su contenedor (paquetes, red) y su decoración a la vez?
30. ¿Las salas tienen capacidad máxima de empleados (visual y de recursos)?
31. ¿Plantillas de edificio (startup web, investigación, agencia de contenidos) al crear proyecto?
32. ¿El jefe puede crear/reformar salas por su cuenta según el modo?

## E. Oficina 3D
33. ★ Estilo: ¿vóxel (como Claudussy), low-poly, isométrico estilizado, otro? (se decidirá con 2–3 direcciones, pero ¿alguna intuición?)
34. ¿Cámara libre, isométrica fija con zoom, o mezcla?
35. ¿Qué es "vida" para ti: gags, paseos, cafés, día/noche, clima, mascotas, sonido?
36. ¿Sonido/música ambiente?
37. ¿Qué pasa al hacer clic en un empleado / sala / paquete?
38. ¿El jefe tiene aspecto especial?

## F. Contenedores — detalle
39. ★ ¿Te vale el runtime propio sobre libcontainer + distro WSL2 propia (ver `PROPUESTAS.md` P81)?
40. ¿macOS: fuera, o con VM ligera más adelante?
41. ¿Qué distro base para las imágenes: Debian slim, Alpine, Ubuntu, Arch?
42. ¿Qué trae la imagen "básica": coreutils, git, python, node, ripgrep...?
43. ¿El código del proyecto vive en el host y se monta, o vive dentro del edificio y el host es solo un espejo?
44. ¿Los snapshots se toman automáticamente antes de acciones destructivas?

## G. Chat y app
45. ¿El chat principal muestra lo que hacen los empleados (tarjetas de progreso) o solo al jefe?
46. ¿Notificaciones de escritorio nativas además de dentro de la app?
47. ¿Ventana única o multiventana (sacar una sala a otra pantalla)?
48. ¿Bandeja de entregables: vista propia, o dentro del chat?
49. ¿Qué es lo primero que ves al abrir la app: último proyecto, lista de proyectos, la oficina?
50. ¿Onboarding: el jefe te entrevista para escribir `BUSINESS.md`?

## H. Biblioteca
51. ¿La documentación "estilo Hermes" la escribe el empleado al terminar cada tarea o solo si aprendió algo nuevo?
52. ¿Biblioteca por proyecto + una global compartida entre proyectos?
53. ¿Formato: Markdown en carpeta (git) + índice vectorial en SQLite?

## I. Proveedores con login
54. ★ ¿Te vale "login = CLI oficial como subproceso" (ver P220), aceptando que algunos modelos solo funcionen así en modo CLI (menos control de herramientas)?
55. Lista de servicios con login que quieres sí o sí (Claude, ChatGPT/Codex, Gemini, Copilot, Nous, Kimi, Qwen, OpenRouter...).

## J. Forma de construir (subagentes Hermes)
56. ★ MiniMax M4 devuelve "créditos agotados" en tu cuenta ahora mismo. ¿Recargas, o empiezo con Nemotron 3.5 Super (NIM) como principal?
57. ¿Cómo accedo a Solar: proveedor Upstage directo, OpenRouter, otro? ¿Id de modelo?
58. ¿Les dejo `--yolo` (aprueban sus propios comandos) dentro de `E:\singular`, o solo en worktrees aislados?
59. ¿Commit por fase (tu convención: uno por feature terminada) lo hago yo tras el control de calidad?
