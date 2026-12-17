# Móvil de Singular · diseño (fase 0.8, desde cero)

Estado: aprobado (2026-12-17); mockup construido, pendiente de tu visto bueno. «◦» = propuesta de Claude que el usuario vio en la lista y no tachó.

## Cambios pedidos tras el primer mockup (2026-12-17)
Mandan sobre lo que digan las secciones de abajo.
- **Inicio**: pantalla nueva con la composición del escritorio (saludo, compositor, te esperan, actividad, pensamiento
  en vivo). La app abre ahí. De Inicio a las conversaciones se pasa por el lateral, sin barra inferior.
- **Fondos abstractos en semitono**, con el estilo de `selah.jpg` (puntos, grano, luz fuerte) pero sin aves ni mascotas
  en grande: singularidad, seda, eclipse, dunas, mercurio, ondas y humo. Animados, responden al dedo y se eligen en
  Ajustes o van variando.
- **Color**: blanco y negro por defecto; «Con color» resalta mascotas, estados y la banda del dictado.
- **Recuperado del móvil anterior**: pasos al pensar, opciones del mensaje, menciones, esfuerzo y modelo del jefe,
  informe del día, actividad en vivo en el bloqueo, voz del jefe, reducir movimiento.
- **Descartado del anterior**: pantallas de los agentes, conectores, varios ordenadores, página de proyecto.

## Para qué
Estás lejos del PC con agentes trabajando. Quieres hablar con el jefe, asomarte a ver cómo va el equipo y escribir o
llamar a cualquiera. No es para montar nada: es un mando a distancia reducido.

## Principios
- Pocos elementos: un foco por pantalla. Lo que no hace falta ahora, no se ve.
- Para dedos: zonas táctiles de 48 px o más, acciones abajo (al alcance del pulgar), hojas que se arrastran para cerrar,
  ninguna función que dependa de hover. Todo gesto tiene también un botón.
- Responsiva de verdad: 320–430 px en vertical, móvil en horizontal y tableta; safe areas y teclado abierto.
- Mismo diseño que el escritorio: tokens, tipografía y componentes salen de `app.html`. Blanco y negro; los estados se
  expresan con forma, patrón y movimiento, nunca con color.
- Contraste AA y `prefers-reduced-motion`.

## Pantallas
1. **Emparejar**: arranque con el logo de puntos → escanear el QR del PC → código de verificación → listo. Una vez.
2. **Chat** (aquí abre la app, en la última conversación): hilo con el jefe y compositor con texto, dictado y ◦ adjuntar.
   Las tareas se lanzan pidiéndolas. Estados: vacío, pensando, respondiendo, error.
3. **Lateral**: cambiar de proyecto y de conversación; ◦ conversación nueva en un proyecto existente; entrada a Ajustes.
4. **Equipo**, con dos formas elegibles en Ajustes:
   - *Caras arriba* (por defecto): fila bajo la cabecera. Tocar una cara abre su chat; al final, entrada a la oficina.
     Se esconde al bajar por la conversación.
   - *Pestaña*: barra inferior Chat · Equipo. Equipo es la oficina.
5. **Oficina 3D**: un dedo arrastra, dos hacen zoom. Tocar a un agente abre una hoja con lo que hace y dos botones:
   Escribir y Llamar. Sin construir salas ni mover gente. ◦ Si no hay WebGL2, lista del equipo con su estado.
6. **Chat con un agente**: igual que el del jefe, con su estado en la cabecera y Llamar.
7. **Llamada** con el jefe o con un agente: esfera de puntos, subtítulos, silenciar y colgar. ◦ El agente sigue
   trabajando; al colgar, la transcripción queda en su chat.
8. ◦ **Te esperan**: preguntas, permisos y entregas como tarjetas dentro del chat, y se responden ahí. Los cambios se
   ven en solo lectura, con Aprobar o Devolver con una nota.
9. ◦ **Avisos**: solo si alguien espera o termina. Aviso dentro de la app y pantalla de bloqueo simulada con respuesta.
10. ◦ **Ajustes**, una pantalla: equipo (caras / pestaña), tema (oscuro, OLED, claro), avisos, uso y límites,
    desconectar el PC.
11. ◦ **PC apagado**: se dice claro, se enseña lo último que se supo y no deja enviar.

## No tiene
- Crear proyectos; crear o editar empleados.
- Pantallas de los agentes, navegador, terminal ni tomar el control (decisión expresa del usuario).
- ◦ Modelo, esfuerzo, ultra; conectores, proveedores, artefactos, tareas programadas, pizarra, documentos, varios
  ordenadores, tutorial.

Sería un fracaso: que parezca el escritorio encogido, o que acabe otra vez con más de 25 pantallas.

## Enfoques
- **Mockup HTML nuevo (elegido por el usuario)**: se toca en el teléfono, con datos simulados; encaja con 0.8.
- App web real (PWA): parte serviría después, pero no hay daemon al que conectarla y se salta fases.
- Recortar el `mobile.html` actual: descartado, arrastra lo que sobra.

## Cómo se hace (decisiones de Claude)
- `docs/mockups/mobile.html` se escribe desde cero: HTML, CSS y JS sin librerías, más `vendor/`.
  El actual pasa a `mobile.old.html` hasta que se apruebe el nuevo.
- Oficina: copia táctil de `office3d.html` en `office3d-mobile.html`, cargada en un iframe solo al abrirla y pausada al
  salir. El original no se toca.
- `?s=<estado>` abre cada estado, y `mobile-screens.html` se actualiza como galería.
- Dictado, cámara, llamada y avisos son simulados.
- Sin tests automáticos (convención del proyecto). Sin commit hasta la aprobación del mockup.

## Hecho cuando
- Todas las pantallas se recorren tocando, sin errores de consola, a 320, 375 y 430 px, en horizontal y en tableta.
- Las dos formas de Equipo y los tres temas funcionan y se recuerdan.
- Arrastre, zoom con dos dedos y toque funcionan en la oficina. La fluidez en un teléfono real la comprueba el usuario.
