# Singular — propuestas para lo que me delegaste

Estado: P76, P81, P214, P220 **aprobadas** (ver `DECISIONES.md`).

## P76 · Mover archivos entre salas: el sistema de "paquetería"
Una sola primitiva: el **paquete**. Es inmutable, va direccionado por hash y lleva un manifiesto.

| Herramienta | Quién la usa | Qué hace |
|---|---|---|
| `deliver(paths, resumen, tipo)` | empleado | Empaqueta y lo manda a **tu bandeja**. `tipo`: `cambio` (va como diff contra el proyecto), `artefacto` (documento, binario, build), `informe`. |
| `send(paths, sala\|empleado)` | empleado / jefe | Manda el paquete a otra sala. Llega a su `/inbox` (solo lectura). Pasa por el jefe o no según el modo. |
| `fetch(sala, ruta)` | jefe | Saca archivos de una sala sin que el empleado entregue nada. |
| `exec(sala, cmd)` | jefe | Ejecuta un comando en una sala. Queda en el log de la sala. |
| `publish(paquete, biblioteca)` | cualquiera | Archiva en la Biblioteca (documentación, logs, skills). |

- **Convención dentro de cada sala:** `/work` (trabajo), `/inbox` (lo recibido), `/out` (preparado para entregar),
  `/library` (Biblioteca montada solo lectura).
- **Manifiesto**: autor, sala, tarea, hashes, tamaño, comandos de verificación y su salida real (ver P214).
- **Bandeja**: aceptar, rechazar con nota (vuelve al empleado) o aplicar parcialmente (por archivo o por hunk).
  Historial de versiones gratis gracias al hash.
- En la oficina 3D, el paquete se ve como una caja que un mensajero lleva de sala en sala. Reaprovecha el gag de
  Claudussy.

## P81 · Runtime de contenedores sin instalar nada de terceros
- **Linux**: runtime **propio embebido en Rust** sobre `libcontainer` (la librería de *youki*, un runtime OCI escrito
  en Rust).
  - Namespaces, cgroups v2, seccomp, overlayfs, rootless.
  - Es un binario de Singular más: no hace falta Docker.
- **Windows**: una **distro WSL2 propia de Singular**, mínima e importada con `wsl --import`, que corre el mismo
  runtime dentro.
  - WSL2 viene con Windows, así que no es un tercero, aunque la primera vez hay que activarlo.
  - El daemon habla con ella por vsock o socket.
- **Imágenes**: rootfs OCI estándar. Las nuestras se construyen con un `Containerfile` y se publican en GHCR; las
  custom pueden ser cualquier imagen OCI. Las capas se cachean y se comparten.
- **Arranque en 1–5 s**: overlayfs sobre capas cacheadas, más un pool precalentado (salas congeladas con el freezer de
  cgroups). Los snapshots de sala se hacen congelando la sala y copiando su capa superior.
- **Red**: cada sala tiene su propio namespace. La salida pasa por un **proxy de egreso de Singular**: lista blanca de
  dominios, registro de todo e inyección de secretos en las cabeceras, de modo que la key nunca entra en la sala.
- **Escritorio**: Xvfb + un WM mínimo + un servidor **WebRTC** (GStreamer o un servidor tipo Selkies) dentro de la sala.
  - Los cursores de los agentes se pintan como una **capa del cliente**: el agente manda acciones, el cliente dibuja su
    cursor de color. Varios cursores no se pelean por el puntero real.
  - Plan B: noVNC.
- **Backend opcional** "usar Docker/Podman si ya está instalado", detrás del mismo trait.
- ❓ ¿macOS? Necesitaría una VM ligera (Virtualization.framework). Lo dejo fuera salvo que digas lo contrario.

## P214 · "Dice que los tests pasan, pero no"
1. **Evidencia, no palabras.** La sala registra cada comando que lanza el agente, con su código de salida y su salida.
   El manifiesto de `deliver` cita esas ejecuciones por id, no texto escrito por el agente.
2. **Re-ejecución limpia.** Antes de llegar a la bandeja, Singular repite los comandos de verificación declarados en un
   snapshot limpio de la sala. Si el resultado no coincide, el paquete llega marcado ⚠.
3. **Revisor de otra familia de modelos** que el autor, si está activado. Los fallos correlacionados son menores.
4. **Criterios de aceptación escritos antes**: el jefe los fija al asignar la tarea y el revisor evalúa contra ellos,
   no contra lo que el empleado dice haber hecho.
5. **Puntuación de fiabilidad por empleado y modelo**, alimentada por 1–4. Entra en la ficha de rendimiento y en el
   escalado.

## P220 · Riesgo de bloqueo al usar suscripciones con inicio de sesión
Hay que comprobarlo en los términos vigentes antes de implementar cada proveedor. En general:
- **Anthropic (Claude Pro/Max)**: los tokens OAuth de la suscripción están pensados para Claude Code y claude.ai.
  Anthropic ya ha bloqueado herramientas de terceros que reutilizaban esos tokens, y usarlos fuera de sus clientes
  puede acabar en suspensión. Abrir varias cuentas gratuitas para saltarse los límites va contra sus términos.
- **Google (Gemini con cuenta personal)**: hay casos documentados de cuentas suspendidas por usar el OAuth de Gemini
  CLI o Antigravity desde otras herramientas.
- **OpenAI (ChatGPT con Codex)**: el login de ChatGPT está pensado para Codex. Hoy es más tolerante, pero no hay
  garantía.
- **Nous, Kimi, GitHub Copilot y similares**: cada uno con sus condiciones. Copilot, por ejemplo, limita el uso fuera
  de sus clientes.

**Propuesta de diseño:** el inicio de sesión se hace **a través del CLI oficial del proveedor** (`claude -p`,
`codex exec`, `gemini`...), que Singular ejecuta como un subproceso, dentro de una sala o en el host. Singular nunca
extrae ni reutiliza el token. Es lo más defendible y casi siempre está permitido, porque es el uso normal de su
herramienta. Cuando un proveedor ofrezca un login OAuth **público para terceros** (como Nous o OpenRouter), se usa
directamente. La pantalla de proveedores muestra un indicador de riesgo por proveedor y enlaza a sus términos.

## P221 · MVP
Sustituida por `ROADMAP.md` (F0 diseño + 12 fases con hitos).
